// Notificações push do KGM Bank (FCM). Publicadas pelo workflow "Publicar função de notificação" quando algo em functions/ muda.
// Pix recebido, nova postagem na Rede KGM, novo produto na Loja KGM, novo presente e teste do botão "Enviar notificação de teste".
const { onDocumentCreated, onDocumentWritten } = require('firebase-functions/v2/firestore');
const admin = require('firebase-admin');
admin.initializeApp();

// A região precisa ser a MESMA do banco Firestore (Firebase > Firestore > Dados > local). Se o banco for "nam5/us-central", troque para 'us-central1'.
const REGION = 'southamerica-east1';

const brl = n => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const corta = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };

// lista de { uid, t } de um usuário ou de todos (menos `exceto`)
async function aparelhos(uid, exceto) {
  const col = admin.firestore().collection('tokens'), out = [];
  const add = d => (d.data().tokens || []).forEach(t => { if (t) out.push({ uid: d.id, t }); });
  if (uid) { const d = await col.doc(uid).get(); if (d.exists) add(d); }
  else (await col.get()).forEach(d => { if (d.id !== exceto) add(d); });
  return out;
}

// Manutenção (horário de Brasília): nenhuma notificação é enviada neste período. Mesmas datas do index.html.
const MANUT_INICIO = Date.parse('2026-12-31T23:59:00-03:00'), MANUT_FIM = Date.parse('2027-01-02T06:00:00-03:00');
const emManutencao = () => Date.now() >= MANUT_INICIO && Date.now() < MANUT_FIM;

async function envia(lista, titulo, corpo, tipo) {
  if (emManutencao()) { console.log('Em manutenção: notificação não enviada.'); return 0; }
  if (!lista.length) return 0;
  let ok = 0;
  for (let i = 0; i < lista.length; i += 500) {
    const lote = lista.slice(i, i + 500);
    const res = await admin.messaging().sendEachForMulticast({
      tokens: lote.map(x => x.t),
      notification: { title: titulo, body: corpo },
      data: { tipo },
      android: { priority: 'high', notification: { channelId: 'kgm', sound: 'default' } }
    });
    ok += res.successCount;
    const ruins = {};
    res.responses.forEach((r, j) => {
      const c = r.error && r.error.code;
      if (r.error) console.log('Falha FCM:', c, r.error.message);
      if (c === 'messaging/registration-token-not-registered' || c === 'messaging/invalid-registration-token') (ruins[lote[j].uid] = ruins[lote[j].uid] || []).push(lote[j].t);
    });
    for (const uid of Object.keys(ruins)) await admin.firestore().collection('tokens').doc(uid).update({ tokens: admin.firestore.FieldValue.arrayRemove(...ruins[uid]) });
  }
  return ok;
}

exports.avisaPixRecebido = onDocumentCreated({ document: 'pix/{id}', region: REGION }, async (event) => {
  const p = event.data && event.data.data();
  if (!p || !p.para_uid || !(p.valor > 0)) return;
  const de = (p.de_nome ? '@' + String(p.de_nome).replace(/^@/, '') : '') || 'alguém';
  const ted = p.forma === 'ted';
  await envia(await aparelhos(p.para_uid), ted ? 'TED a caminho' : 'Pix recebido', (ted ? 'Cai no próximo dia útil: ' : 'Você recebeu ') + brl(p.valor) + ' de ' + de + '.', 'pix');
});

exports.avisaNovoProduto = onDocumentCreated({ document: 'lojaProdutos/{id}', region: REGION }, async (event) => {
  const p = event.data && event.data.data();
  if (!p) return;
  await envia(await aparelhos(null, p.de_uid), 'Novo produto na Loja KGM', corta(p.nome || 'Produto novo', 60) + (p.preco > 0 ? ' · ' + brl(p.preco) : ''), 'loja');
});

exports.avisaNovoPresente = onDocumentCreated({ document: 'presentesKgm/{id}', region: REGION }, async (event) => {
  const p = event.data && event.data.data();
  if (!p || !p.para_uid) return;
  await envia(await aparelhos(p.para_uid), p.de_user ? ('@' + p.de_user + ' enviou um presente para você') : 'Você ganhou um presente', p.frase ? corta(p.frase, 90) : 'Abra o app para ver o seu presente do KGM Bank.', 'presente');
});

// Botão "Enviar notificação de teste" (Configurações > Notificações)
exports.testaNotificacao = onDocumentWritten({ document: 'testesPush/{uid}', region: REGION }, async (event) => {
  const d = event.data && event.data.after && event.data.after.exists ? event.data.after.data() : null;
  if (!d) return;
  const n = await envia(await aparelhos(event.params.uid), 'KGM Bank: teste', 'Se você está vendo isto, as notificações estão funcionando.', 'teste');
  console.log('Teste para', event.params.uid, '— enviadas:', n);
});

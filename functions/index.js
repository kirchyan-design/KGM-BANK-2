// Envia a notificação "Pix recebido" assim que um Pix é criado, mesmo com o app do destinatário fechado.
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const admin = require('firebase-admin');
admin.initializeApp();

const brl = n => Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

exports.avisaPixRecebido = onDocumentCreated({ document: 'pix/{id}', region: 'southamerica-east1' }, async (event) => {
  const p = event.data && event.data.data();
  if (!p || !p.para_uid || !(p.valor > 0)) return;
  const ref = admin.firestore().collection('tokens').doc(p.para_uid);
  const doc = await ref.get();
  const tokens = (doc.exists && doc.data().tokens) || [];
  if (!tokens.length) return;
  const de = (p.de_nome ? '@' + String(p.de_nome).replace(/^@/, '') : '') || 'alguém';
  const res = await admin.messaging().sendEachForMulticast({
    tokens,
    notification: { title: 'Pix recebido', body: 'Você recebeu ' + brl(p.valor) + ' de ' + de + '.' },
    data: { tipo: 'pix' },
    android: { priority: 'high', notification: { channelId: 'kgm', sound: 'default' } }
  });
  const ruins = [];
  res.responses.forEach((r, i) => {
    const c = r.error && r.error.code;
    if (c === 'messaging/registration-token-not-registered' || c === 'messaging/invalid-registration-token') ruins.push(tokens[i]);
  });
  if (ruins.length) await ref.update({ tokens: admin.firestore.FieldValue.arrayRemove(...ruins) });
});

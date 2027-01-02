// Envia "Nova atualização" para todos os aparelhos com token registrado. Usado pelo GitHub (pages.yml).
import admin from 'firebase-admin';
// Manutenção (horário de Brasília): nenhuma notificação é enviada neste período. Mesmas datas do index.html.
const MANUT_INICIO = Date.parse('2026-12-31T23:59:00-03:00'), MANUT_FIM = Date.parse('2027-01-02T06:00:00-03:00');
const emManutencao = () => Date.now() >= MANUT_INICIO && Date.now() < MANUT_FIM;
if (emManutencao()) { console.log('Em manutenção: nada enviado.'); process.exit(0); }
const sa = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!sa) { console.log('Sem FIREBASE_SERVICE_ACCOUNT: nada enviado.'); process.exit(0); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(sa)) });
const texto = (process.env.TEXTO || '').trim() || 'Abra o app para receber a nova versão.';
let snap;
try { snap = await admin.firestore().collection('tokens').get(); }
catch (e) {
  // Cota gratuita do Firestore estourou (leituras/gravações do dia): o site já foi publicado, só o aviso não saiu.
  if (e && (e.code === 8 || /RESOURCE_EXHAUSTED|Quota/i.test(String(e.message)))) {
    console.log('Aviso não enviado: cota diária do Firestore esgotada. Ela volta sozinha no dia seguinte (ou ative o plano Blaze). O site foi publicado normalmente.');
    process.exit(0);
  }
  throw e;
}
const mapa = [];
snap.forEach(d => (d.data().tokens || []).forEach(t => mapa.push({ uid: d.id, t })));
console.log('Aparelhos:', mapa.length);
for (let i = 0; i < mapa.length; i += 500) {
  const lote = mapa.slice(i, i + 500);
  const res = await admin.messaging().sendEachForMulticast({
    tokens: lote.map(x => x.t),
    notification: { title: 'KGM Bank: nova atualização', body: texto },
    data: { tipo: 'atualizacao' },
    android: { priority: 'high', notification: { channelId: 'kgm' } }
  });
  console.log('Enviadas:', res.successCount, 'Falhas:', res.failureCount);
  for (let j = 0; j < res.responses.length; j++) {
    const c = res.responses[j].error && res.responses[j].error.code;
    if (c === 'messaging/registration-token-not-registered' || c === 'messaging/invalid-registration-token')
      await admin.firestore().collection('tokens').doc(lote[j].uid).update({ tokens: admin.firestore.FieldValue.arrayRemove(lote[j].t) });
  }
}

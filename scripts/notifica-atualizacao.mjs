// Envia "Nova atualização" para todos os aparelhos com token registrado. Usado pelo GitHub (pages.yml).
import admin from 'firebase-admin';
const sa = process.env.FIREBASE_SERVICE_ACCOUNT;
if (!sa) { console.log('Sem FIREBASE_SERVICE_ACCOUNT: nada enviado.'); process.exit(0); }
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(sa)) });
const texto = (process.env.TEXTO || '').trim() || 'Abra o app para receber a nova versão.';
const snap = await admin.firestore().collection('tokens').get();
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

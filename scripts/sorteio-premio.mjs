// Sorteio KGM de 15/12/2026: 1 ganhador de R$ 1 bilhão às 6h, 12h e 18h (Brasília). Roda no GitHub (sorteio.yml).
import admin from 'firebase-admin';
import { randomInt } from 'node:crypto';
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT)) });
const fs = admin.firestore(), VALOR = 1000000000;
const FORA = ['@lyam', '@guinevere', '@kgm', '@pfpe.vu00'];
const RODADAS = ['06', '12', '18'].map(h => ({ id: '2026-12-15-' + h, quando: Date.parse(`2026-12-15T${h}:00:00-03:00`) }));

async function candidatos() {
  const chaves = (await fs.collection('chaves').get()).docs.map(d => ({ id: d.id.toLowerCase(), ...d.data() }));
  const bloq = (await fs.collection('bloqueados').get()).docs.map(d => d.id);
  // fora: empresas e donos (mesmo uid), os nomes da lista e contas bloqueadas
  const fora = new Set([...bloq, ...chaves.filter(c => c.conta === 'empresa' || c.tipo === 'empresa' || FORA.includes(c.id)).map(c => c.uid)]);
  const m = new Map();
  chaves.filter(c => c.tipo === 'usuario' && c.uid && !fora.has(c.uid)).forEach(c => m.set(c.uid, c.id));
  return m;
}

async function sorteia(r) {
  const ref = fs.collection('sorteiosKgm').doc(r.id);
  if ((await ref.get()).exists) return console.log(r.id, 'já sorteado.');
  const m = await candidatos();
  (await fs.collection('premiosKgm').get()).forEach(d => m.delete(d.data().para_uid)); // cada pessoa ganha no máximo uma vez
  const lista = [...m], ganhadores = [];
  while (ganhadores.length < 1 && lista.length) ganhadores.push(lista.splice(randomInt(lista.length), 1)[0]);
  if (!ganhadores.length) return console.log(r.id, 'sem candidatos.');
  const lote = fs.batch();
  lote.create(ref, { ganhadores: ganhadores.map(g => g[1]), ts: admin.firestore.FieldValue.serverTimestamp() });
  ganhadores.forEach(([uid, arroba]) => lote.create(fs.collection('premiosKgm').doc(r.id + '_' + uid),
    { para_uid: uid, arroba, valor: VALOR, rodada: r.id, creditado: false, baixado: false }));
  await lote.commit();
  console.log(r.id, ganhadores.length, 'ganhador sorteado.');
}

console.log('Candidatos agora:', (await candidatos()).size);
for (const r of RODADAS) {
  const falta = r.quando - Date.now();
  if (falta > 45 * 60000) continue; // ainda não é a hora
  if (falta > 0) await new Promise(ok => setTimeout(ok, falta));
  await sorteia(r);
}

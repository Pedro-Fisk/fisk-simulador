/* O RESULTADO DO SIMULADO NÃO SE PERDE CALADO (28/12/2026).  node scripts/testes/envio-guardado.test.js [fila-atividades.js do portal] */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const h = fs.readFileSync(path.join(__dirname, '../../index.html'), 'utf8');
const i = h.indexOf('if (window.FiskFila) FiskFila.liga('), f = h.indexOf('\n}\n', h.indexOf('function sendResultToCloud', i)) + 3;
const fila = process.argv[2] && fs.readFileSync(process.argv[2], 'utf8');
const tick = async () => { for (let n = 0; n < 20; n++) await new Promise(r => setImmediate(r)); };
async function roda(resposta, comFila) {
  const m = new Map(), textos = [], pedidos = [], creditos = [];
  const c = { console, JSON, Date, Math, Object, Array, String, Promise, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, addEventListener() {}, navigator: {},
    localStorage: { getItem: k => m.has(k) ? m.get(k) : null, setItem: (k, v) => m.set(k, v) },
    document: { createElement: () => ({ style: {}, setAttribute() {}, remove() {} }), body: { appendChild: e => textos.push(e.textContent) } },
    CLOUD: { endpoint: 'x', appKey: 'k', tool: 'qp' }, PROF_MODE: false, PORTAL_RAF: 'R1', PORTAL_LICAO: 'L3', BOOKS: { f1: { name: 'Fluency 1' } }, idiomaUI: () => 'en', fdToast: v => creditos.push(v),
    state: { book: 'f1', exam: 'final', questions: [{ id: 'q1' }, { id: 'q2', _origs: [2, 0, 1] }], answers: [1, 0] },
    fetch: async (u, o) => { pedidos.push(JSON.parse(o.body)); if (resposta === 'rede') throw new TypeError('x'); return { json: async () => resposta }; } };
  c.window = c; vm.createContext(c); if (comFila) vm.runInContext(fila, c);
  vm.runInContext(h.slice(i, f), c); c.sendResultToCloud(1); await tick();
  return { textos, pedidos, creditos, guardados: JSON.parse(m.get('fisk_fd_pending') || '[]') };
}
(async () => {
  let r;
  for (const q of ['rede', { ok: false, cod: 'ocupado' }]) { r = await roda(q, false); assert.strictEqual(r.textos.length, 1); assert.match(r.textos[0], /not recorded/); }
  r = await roda({ ok: true, fd: { credito: 5 } }, false); assert.deepStrictEqual([r.textos.length, r.creditos[0]], [0, 5]);
  assert.deepStrictEqual(r.pedidos[0], { key: 'k', raf: 'R1', action: 'alunoAtividade', activityId: 'qp:Fluency 1 · Final', respostas: { q1: 1, q2: 2 }, test: 'final', book: 'Fluency 1', licao: 'L3' });
  console.log('ok: sem a fila do portal, a falha aparece e o pedido é o de sempre');
  if (!fila) return console.log('(passe o fila-atividades.js do portal para testar a fila)');
  for (const q of ['rede', { ok: false, cod: 'ocupado' }]) { r = await roda(q, true); assert.strictEqual(r.guardados.length, 1); assert.match(r.textos[0], /saved on this device/); assert.strictEqual(r.guardados[0].corpo.licao, 'L3'); }
  r = await roda({ ok: true, fd: { credito: 5 } }, true); assert.deepStrictEqual([r.guardados.length, r.textos.length, r.creditos[0], r.pedidos[0].licao], [0, 0, 5, 'L3']);
  console.log('ok: com a fila, o resultado fica guardado e o aluno é avisado');
})().catch(e => { console.error('FALHOU', e); process.exit(1); });

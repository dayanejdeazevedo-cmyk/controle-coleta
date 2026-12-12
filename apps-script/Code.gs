// Lovic · Expedição — programa que fica dentro da planilha do Google.
// Recebe a lista do UpSeller, os bipes e os comprovantes, e devolve tudo para o app.
// O código da fábrica de verdade fica só no editor do Google (aqui no GitHub fica 'TROQUE_AQUI').
const CODIGO = 'TROQUE_AQUI';
const TZ = 'America/Sao_Paulo';
const CAB = {
  Lista: ['codigo', 'loja', 'pecas', 'pedido', 'cancelado', 'atualizado', 'ponto'],
  Bipes: ['quando', 'aparelho', 'entrega', 'codigo', 'situacao', 'pecas', 'loja'],
  Comprovantes: ['quando', 'entrega', 'local', 'recebido_por', 'entregue_por', 'pacotes', 'barrados', 'codigos', 'codigos_barrados', 'assinatura', 'foto', 'ponto']
};
const TEXTO = { Lista: ['A:A', 'D:D'], Bipes: ['C:C', 'D:D'], Comprovantes: ['B:B', 'H:I'] };

function aba_(nome) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(nome);
  if (!sh) {
    sh = ss.insertSheet(nome);
    TEXTO[nome].forEach(function (r) { sh.getRange(r).setNumberFormat('@'); });
    sh.appendRow(CAB[nome]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, CAB[nome].length).setFontWeight('bold').setBackground('#fbe7ee');
  }
  if (sh.getLastColumn() < CAB[nome].length) sh.getRange(1, 1, 1, CAB[nome].length).setValues([CAB[nome]]).setFontWeight('bold').setBackground('#fbe7ee');
  return sh;
}
function dados_(nome) {
  const sh = aba_(nome), n = sh.getLastRow();
  return n > 1 ? sh.getRange(2, 1, n - 1, CAB[nome].length).getDisplayValues() : [];
}
function agora_() { return Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy HH:mm:ss'); }
function saida_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doGet() { return saida_({ ok: true, app: 'Lovic Expedição' }); }

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return saida_({ erro: 'json' }); }
  if (String(d.k) !== CODIGO) return saida_({ erro: 'codigo' });
  if (d.a !== 'estado') {
    const lock = LockService.getScriptLock();
    lock.waitLock(25000);
    try {
      if (d.a === 'lista') salvarLista_(d.pacotes || []);
      else if (d.a === 'limpar') limparLista_();
      else if (d.a === 'bipes') salvarBipes_(d.itens || []);
      else if (d.a === 'comp') salvarComp_(d.comp || {});
      else return saida_({ erro: 'acao' });
    } finally { lock.releaseLock(); }
  }
  return saida_(estado_());
}

function estado_() {
  return {
    ok: true,
    hora: agora_(),
    lista: dados_('Lista').filter(function (r) { return r[0]; }).map(function (r) { return { cod: r[0], loja: r[1], itens: r[2], ped: r[3], cancelado: r[4] === 'SIM', ponto: r[6] }; }),
    bipes: dados_('Bipes').slice(-1500).map(function (r) { return { q: r[0], ap: r[1], ent: r[2], cod: r[3], st: r[4], itens: r[5], loja: r[6] }; }),
    comps: dados_('Comprovantes').slice(-80).map(function (r) { return { q: r[0], ent: r[1], local: r[2], atend: r[3], quem: r[4], n: r[5], nb: r[6], cods: r[7], codsb: r[8], assin: r[9], foto: r[10], ponto: r[11] }; })
  };
}

function salvarLista_(pk) {
  const sh = aba_('Lista'), n = sh.getLastRow(), t = agora_();
  const linhas = (n > 1 ? sh.getRange(2, 1, n - 1, 7).getValues() : []).filter(function (l) { return l[0]; });
  const idx = {};
  linhas.forEach(function (l, i) { idx[String(l[0])] = i; });
  pk.forEach(function (p) {
    const cod = String(p.cod || '').trim().toUpperCase();
    if (!cod) return;
    const nova = [cod, p.loja || '', p.itens || '', p.ped || '', p.cancelado ? 'SIM' : 'NAO', t, p.ponto || ''];
    if (cod in idx) {
      const ant = linhas[idx[cod]];
      if (ant[4] === 'SIM') nova[4] = 'SIM';           // cancelado nunca volta a ser "pronto"
      if (!nova[2]) nova[2] = ant[2];
      if (!nova[1]) nova[1] = ant[1];
      if (!nova[6]) nova[6] = ant[6];
      linhas[idx[cod]] = nova;
    } else { idx[cod] = linhas.length; linhas.push(nova); }
  });
  if (n > 1) sh.getRange(2, 1, n - 1, 7).clearContent();
  if (linhas.length) sh.getRange(2, 1, linhas.length, 7).setValues(linhas);
}
function limparLista_() {
  const sh = aba_('Lista'), n = sh.getLastRow();
  if (n > 1) sh.getRange(2, 1, n - 1, 7).clearContent();
}
function salvarBipes_(itens) {
  if (!itens.length) return;
  const sh = aba_('Bipes');
  const rows = itens.map(function (i) { return [i.hora || agora_(), i.ap || '', String(i.ent || ''), String(i.cod || ''), i.st || '', i.itens || '', i.loja || '']; });
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, 7).setValues(rows);
}
function pasta_() {
  const it = DriveApp.getFoldersByName('Lovic Expedição - fotos');
  return it.hasNext() ? it.next() : DriveApp.createFolder('Lovic Expedição - fotos');
}
function img_(dataUrl, nome) {
  const m = String(dataUrl || '').match(/^data:(.+?);base64,(.*)$/);
  if (!m) return '';
  return pasta_().createFile(Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], nome)).getUrl();
}
function salvarComp_(c) {
  const ent = String(c.ent || '');
  if (!ent) return;
  if (dados_('Comprovantes').some(function (r) { return r[1] === ent; })) return;   // já salvo (reenvio)
  const base = (c.data || agora_()).replace(/[\/:, ]+/g, '-');
  const assin = img_(c.assinatura, 'assinatura-' + base + '.png');
  const foto = img_(c.foto, 'pilha-' + base + '.jpg');
  aba_('Comprovantes').appendRow([c.data || agora_(), ent, c.local || '', c.atend || '', c.quem || '', c.n || 0, c.nb || 0, c.cods || '', c.codsb || '', assin, foto, c.ponto || '']);
}

// Rode uma vez pelo editor para criar as abas e pedir a autorização do Google.
function configurar() { aba_('Lista'); aba_('Bipes'); aba_('Comprovantes'); }

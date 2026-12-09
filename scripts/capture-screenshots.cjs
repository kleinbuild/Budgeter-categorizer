// Takes the screenshots in docs/images/user-guide/ for docs/USER-GUIDE.md.
//
//   npm run screenshots                  (or: node scripts/capture-screenshots.cjs)
//   node scripts/capture-screenshots.cjs --out some/folder --browser path/to/chrome-or-edge
//
// It opens app/index.html in a headless Chrome or Edge with a throwaway profile, so your own data is never
// touched. The page gets made-up sample data, a clock fixed at 8 December 2026 (so the sample data always
// lines up), and a fake desktop AI, so the AI screens work without Ollama.
// The browser comes from --browser, or SCREENSHOT_BROWSER in the environment or in .env (see .env.example).
//
// Other scripts can reuse the browser session: require('./capture-screenshots.cjs').openApp().
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'app', 'index.html');
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- settings ---------- */
function arg(name) { const i = process.argv.indexOf('--' + name); return i > 0 ? process.argv[i + 1] : undefined; }
function envFile(key) {
  try {
    const line = fs.readFileSync(path.join(ROOT, '.env'), 'utf8').split(/\r?\n/).find(l => l.startsWith(key + '='));
    return line ? line.slice(key.length + 1).trim().replace(/^["']|["']$/g, '') : undefined;
  } catch (e) { return undefined; }
}
function browserPath() {
  const p = arg('browser') || process.env.SCREENSHOT_BROWSER || envFile('SCREENSHOT_BROWSER');
  if (!p || !fs.existsSync(p)) {
    throw new Error('Set SCREENSHOT_BROWSER in .env to the full path of Chrome or Edge on this machine, or pass --browser <path>.' + (p ? ` Not found: ${p}` : ''));
  }
  return p;
}

/* ---------- sample data (all made up) ---------- */
function sampleData() {
  const MONTHS = ['2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
  let seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  let n = 0;
  const id = p => `${p}${++n}`;
  const plan = {
    v: 2,
    income: [{ id: 'pay', name: 'Paycheck', amt: 2450, freq: 'biweekly', date: '2026-12-04', acct: 'chk' }],
    bills: [
      { id: 'rent', name: 'Rent', amt: 1650, freq: 'monthly', date: '2026-12-01', acct: 'chk', cat: 'Housing', auto: true },
      { id: 'elec', name: 'Electric', amt: 95, freq: 'monthly', date: '2026-12-18', acct: 'chk', cat: 'Utilities', variable: true, basis: 'Average of the last 6 bills', issue: 21 },
      { id: 'net', name: 'Internet', amt: 70, freq: 'monthly', date: '2026-12-12', acct: 'visa', cat: 'Utilities', auto: true },
      { id: 'phone', name: 'Phone', amt: 55, freq: 'monthly', date: '2026-12-22', acct: 'visa', cat: 'Utilities', auto: true },
      { id: 'ins', name: 'Car insurance', amt: 128, freq: 'monthly', date: '2026-12-15', acct: 'chk', cat: 'Insurance', auto: true },
      { id: 'carpay', name: 'Car loan payment', amt: 310, freq: 'monthly', date: '2026-12-10', acct: 'chk', to: 'car', cat: 'Transport', auto: true },
      { id: 'stream', name: 'Streaming service', amt: 15.99, freq: 'monthly', date: '2026-12-05', acct: 'visa', cat: 'Subscriptions', auto: true }
    ],
    accounts: [
      { id: 'chk', name: 'Everyday Checking', type: 'checking', bal: 3200, upd: '2026-12-01' },
      { id: 'sav', name: 'Savings', type: 'savings', bal: 8500, apy: 4, upd: '2026-12-01' },
      { id: 'visa', name: 'Visa card', type: 'credit', bal: 640, limit: 5000, dueDay: 20, duedate: '2026-12-20', stmt: 412.35, payfrom: 'chk', last4: '4821', apr: 22.9, min: 35, lead: 2, upd: '2026-12-01' },
      { id: 'car', name: 'Car loan', type: 'loan', bal: 9800, apr: 6.5, min: 310, upd: '2026-12-01' }
    ],
    goals: [
      { id: 'emerg', name: 'Emergency fund', kind: 'long', target: 15000, saved: 8500, date: '2027-12-01', acct: 'sav' },
      { id: 'trip', name: 'Summer trip', kind: 'short', target: 1200, saved: 300, date: '2027-06-01', acct: 'sav' }
    ],
    cats: [
      ['Housing', 1650], ['Utilities', 250], ['Groceries', 600], ['Take Out', 120], ['Dining & Bars', 150], ['Transport', 550],
      ['Insurance', 130], ['Subscriptions', 40], ['Health', 100], ['Pets', 120], ['Shopping', 200], ['Entertainment', 80],
      ['Travel', 0], ['Savings', 0], ['Other', 50]
    ].map(([name, budget]) => ({ name, budget })),
    rules: ['trader joe = Groceries', 'safeway = Groceries', 'shell = Transport', 'banfield = Pets', 'petco = Pets', 'netflix = Subscriptions', 'zelle to savings = Transfer', 'online pmt thank you = Bill payment'].join('\n'),
    done: { 'out:rent:2026-12-01': 1, 'in:pay:2026-12-04': 1, 'out:stream:2026-12-05': 1 },
    actual: {}, applied: {}, payOn: {}, showPlanned: false, interestIn: false,
    kickoff: '2026-12-01', kickDone: true,
    nw: { '2026-07': { a: 9400, d: 12100, dt: '2026-07-01' }, '2026-08': { a: 10100, d: 11700, dt: '2026-08-01' }, '2026-09': { a: 10650, d: 11300, dt: '2026-09-01' }, '2026-10': { a: 11000, d: 10900, dt: '2026-10-01' }, '2026-11': { a: 11400, d: 10600, dt: '2026-11-01' }, '2026-12': { a: 11700, d: 10440, dt: '2026-12-01' } },
    merch: {}, extra: 100, strategy: 'avalanche',
    charts: [
      { id: 'ch-takeout', name: 'Take Out', words: [], tags: [], cats: ['Take Out'], by: 'amt' },
      { id: 'ch-coffee', name: 'Coffee', words: ['coffee'], tags: [], cats: [], by: 'amt' }
    ],
    chartSpan: 6, billsIn: false, catsSeen: true
  };
  const remember = (desc, cat, acct) => { plan.merch[desc.toLowerCase()] = { desc, cat, tag: '', acct }; };
  remember("TRADER JOE'S #552", 'Groceries', 'visa');
  remember('SQ *BLUE BOTTLE COFFEE', 'Take Out', 'visa');
  remember('BANFIELD PET HOSP', 'Pets', 'visa');
  remember('SAFEWAY #1771', 'Groceries', 'visa');

  const tx = {};
  const shape = [
    ["TRADER JOE'S #552", 'Groceries', 3, 95], ['SAFEWAY #1771', 'Groceries', 2, 110], ['SHELL OIL 57442', 'Transport', 2, 45],
    ['SQ *BLUE BOTTLE COFFEE', 'Take Out', 3, 7], ['CHIPOTLE 2231', 'Take Out', 2, 15], ['THE CORNER BISTRO', 'Dining & Bars', 1, 68],
    ['AMAZON MKTPL*AB12C', 'Shopping', 2, 38], ['CINEMARK THEATRES', 'Entertainment', 1, 31], ['PETCO 1290', 'Pets', 1, 54],
    ['CVS/PHARMACY #0877', 'Health', 1, 22]
  ];
  MONTHS.forEach((m, mi) => {
    const items = [];
    shape.forEach(([desc, cat, count, base]) => {
      for (let i = 0; i < count; i++) {
        const day = 1 + Math.floor(rnd() * 27);
        const amt = -Math.round(base * (0.7 + rnd() * 0.7 + (cat === 'Shopping' && mi === 4 ? 1.2 : 0)) * 100) / 100;
        items.push({ id: id('t'), date: `${m}-${String(day).padStart(2, '0')}`, desc, amt, cat, acct: 'visa', tag: '' });
      }
    });
    tx[m] = { items };
  });
  const dec = [
    ['2026-12-01', "TRADER JOE'S #552", -86.42, 'Groceries'],
    ['2026-12-02', 'SHELL OIL 57442', -48.10, 'Transport'],
    ['2026-12-03', 'SQ *BLUE BOTTLE COFFEE', -6.75, 'Take Out'],
    ['2026-12-03', 'PETSMART #1234', -42.18, 'Pets', true],
    ['2026-12-04', 'AMAZON MKTPL*AB12C', -29.99, 'Shopping', true],
    ['2026-12-05', 'CHIPOTLE 2231', -14.85, 'Take Out', true],
    ['2026-12-06', 'SAFEWAY #1771', -112.30, 'Groceries'],
    ['2026-12-06', 'CINEMARK THEATRES', -31.00, 'Entertainment', true],
    ['2026-12-07', 'CVS/PHARMACY #0877', -18.49, 'Health', true],
    ['2026-12-07', 'BANFIELD PET HOSP', -96.00, 'Pets'],
    ['2026-12-08', 'VENMO PAYMENT 1029', -40.00, 'Uncategorized'],
    ['2026-12-08', 'ZELLE TO SAVINGS', -200.00, 'Transfer']
  ];
  tx['2026-12'] = {
    items: dec.map(([date, desc, amt, cat, ai]) => ({
      id: id('d'), date, desc, amt, cat,
      acct: desc.startsWith('ZELLE') || desc.startsWith('VENMO') ? 'chk' : 'visa',
      tag: desc.startsWith('CINEMARK') ? 'date night' : '', ...(ai ? { ai: true } : {})
    }))
  };
  const store = { 'budgeter:plan': JSON.stringify(plan), 'budgeter:moved-v1': '1' };
  Object.entries(tx).forEach(([m, v]) => { store['budgeter:tx-' + m] = JSON.stringify(v); });
  return store;
}

/* ---------- injected before the page's own script ---------- */
// The fake AI sorts by keyword; real sorting is done by Ollama in the desktop app.
const AI_GUESS = { chewy: 'Pets', wholefds: 'Groceries', lyft: 'Transport', spotify: 'Subscriptions', petsmart: 'Pets', ulta: 'Shopping' };
function injectScript({ seed, fakeAI }) {
  return `
(()=>{
  /* the page's clock reads 8 December 2026, noon, and keeps ticking from there */
  const RealDate=Date,offset=new RealDate(2026,11,8,12,0,0).getTime()-RealDate.now();
  class FixedDate extends RealDate{constructor(...a){a.length?super(...a):super(RealDate.now()+offset)}static now(){return RealDate.now()+offset}}
  window.Date=FixedDate;
  ${seed ? `if(!localStorage.getItem('budgeter:seeded')){
    Object.entries(${JSON.stringify(seed)}).forEach(([k,v])=>localStorage.setItem(k,v));
    localStorage.setItem('budgeter:seeded','1');
  }` : ''}
  ${fakeAI ? `const guess=${JSON.stringify(AI_GUESS)},wait=ms=>new Promise(r=>setTimeout(r,ms));
  window.budgeterDesktop={
    status:async()=>({running:true,models:['gemma3:4b','qwen3-vl:8b']}),
    json:async req=>{
      await wait(150);
      const props=req.schema&&req.schema.properties||{};
      if(props.transactions)return{ok:true,data:{transactions:[]}};
      const out={};
      req.prompt.split('\\n').filter(l=>/^\\d+\\. /.test(l)).forEach(l=>{const n=l.split('.')[0],d=l.slice(n.length+2).toLowerCase();const k=Object.keys(guess).find(k=>d.includes(k));out[n]=k?guess[k]:'Uncategorized'});
      return{ok:true,data:out};
    },
    ask:()=>({id:'x',done:Promise.resolve({ok:true,text:''})}),
    stop:async()=>{},
    pdfText:async()=>({ok:false,code:'pdf_error'})
  };` : ''}
})();`;
}

/* ---------- a headless browser session on the app ---------- */
// Returns helpers: ev(js) runs code in the page, shoot(name, rectJs) saves a PNG, and so on.
async function openApp({ seed = sampleData(), fakeAI = true, outDir = path.join(ROOT, 'docs', 'images', 'user-guide'), port = 9333 } = {}) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'budgeter-shots-'));
  const browser = spawn(browserPath(), ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${profile}`, `--remote-debugging-port=${port}`, '--force-color-profile=srgb', 'about:blank'], { stdio: 'ignore' });
  let list = [];
  for (let i = 0; i < 75 && !list.some(t => t.type === 'page'); i++) {
    try { list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); } catch (e) {}
    await sleep(200);
  }
  const page = list.find(t => t.type === 'page');
  if (!page) { browser.kill(); throw new Error('The browser did not start.'); }
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.addEventListener('open', r));
  let msgId = 0;
  const pending = new Map();
  ws.addEventListener('message', e => {
    const m = JSON.parse(e.data);
    if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(p.method + ': ' + m.error.message)) : p.res(m.result); }
  });
  const send = (method, params = {}) => { const i = ++msgId; ws.send(JSON.stringify({ id: i, method, params })); return new Promise((res, rej) => pending.set(i, { res, rej, method })); };
  async function ev(expression) {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error('In the page: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text) + '\n  while running: ' + expression.slice(0, 120));
    return r.result.value;
  }
  const W = 1180, SCALE = 1.5;
  const viewport = async height => { await send('Emulation.setDeviceMetricsOverride', { width: W, height, deviceScaleFactor: SCALE, mobile: false }); await sleep(150); };
  const fitPage = async () => viewport(Math.max(900, await ev('document.documentElement.scrollHeight')));
  async function load() {
    await send('Page.navigate', { url: pathToFileURL(APP).href });
    // the app can take a few seconds to load from a slow or network drive
    for (let i = 0; i < 100; i++) { try { if (await ev('document.readyState==="complete"&&!!document.querySelector("#main .eq,#main .sec")')) break; } catch (e) {} await sleep(200); }
    await sleep(500);
  }
  async function shoot(name, rectJs, pad = 10) {
    const r = await ev(`(()=>{${rectJs}})()`);
    if (!r) throw new Error('Nothing on the page to capture for ' + name);
    const clip = { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad), width: Math.min(W, r.width + pad * 2), height: r.height + pad * 2, scale: 1 };
    const shot = await send('Page.captureScreenshot', { format: 'png', clip });
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, name + '.png'), Buffer.from(shot.data, 'base64'));
    console.log('saved', name + '.png', Math.round(clip.width) + 'x' + Math.round(clip.height));
  }
  const click = async sel => { await ev(`document.querySelector(${JSON.stringify(sel)}).click()`); await sleep(400); };
  const tab = async t => { await ev(`document.querySelector('[data-tab="${t}"]').click()`); await sleep(500); await viewport(900); await ev('scrollTo(0,0)'); await sleep(100); await fitPage(); };
  async function dialogShot(name, height = 1000) {
    await viewport(height); await ev('scrollTo(0,0)'); await sleep(200);
    await shoot(name, box(DLG), 14);
  }
  function close() { try { ws.close(); } catch (e) {} browser.kill(); // on Windows the browser can still hold files in the profile for a moment; a leftover temp folder is harmless
    setTimeout(() => { try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5 }); } catch (e) { console.warn('Could not remove the temporary profile ' + profile); } }, 1000); }

  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  await viewport(900);
  await send('Page.addScriptToEvaluateOnNewDocument', { source: injectScript({ seed, fakeAI }) });
  await load();
  return { send, ev, viewport, fitPage, shoot, click, tab, dialogShot, load, close, sleep };
}

/* rectangle helpers, written as page code: from the top of element a to the bottom of element b, or one element */
const span = (a, b) => `const A=${a},B=${b};if(!A||!B)return null;const r1=A.getBoundingClientRect(),r2=B.getBoundingClientRect();return{x:Math.min(r1.left,r2.left),y:r1.top,width:Math.max(r1.right,r2.right)-Math.min(r1.left,r2.left),height:r2.bottom-r1.top}`;
const box = el => `const E=${el};if(!E)return null;const r=E.getBoundingClientRect();return{x:r.left,y:r.top,width:r.width,height:r.height}`;
const MAIN = `document.querySelector('#main')`;
const DLG = `document.querySelector('#dlg')`;
const closeDialog = `document.querySelector('#dlg').close()`;

/* ---------- the guide's screenshots ---------- */
async function main() {
  const outDir = arg('out') ? path.resolve(arg('out')) : undefined;
  const s = await openApp({ outDir });
  const { ev, viewport, fitPage, shoot, click, tab, dialogShot, sleep: wait } = s;
  try {
    // Overview: equation, bill reminder, quick log, calendar; then the Spending vs budget table
    await tab('overview');
    await shoot('overview', span(`document.querySelector('.top')`, `document.querySelector('.cal')`));
    await shoot('categories-budget', `const t=document.querySelector('[data-act="catadd"]').closest('.sec');${box('t')}`);

    // Spending tab
    await tab('spend');
    await shoot('spending', span(MAIN + `.querySelector('.sec')`, `document.querySelector('#main table')`));

    // Categories editor: a rename typed in, a new category added, then the confirmation
    await viewport(900); await ev('scrollTo(0,0)');
    await click('[data-act="tcats"]'); await wait(300);
    await ev(`(()=>{const i=[...document.querySelectorAll('[data-cname]')].find(x=>x.value==='Take Out');i.value='Eating out';i.dispatchEvent(new Event('input'));
      const n=document.querySelector('#cnew');n.value="Kids' activities";document.querySelector('#cnewb').value='150';document.querySelector('#cadd').click()})()`);
    await wait(200);
    await ev(`document.querySelector('#cnew').blur()`);
    // the full list is long, so the guide shows its top (with the rename) and its bottom (adding, Save)
    await viewport(2000); await ev('scrollTo(0,0)'); await wait(200);
    await shoot('categories-editor', span("document.querySelector('#dlg h3')", "document.querySelectorAll('#dlg .catlist .catrow')[4]"), 14);
    await shoot('categories-add', span("[...document.querySelectorAll('#dlg .catlist .catrow')].pop()", "document.querySelector('#dlg .acts')"), 14);
    await click('#csave'); await wait(200);
    await dialogShot('categories-confirm', 900); await ev(closeDialog);

    // Category rules
    await viewport(900);
    await click('[data-act="trules"]');
    await dialogShot('category-rules', 1600); await ev(closeDialog);

    // AI picks to review, with one pick unticked
    await viewport(900);
    await ev(`(()=>{const s=document.querySelector('#fc');s.value='__ai';s.dispatchEvent(new Event('change'))})()`); await wait(300);
    await ev(`(()=>{const b=[...document.querySelectorAll('[data-act="taisel"]')].find(x=>x.closest('tr').textContent.includes('CVS'));b.checked=false;b.dispatchEvent(new Event('change',{bubbles:true}))})()`); await wait(300);
    await fitPage();
    await shoot('ai-review', span(`document.querySelector('[data-act="timport"]').closest('.row')`, `document.querySelector('#main table')`));
    await ev(`(()=>{const s=document.querySelector('#fc');s.value='';s.dispatchEvent(new Event('change'))})()`); await wait(200);

    // Import window with pasted CSV rows, sorted by memory, rules and the fake AI
    await viewport(900); await ev('scrollTo(0,0)');
    await click('[data-act="timport"]'); await wait(600);
    const csv = ['Date,Description,Amount',
      "12/01/2026,TRADER JOE'S #552,-64.20", '12/02/2026,SHELL OIL 57442,-41.75', '12/03/2026,CHEWY.COM,-58.99',
      '12/04/2026,WHOLEFDS MKT 10233,-73.48', '12/05/2026,LYFT *RIDE SAT 9PM,-18.40', '12/06/2026,SPOTIFY USA,-11.99',
      '12/07/2026,ACME HOLDINGS 0091,-25.00', '12/08/2026,ONLINE PMT THANK YOU,412.35'].join('\n');
    await ev(`(()=>{document.querySelector('#ia').value='visa';document.querySelector('#ip').value=${JSON.stringify(csv)};document.querySelector('#ipc').click()})()`);
    await wait(1500);
    // reading pasted text looks for the account again; pick the card, as you would
    await ev(`(()=>{const a=document.querySelector('#ia');a.value='visa';a.dispatchEvent(new Event('change',{bubbles:true}))})()`); await wait(300);
    await viewport(2400); await ev('scrollTo(0,0)'); await wait(300);
    await shoot('import-dialog', span("document.querySelector('#dlg h3')", "document.querySelector('#ip').closest('.fld')"), 14);
    await shoot('import-preview', box("document.querySelector('#iprev')"), 14);
    await ev(closeDialog); await wait(200);

    // Bills, Accounts, Trends
    await tab('bills'); await shoot('bills', box(MAIN));
    await tab('accounts'); await shoot('accounts', box(MAIN));
    await tab('trends'); await wait(600); await fitPage();
    await shoot('trends', span(`document.querySelector('#ask')`, `document.querySelectorAll('#main .sec')[1].querySelector('.viz')`));
    await viewport(3000); await ev('scrollTo(0,0)'); await wait(300);
    await shoot('trends-charts', span(`document.querySelector('#charts h2')`, `document.querySelector('#charts .chart')`));

    // Kickoff (Redo kickoff in the footer)
    await viewport(900); await ev('scrollTo(0,0)');
    await click('[data-act="kickoff"]'); await wait(400); await fitPage();
    await shoot('kickoff', box(MAIN));

    // First import: no spending saved yet, so Import statement asks you to check your categories first
    await ev(`(()=>{Object.keys(localStorage).filter(k=>k.startsWith('budgeter:tx-')).forEach(k=>localStorage.removeItem(k));
      const p=JSON.parse(localStorage.getItem('budgeter:plan'));delete p.catsSeen;localStorage.setItem('budgeter:plan',JSON.stringify(p))})()`);
    await s.load();
    await tab('spend');
    await viewport(900); await ev('scrollTo(0,0)');
    await click('[data-act="timport"]'); await wait(600);
    await dialogShot('first-import', 700); await ev(closeDialog);
  } finally {
    s.close();
  }
}

module.exports = { openApp, sampleData, span, box };
if (require.main === module) main().then(() => process.exit(0), e => { console.error(e.message || e); process.exit(1); });

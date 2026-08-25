/* Post-render verification.
   index.js builds the page as one big template literal, which means the inline
   <script> is escaped twice. `node --check index.js` cannot see inside it, so a
   broken escape (e.g. \' collapsing to ') ships as a runtime SyntaxError.
   This checks the *rendered output* instead. Run: node verify.js */

const vm = require('vm');
const path = require('path');

let html = '';
const framework = {
  http(name, handler) {
    handler({ method: 'GET' }, {
      set() { return this; },
      status() { return this; },
      send(body) { html = body; }
    });
  }
};

// Stub the functions-framework so index.js renders without a server.
const Module = require('module');
const origResolve = Module._resolveFilename;
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === '@google-cloud/functions-framework') return framework;
  return origLoad.apply(this, arguments);
};

require(path.join(__dirname, 'index.js'));
Module._load = origLoad;
Module._resolveFilename = origResolve;

const fail = [];
const pass = [];
const check = (ok, label) => (ok ? pass : fail).push(label);

check(html.length > 0, 'page renders');

// 1. Inline script must actually parse.
const scripts = [...html.matchAll(/<script(?![^>]*type=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
check(scripts.length === 1, 'exactly one inline script (found ' + scripts.length + ')');
scripts.forEach((src, i) => {
  try { new vm.Script(src); check(true, 'inline script #' + i + ' parses'); }
  catch (e) { check(false, 'inline script #' + i + ' SYNTAX ERROR: ' + e.message); }
});

// 2. JSON-LD must be valid JSON.
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => m[1]);
check(ld.length === 1, 'one JSON-LD block');
ld.forEach((src, i) => {
  try { JSON.parse(src); check(true, 'JSON-LD #' + i + ' valid'); }
  catch (e) { check(false, 'JSON-LD #' + i + ' INVALID: ' + e.message); }
});

// 3. Meta tags that carry existing search ranking must survive verbatim.
const REQUIRED_META = [
  '<title>Rahul Gorai — Cloud Engineer</title>',
  '<meta name="title" content="Rahul Gorai — Cloud Engineer" />',
  '<meta name="description" content="4x Multi-Cloud Certified Cloud Engineer. Building resilient infrastructure with AWS, Kubernetes, Terraform, and Docker." />',
  '<meta property="og:type" content="website" />',
  '<meta property="og:url" content="https://rahulgorai.dev/" />',
  '<meta property="og:title" content="Rahul Gorai — Cloud Engineer" />',
  '<meta property="og:description" content="4x Multi-Cloud Certified Cloud Engineer. Building resilient infrastructure with AWS, Kubernetes, Terraform, and Docker." />',
  '<meta name="twitter:title" content="Rahul Gorai — Cloud Engineer" />',
  '<meta name="twitter:description" content="4x Multi-Cloud Certified Cloud Engineer specializing in AWS, Kubernetes, and Terraform." />'
];
REQUIRED_META.forEach(m => check(html.includes(m), 'meta preserved: ' + m.slice(0, 62)));

// 4. No dead LinkedIn CDN references (the old og:image 403s).
check(!html.includes('media.licdn.com'), 'no expired LinkedIn CDN URLs');

// 5. Structure.
check((html.match(/<h1/g) || []).length === 1, 'exactly one <h1>');
['index', 'about', 'impact', 'experience', 'stack', 'projects', 'credentials', 'education', 'contact']
  .forEach(id => check(html.includes('id="' + id + '"'), 'section #' + id));
check(html.includes('alt="Portrait of Rahul Gorai'), 'portrait has alt text');
check(/lang="en"/.test(html), 'lang attribute');

// 6. Weight budget.
const kb = Buffer.byteLength(html) / 1024;
check(kb < 200, 'payload ' + kb.toFixed(1) + 'KB < 200KB');

pass.forEach(p => console.log('  ok   ' + p));
fail.forEach(f => console.log('  FAIL ' + f));
console.log('\n' + pass.length + ' passed, ' + fail.length + ' failed');
process.exit(fail.length ? 1 : 0);

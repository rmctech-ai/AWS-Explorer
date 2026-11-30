/* Cloud Lab UI: two simulators behind one tab.
   s3  → AWSLAB.s3  (bucket config + bucket policy + identity policies, replayed against requests)
   cdn → AWSLAB.cdn (CloudFront distribution, replayed against a sequence of viewer requests) */
window.LAB = (function () {
  const DEFAULTS = {
    s3: `{
  "bucket": "raul-files",
  "blockPublicAccess": true,
  "encryption": "SSE-S3",
  "versioning": true,
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      {
        "Sid": "DenyPlainHTTP",
        "Effect": "Deny",
        "Principal": "*",
        "Action": "s3:*",
        "Resource": ["arn:aws:s3:::raul-files", "arn:aws:s3:::raul-files/*"],
        "Condition": { "Bool": { "aws:SecureTransport": "false" } }
      }
    ]
  },
  "iam": {
    "role/uploader": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": "s3:PutObject", "Resource": "arn:aws:s3:::raul-files/uploads/*" }
      ]
    }
  }
}
`,
    cdn: `{
  "comment": "static site + files",
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultRootObject": "index.html",
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`
  };
  const SEVORD = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3 };
  const SEVCLS = { CRITICAL: 'bad', HIGH: 'bad', MEDIUM: 'skip', LOW: 'skip' };
  const modeOf = l => (l.challenge && l.challenge.lab) || l.lab || 's3';
  function run(mode, text, ch) {
    ch = ch || {};
    if (mode === 'cdn') return AWSLAB.cdn(text, ch);
    return AWSLAB.s3(text, ch);
  }
  function findingsHTML(esc, fs) {
    if (!fs || !fs.length) return `<div class="lh" style="margin:10px 0 2px">SECURITY & BEST-PRACTICE FINDINGS</div><div class="tr ok">✓ none: clean</div>`;
    const s = fs.slice().sort((a, b) => SEVORD[a.sev] - SEVORD[b.sev]); const cnt = {}; s.forEach(f => cnt[f.sev] = (cnt[f.sev] || 0) + 1);
    return `<div class="lh" style="margin:10px 0 2px">FINDINGS <span>${Object.entries(cnt).map(([k, v]) => v + ' ' + k).join(' · ')}</span></div>` + s.map(f => `<div class="tr ${SEVCLS[f.sev]}"><b>${f.sev}</b> ${esc(f.msg)}<br><i>Fix: ${esc(f.fix)}</i></div>`).join('');
  }
  const pre = (esc, lines, title, open) => `<details class="stp" ${open ? 'open' : ''}><summary class="tr">${title}</summary><pre class="slog">${esc(lines.join('\n'))}</pre></details>`;
  function renderResult(esc, r, ch) {
    let h = '';
    if (r.mode === 's3') {
      if (r.error) return `<div class="dec err">✕ REJECTED BY S3</div><pre class="slog">${esc(r.error)}</pre><div class="why">S3 validates the whole configuration before saving it. Nothing was applied.</div>`;
      const allowed = r.results.filter(x => x.ok).length;
      h += `<div class="dec allow">✓ CONFIGURATION SAVED</div><div class="why">bucket <b>${esc(r.bucket)}</b> · Block Public Access <b>${Object.values(r.bpa).filter(Boolean).length}/4</b> · encryption <b>${esc(r.encryption)}</b>${r.replication ? ' · ' + esc(r.replication) : ''} · <b>${allowed}</b> of ${r.results.length} requests allowed</div>`;
      h += `<div class="lh" style="margin:10px 0 2px">REQUESTS <span>who → action → object</span></div>` + r.results.map(x => `<div class="tr ${x.ok && x.status < 400 ? 'ok' : 'bad'}"><b>${x.status === 0 ? 'CORS' : x.status}</b> ${esc(x.who)} · <code>${esc(x.action || '')}</code> ${esc(x.key != null ? x.key : '(bucket)')}${x.tls === false ? ' · <i>http://</i>' : ''}${x.origin ? ' · from ' + esc(x.origin) : ''}<br><i>${esc(x.why)}</i></div>`).join('');
      if (r.cli.length) h += pre(esc, r.cli, 'what the CLI / curl would print', false);
      if (r.costRows) h += pre(esc, ['OBJECTS                       GB     AGE   CLASS                $/MONTH'].concat(r.costRows.map(x => `${String((x.key || x.prefix) + (x.noncurrent ? ' (old ver)' : '')).padEnd(28)}${String(x.gb).padStart(5)}  ${String(x.ageDays + 'd').padStart(5)}   ${x.cls.padEnd(19)}${x.cost.toFixed(2).padStart(8)}`), ['', `TOTAL ≈ $${r.monthly.toFixed(2)} per month (storage only, us-east-1 list prices)`]), `STORAGE COST ≈ $${r.monthly.toFixed(2)}/month`, true);
    } else {
      if (r.error) return `<div class="dec err">✕ UPDATE DISTRIBUTION FAILED</div><pre class="slog">${esc(r.error)}</pre><div class="why">CloudFront rejected the configuration, so the old one stays deployed.</div>`;
      h += `<div class="dec allow">✓ DISTRIBUTION DEPLOYED</div><div class="why"><b>${esc(r.domain)}</b> · cache hit ratio <b>${r.stats.hitRatio}%</b> (${r.stats.hits} hits / ${r.stats.requests} requests) · ${r.stats.origin} origin fetches · ${r.stats.kbOut} KB to viewers, ${r.stats.kbOrigin} KB from origin</div>`;
      h += `<div class="lh" style="margin:10px 0 2px">VIEWER REQUESTS <span>replayed in order</span></div>` + r.results.map(x => x.invalidation
        ? `<div class="tr skip"><b>INVALIDATE</b> ${esc(x.invalidation.join(' '))} → ${x.removed} removed</div>`
        : `<div class="tr ${x.status >= 400 ? 'bad' : x.status >= 300 ? 'skip' : 'ok'}"><b>t=${x.t}s ${x.status}</b> ${esc(x.scheme === 'http' ? 'http://' : '')}${esc(x.path + (x.query ? '?' + x.query : ''))}${x.country ? ' · from ' + esc(x.country) : ''}${x.attack ? ' · ' + esc(x.attack) : ''} · <code>${esc(x.xcache)}</code>${x.age != null ? ' · Age ' + x.age : ''}${x.encoding ? ' · br' : ''}<br><i>behavior ${esc(x.behavior)} → ${esc(x.origin)}: ${esc(x.why)}</i></div>`).join('');
      const hdr = r.results.filter(x => !x.invalidation).slice(0, 3).map(x => `$ curl -sI ${x.scheme || 'https'}://${r.domain}${x.path}${x.query ? '?' + x.query : ''}\nHTTP/2 ${x.status}\n${x.status === 301 ? 'location: ' + x.why.replace('Location: ', '') + '\n' : ''}x-cache: ${x.xcache}${x.age != null ? '\nage: ' + x.age : ''}${x.encoding ? '\ncontent-encoding: br' : ''}${x.hsts ? '\nstrict-transport-security: max-age=31536000; includeSubDomains' : ''}\nvia: 1.1 6e2f0c8a.cloudfront.net (CloudFront)\nx-amz-cf-pop: SIN2-P3`);
      h += pre(esc, hdr, 'response headers (first 3 requests)', false);
    }
    return h + findingsHTML(esc, r.findings);
  }
  function render(body, l, api) {
    const ch = l.challenge || {}; const esc = api.esc; const mode = modeOf(l);
    const saved = api.drafts[l.id]; const text = saved != null ? saved : (ch.starter != null ? ch.starter : DEFAULTS[mode]);
    const file = mode === 'cdn' ? 'distribution.json' : 'bucket.json';
    const btn = mode === 'cdn' ? '▶ deploy + replay requests' : '▶ apply + test requests';
    const blurb = mode === 'cdn' ? 'Deploys your CloudFront distribution (simulated), then replays a sequence of viewer requests through it: behaviours, cache keys and TTLs, HIT/MISS, HTTPS redirects, OAC, signed URLs, geo blocking and WAF.'
      : 'Saves your bucket configuration (simulated S3 in ap-southeast-1, account 123456789012), then sends test requests as different callers and evaluates them the way IAM does: explicit Deny beats Allow, and anything not allowed is denied.';
    body.innerHTML = `<div class="lab dk"><div class="col"><div class="lh">${file} <span>edit me · Ctrl+Enter runs</span></div><textarea id="labText" spellcheck="false">${esc(text)}</textarea></div>
      <div class="col"><div class="lh">CLOUD LAB <span>${mode === 'cdn' ? 'CloudFront · global edge' : 'S3 · ap-southeast-1'}</span></div>
        <div class="btnrow"><button class="btn" id="runBtn">${btn}</button><button class="btn ghost" id="resetBtn">RESET</button></div>
        <div id="labOut" class="labout"><span class="cm">${blurb}</span></div></div></div>` + api.taskBar(l);
    const ta = body.querySelector('#labText');
    ta.oninput = () => api.drafts[l.id] = ta.value;
    ta.onkeydown = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); body.querySelector('#runBtn').click(); }
      else if (e.key === 'Tab') { e.preventDefault(); const p = ta.selectionStart; ta.value = ta.value.slice(0, p) + '  ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = p + 2; api.drafts[l.id] = ta.value; }
      else if (e.key === 'Enter') { const p = ta.selectionStart; const line = ta.value.slice(0, p).split('\n').pop(); let ind = (line.match(/^\s*/) || [''])[0]; if (/[{[]\s*$/.test(line)) ind += '  '; e.preventDefault(); ta.value = ta.value.slice(0, p) + '\n' + ind + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = p + 1 + ind.length; api.drafts[l.id] = ta.value; }
      e.stopPropagation();
    };
    const out = body.querySelector('#labOut');
    body.querySelector('#runBtn').onclick = () => {
      const r = run(mode, ta.value, ch);
      let h = renderResult(esc, r, ch);
      if (ch.check) { let res; try { res = ch.check(r, o => run(mode, ta.value, Object.assign({}, ch, o))); } catch (e) { res = 'check error: ' + e.message; }
        if (res === true) { api.solve(l.id); h = `<div class="dec allow" style="margin-bottom:8px">✓ Challenge requirements met</div>` + h; }
        else h = `<div class="dec imp" style="margin-bottom:8px;font-size:12px">Challenge: ${esc(typeof res === 'string' ? res : 'not met yet')}</div>` + h; }
      out.innerHTML = h; out.scrollTop = 0;
    };
    body.querySelector('#resetBtn').onclick = () => { api.drafts[l.id] = null; render(body, l, api); };
  }
  return { render, run, DEFAULTS, modeOf };
})();

/* AWS lab engines (simulated, no AWS account involved):
   S3     → evaluates a bucket config (Block Public Access, bucket policy, identity policies, encryption, versioning)
            against a list of requests the way S3/IAM policy evaluation works: explicit deny > allow > implicit deny.
   CDN    → replays viewer requests through a CloudFront distribution config: behaviours, cache keys, TTLs,
            Cache-Control, invalidations, HTTPS policy, OAC, signed URLs, geo restriction and WAF. */
window.AWSLAB = (function () {
  const arr = x => x == null ? [] : Array.isArray(x) ? x : [x];
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const ACCT = '123456789012';
  const glob = (pat, s) => new RegExp('^' + String(pat).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i').test(String(s));
  const globCS = (pat, s) => new RegExp('^' + String(pat).replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\?/g, '.') + '$').test(String(s));
  function parseJSON(text) {
    try { return { v: JSON.parse(text) }; } catch (e) {
      let m = String(e.message).match(/position (\d+)/), msg = e.message;
      if (m) { const pos = +m[1]; const before = text.slice(0, pos); msg = `${e.message.replace(/ in JSON at position \d+.*/, '')} at line ${before.split('\n').length}, column ${pos - before.lastIndexOf('\n')}`; }
      return { err: 'MalformedPolicy / invalid JSON: ' + msg };
    }
  }
  /* ---------------- IAM-style condition evaluation ---------------- */
  const ipIn = (ip, cidr) => { const [b, bits] = String(cidr).split('/'); const n = s => s.split('.').reduce((a, x) => a * 256 + (+x), 0); if (!/^\d+\.\d+\.\d+\.\d+$/.test(ip) || !/^\d+\.\d+\.\d+\.\d+$/.test(b)) return false; const m = bits == null ? 32 : +bits; const mask = m === 0 ? 0 : Math.pow(2, 32) - Math.pow(2, 32 - m); return Math.floor(n(ip) / Math.pow(2, 32 - m)) === Math.floor(n(b) / Math.pow(2, 32 - m)) || (mask === 0); };
  function condOk(cond, ctx) {
    if (!cond) return true;
    for (const [op0, kv] of Object.entries(cond)) {
      const ifExists = /IfExists$/.test(op0); const op = op0.replace(/IfExists$/, ''); const forAny = /^ForAnyValue:/.test(op); const opn = op.replace(/^For(Any|All)Values?:/, '');
      for (const [key0, want0] of Object.entries(kv)) {
        const key = key0.toLowerCase(); const want = arr(want0).map(String); const have = ctx[key];
        if (opn === 'Null') { const isNull = have == null; if ((want[0] === 'true') !== isNull) return false; continue; }
        if (have == null) { if (ifExists) continue; if (/^String(Not)?Equals|NotIpAddress|ArnNotLike|ArnNotEquals/.test(opn) && /Not/.test(opn)) continue; return false; }
        const hv = arr(have).map(String);
        const test = v => {
          switch (opn) {
            case 'StringEquals': case 'ArnEquals': return want.includes(v);
            case 'StringEqualsIgnoreCase': return want.map(x => x.toLowerCase()).includes(v.toLowerCase());
            case 'StringNotEquals': case 'ArnNotEquals': return !want.includes(v);
            case 'StringLike': case 'ArnLike': return want.some(w => globCS(w, v));
            case 'StringNotLike': case 'ArnNotLike': return !want.some(w => globCS(w, v));
            case 'Bool': return want.includes(String(v));
            case 'IpAddress': return want.some(c => ipIn(v, c));
            case 'NotIpAddress': return !want.some(c => ipIn(v, c));
            case 'NumericLessThan': return +v < +want[0]; case 'NumericLessThanEquals': return +v <= +want[0];
            case 'NumericGreaterThan': return +v > +want[0]; case 'NumericGreaterThanEquals': return +v >= +want[0];
            case 'DateLessThan': return Date.parse(v) < Date.parse(want[0]); case 'DateGreaterThan': return Date.parse(v) > Date.parse(want[0]);
            default: return false;
          }
        };
        if (!(forAny ? hv.some(test) : hv.every(test))) return false;
      }
    }
    return true;
  }
  /* ---------------- S3 ---------------- */
  const PUBLIC_SAFE_KEYS = ['aws:sourcearn', 'aws:sourceaccount', 'aws:principalorgid', 'aws:sourcevpce', 'aws:sourcevpc', 'aws:principalaccount', 'aws:sourceip', 'aws:principalarn'];
  const principalIsPublic = p => p === '*' || (isObj(p) && arr(p.AWS).includes('*'));
  function stmtIsPublic(st) {
    if (st.Effect !== 'Allow' || !principalIsPublic(st.Principal)) return false;
    const keys = Object.values(st.Condition || {}).flatMap(kv => Object.keys(kv).map(k => k.toLowerCase()));
    return !keys.some(k => PUBLIC_SAFE_KEYS.includes(k));
  }
  function principalMatch(p, req) {
    if (p === '*') return true;
    if (!isObj(p)) return false;
    if (arr(p.AWS).some(a => a === '*' || (req.arn && (a === req.arn || a === `arn:aws:iam::${req.account}:root` || /^\d{12}$/.test(a) && a === req.account || glob(a, req.arn))))) return true;
    if (arr(p.Service).some(s => s === req.service)) return true;
    return false;
  }
  const actionMatch = (acts, a) => arr(acts).some(x => glob(x, a));
  const resMatch = (ress, r) => arr(ress).some(x => globCS(x, r));
  function evalPolicies(policies, req) {
    // policies: [{src, doc}] ; returns {decision, by}
    let allow = null, deny = null;
    for (const { src, doc } of policies) for (const [i, st] of arr(doc.Statement).entries()) {
      if (src === 'bucket' && !(st.Principal && principalMatch(st.Principal, req)) && !(st.NotPrincipal)) continue;
      if (st.NotPrincipal && principalMatch(st.NotPrincipal, req)) continue;
      const actOk = st.Action ? actionMatch(st.Action, req.action) : (st.NotAction ? !actionMatch(st.NotAction, req.action) : false);
      if (!actOk) continue;
      const resOk = st.Resource ? resMatch(st.Resource, req.resource) : (st.NotResource ? !resMatch(st.NotResource, req.resource) : false);
      if (!resOk) continue;
      if (!condOk(st.Condition, req.ctx)) continue;
      const label = `${src === 'bucket' ? 'bucket policy' : src} statement "${st.Sid || '#' + (i + 1)}"`;
      if (st.Effect === 'Deny') { deny = deny || label; } else if (st.Effect === 'Allow') allow = allow || label;
    }
    return deny ? { ok: false, why: 'explicit Deny in ' + deny } : allow ? { ok: true, why: 'Allow from ' + allow } : { ok: false, why: 'implicit deny (no statement allows it)' };
  }
  const PRICE = { STANDARD: 0.023, INTELLIGENT_TIERING: 0.023, STANDARD_IA: 0.0125, ONEZONE_IA: 0.01, GLACIER_IR: 0.004, GLACIER: 0.0036, DEEP_ARCHIVE: 0.00099 };
  const DEFAULT_OBJECTS = ['reports/q3.pdf', 'reports/q4.pdf', 'site/index.html', 'uploads/photo.jpg', 'index.html', 'images/logo.png', 'uploads/report.pdf', 'private/salary.csv'];
  function s3(text, opts) {
    opts = opts || {};
    const R = { mode: 's3', findings: [], results: [], log: [] };
    const F = (sev, msg, fix) => { if (!R.findings.some(f => f.msg === msg)) R.findings.push({ sev, msg, fix }); };
    const p = parseJSON(text); if (p.err) { R.error = p.err; return R; }
    const c = p.v; if (!isObj(c)) { R.error = 'config must be a JSON object'; return R; }
    R.config = c;
    const bucket = c.bucket || 'raul-files'; R.bucket = bucket;
    if (!/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/.test(bucket) || /\.\./.test(bucket) || /^\d+\.\d+\.\d+\.\d+$/.test(bucket)) { R.error = `InvalidBucketName: The specified bucket is not valid ("${bucket}"): use 3-63 lowercase letters, numbers, dots and hyphens`; return R; }
    const bpa0 = c.blockPublicAccess; const bpa = bpa0 === true || bpa0 == null ? { BlockPublicAcls: true, IgnorePublicAcls: true, BlockPublicPolicy: true, RestrictPublicBuckets: true } : bpa0 === false ? {} : bpa0;
    R.bpa = bpa;
    const pol = c.policy || c.bucketPolicy || null;
    if (pol) {
      if (!isObj(pol) || !arr(pol.Statement).length) { R.error = 'MalformedPolicy: Policy has no statements'; return R; }
      if (pol.Version && pol.Version !== '2012-10-17') F('LOW', `policy Version "${pol.Version}" is outdated (variables like \${aws:username} won't work)`, 'use "Version": "2012-10-17"');
      for (const [i, st] of arr(pol.Statement).entries()) {
        const sid = st.Sid || '#' + (i + 1);
        if (!['Allow', 'Deny'].includes(st.Effect)) { R.error = `MalformedPolicy: Invalid effect in statement ${sid}: ${st.Effect}`; return R; }
        if (!st.Principal && !st.NotPrincipal) { R.error = `MalformedPolicy: Missing required field Principal (statement ${sid})`; return R; }
        if (!st.Action && !st.NotAction) { R.error = `MalformedPolicy: Missing required field Action (statement ${sid})`; return R; }
        if (!st.Resource && !st.NotResource) { R.error = `MalformedPolicy: Missing required field Resource (statement ${sid})`; return R; }
        for (const r of arr(st.Resource)) if (!new RegExp(`^arn:aws:s3:::${bucket.replace(/\./g, '\\.')}(/.*)?$`).test(r) && r !== '*') { R.error = `MalformedPolicy: Policy has invalid resource ${r} (statement ${sid}) — this bucket's ARN is arn:aws:s3:::${bucket}`; return R; }
        const acts = arr(st.Action);
        const objActs = acts.filter(a => /^s3:(Get|Put|Delete)Object/.test(a)); const objRes = arr(st.Resource).some(r => /\/.+/.test(r) || r === '*');
        if (objActs.length && !objRes && st.Effect === 'Allow') F('MEDIUM', `statement ${sid} grants ${objActs.join(', ')} on the bucket ARN only; object actions need arn:aws:s3:::${bucket}/* (it will never match)`, `add "arn:aws:s3:::${bucket}/*" to Resource`);
        if (stmtIsPublic(st)) {
          if (bpa.BlockPublicPolicy) { R.error = `An error occurred (AccessDenied) when calling the PutBucketPolicy operation: User: arn:aws:iam::${ACCT}:user/raul is not authorized to perform: s3:PutBucketPolicy on resource: "arn:aws:s3:::${bucket}" because public policies are blocked by the BlockPublicPolicy block public access setting (statement ${sid} allows Principal "*")`; return R; }
          const w = acts.some(a => /\*|Put|Delete/.test(a));
          F(w ? 'CRITICAL' : 'HIGH', `statement ${sid} makes the bucket public: anyone on the internet can ${w ? 'write or delete objects' : 'read objects'}`, w ? 'never allow public writes; use presigned URLs' : 'keep the bucket private and serve through CloudFront with OAC');
        }
        if (st.Effect === 'Allow' && acts.some(a => a === 's3:*' || a === '*')) F('HIGH', `statement ${sid} grants s3:* (every action, including delete and policy changes)`, 'list only the actions needed, e.g. s3:GetObject');
      }
    }
    const tlsDeny = pol && arr(pol.Statement).some(st => st.Effect === 'Deny' && st.Condition && Object.entries(st.Condition).some(([op, kv]) => /Bool/.test(op) && kv['aws:SecureTransport'] != null && String(kv['aws:SecureTransport']) === 'false'));
    if (!tlsDeny) F('MEDIUM', 'no policy statement denies plain-HTTP requests (aws:SecureTransport = false)', 'add a Deny statement with "Bool": {"aws:SecureTransport": "false"}');
    if (!bpa.BlockPublicPolicy || !bpa.RestrictPublicBuckets) F('MEDIUM', 'Block Public Access is not fully enabled on this bucket', 'set all four Block Public Access settings to true (and at the account level)');
    const enc = c.encryption || 'SSE-S3'; R.encryption = enc;
    if (!/^(SSE-S3|SSE-KMS|DSSE-KMS)$/.test(enc)) { R.error = `InvalidRequest: unknown encryption "${enc}" (use SSE-S3 or SSE-KMS)`; return R; }
    if (c.versioning !== true) F('LOW', 'versioning is off: overwrites and deletes cannot be undone', 'enable versioning (plus a lifecycle rule to expire old versions)');
    if (c.website) F('MEDIUM', 'S3 static website hosting serves over HTTP only and needs a public bucket', 'serve through CloudFront with OAC instead');
    const MIN = { STANDARD_IA: 30, ONEZONE_IA: 30 };
    for (const r of arr(c.lifecycle)) {
      if (!isObj(r)) { R.error = 'MalformedXML: each lifecycle rule must be an object'; return R; }
      if (r.expireDays != null && !(+r.expireDays >= 1)) { R.error = "InvalidArgument: 'Days' for Expiration action must be a positive integer"; return R; }
      for (const t of arr(r.transitions)) {
        if (!PRICE[t.class]) { R.error = `InvalidStorageClass: The storage class you specified is not valid (${t.class})`; return R; }
        if (MIN[t.class] && +t.days < MIN[t.class]) { R.error = `InvalidArgument: 'Days' in Transition action must be greater than or equal to 30 for storageClass '${t.class}'`; return R; }
        if (r.expireDays != null && +r.expireDays <= +t.days) { R.error = `InvalidArgument: 'Days' in the Expiration action for filter '${r.prefix || ''}' must be greater than 'Days' in the Transition action`; return R; }
      }
      if (r.noncurrentExpireDays != null && c.versioning !== true) F('LOW', 'a noncurrent-version rule does nothing while versioning is off', 'enable versioning');
    }
    if (c.replication) {
      if (c.versioning !== true) { R.error = "InvalidRequest: Versioning must be 'Enabled' on the bucket to apply a replication configuration"; return R; }
      if (!c.replication.role) { R.error = 'InvalidArgument: replication needs an IAM role that S3 can assume ("role")'; return R; }
      R.replication = `replicating new objects to ${c.replication.destBucket || '?'} in ${c.replication.region || '?'}`;
    }
    if (c.versioning === true && !arr(c.lifecycle).some(r => r.noncurrentExpireDays != null)) F('LOW', 'versioning is on but old versions are kept forever (you pay for every version)', 'add a lifecycle rule with "noncurrentExpireDays"');
    // cost
    if (opts.dataset) {
      let total = 0; R.costRows = [];
      for (const d of opts.dataset) {
        const rule = arr(c.lifecycle).filter(r => String(d.key || d.prefix || '').startsWith(r.prefix || '')).sort((a, b) => (b.prefix || '').length - (a.prefix || '').length)[0];
        let cls = 'STANDARD', gone = false;
        if (rule) {
          const ts = arr(rule.transitions).filter(t => +t.days <= d.ageDays).sort((a, b) => b.days - a.days); if (ts.length) cls = ts[0].class;
          if (d.noncurrent ? (rule.noncurrentExpireDays != null && d.ageDays >= rule.noncurrentExpireDays) : (rule.expireDays != null && d.ageDays >= rule.expireDays)) gone = true;
        }
        if (d.noncurrent && c.versioning !== true) gone = true;
        const cost = gone ? 0 : d.gb * PRICE[cls]; total += cost;
        R.costRows.push({ ...d, cls: gone ? 'EXPIRED' : cls, cost });
      }
      R.monthly = Math.round(total * 100) / 100;
    }
    // identities
    const iam = isObj(c.iam) ? c.iam : {}; R.iam = iam;
    for (const [name, doc] of Object.entries(iam)) for (const st of arr(doc.Statement)) if (st.Effect === 'Allow' && arr(st.Action).some(a => a === 's3:*' || a === '*')) {
      if (arr(st.Resource).some(r => r === '*')) F('HIGH', `identity ${name} has s3:* on * (every bucket in the account)`, 'scope Action and Resource to this bucket and prefix');
      else F('MEDIUM', `identity ${name} has s3:* (every action, including DeleteObject and PutBucketPolicy)`, 'list only the actions the role needs');
    }
    // requests
    const reqs = opts.requests || [
      { who: 'anonymous', action: 's3:GetObject', key: 'images/logo.png' },
      { who: 'cloudfront', action: 's3:GetObject', key: 'images/logo.png' },
      { who: 'role/uploader', action: 's3:PutObject', key: 'uploads/new.pdf' },
      { who: 'role/uploader', action: 's3:GetObject', key: 'private/salary.csv' }
    ];
    const METHOD = a => /Put|Multipart|Upload/.test(a) ? 'PUT' : /Delete/.test(a) ? 'DELETE' : /Head/.test(a) ? 'HEAD' : 'GET';
    for (const q0 of reqs) {
      const q = Object.assign({}, q0);
      if (q.presignedBy) {
        if (q.expiresIn > 604800) { R.results.push({ ...q, who: q.presignedBy, ok: false, status: 400, why: 'AuthorizationQueryParametersError: X-Amz-Expires must be less than a week (in seconds) that is 604800' }); continue; }
        if ((q.age || 0) > (q.expiresIn || 900)) { R.results.push({ ...q, who: 'presigned by ' + q.presignedBy, action: q.action || 's3:GetObject', ok: false, status: 403, why: 'AccessDenied: Request has expired (X-Amz-Expires ' + (q.expiresIn || 900) + 's, used after ' + q.age + 's)' }); continue; }
        q.who = q.presignedBy;
      }
      if (q.origin) {
        const m = METHOD(q.action || 's3:GetObject');
        const rule = arr(c.cors).find(cr => arr(cr.origins).some(o => o === '*' || glob(o, q.origin)) && arr(cr.methods).map(x => String(x).toUpperCase()).includes(m));
        if (!rule) { R.results.push({ ...q, who: q.who || 'anonymous', action: q.action || 's3:GetObject', ok: false, status: 0, why: `browser blocked it: no CORS rule allows origin ${q.origin} with method ${m} (preflight failed)` }); continue; }
        if (arr(rule.origins).includes('*') && m !== 'GET') F('MEDIUM', 'CORS allows uploads from any origin ("*")', 'list your own site origin, e.g. "https://files.example.com"');
      }
      const who = q.who || 'anonymous';
      const req = { action: q.action || 's3:GetObject', resource: q.key != null ? `arn:aws:s3:::${bucket}/${q.key}` : `arn:aws:s3:::${bucket}`, ctx: {} };
      req.ctx['aws:securetransport'] = String(q.tls !== false);
      if (q.ip) req.ctx['aws:sourceip'] = q.ip;
      if (q.sse) req.ctx['s3:x-amz-server-side-encryption'] = q.sse;
      if (q.orgId) req.ctx['aws:principalorgid'] = q.orgId;
      if (q.vpce) req.ctx['aws:sourcevpce'] = q.vpce;
      if (q.prefix != null) req.ctx['s3:prefix'] = q.prefix;
      let policies = [];
      if (who === 'anonymous') { req.anonymous = true; }
      else if (/^cloudfront/.test(who)) { req.service = 'cloudfront.amazonaws.com'; req.ctx['aws:sourcearn'] = q.sourceArn || `arn:aws:cloudfront::${ACCT}:distribution/${q.dist || 'E2QWRUHAPOMQZL'}`; req.ctx['aws:sourceaccount'] = ACCT; }
      else { const acct = q.account || ACCT; req.arn = /^arn:/.test(who) ? who : `arn:aws:iam::${acct}:${who}`; req.account = acct; req.ctx['aws:principalarn'] = req.arn; req.ctx['aws:principalaccount'] = acct; if (acct === ACCT && iam[who]) policies.push({ src: `identity policy of ${who}`, doc: iam[who] }); }
      if (pol) policies.push({ src: 'bucket', doc: pol });
      let d = evalPolicies(policies, req);
      if (d.ok && bpa.RestrictPublicBuckets && req.anonymous && pol && arr(pol.Statement).some(stmtIsPublic)) d = { ok: false, why: 'RestrictPublicBuckets blocks anonymous access' };
      if (d.ok && who !== 'anonymous' && !/^cloudfront/.test(who) && (q.account || ACCT) !== ACCT && !(pol && evalPolicies([{ src: 'bucket', doc: pol }], req).ok)) d = { ok: false, why: 'cross-account access needs an Allow in the bucket policy too' };
      const exists = q.key == null || DEFAULT_OBJECTS.concat(arr(c.objects)).includes(q.key) || /Put/.test(req.action);
      let status = d.ok ? (exists || /List/.test(req.action) ? 200 : 404) : 403;
      R.results.push({ ...q0, who: q.presignedBy ? 'presigned by ' + who : who, action: req.action, ok: d.ok, status, why: d.ok && !exists ? 'allowed, but the key does not exist (404 because you may ListBucket; otherwise S3 returns 403)' : d.why, key: q.key });
    }
    R.cli = R.results.filter(r => r.action && !r.presignedBy && !r.origin && r.status !== 400).map(r => `$ ${r.who === 'anonymous' ? 'curl -s -o /dev/null -w "%{http_code}" https://' + bucket + '.s3.ap-southeast-1.amazonaws.com/' + r.key : r.who.startsWith('cloudfront') ? '(CloudFront OAC) GET /' + r.key : 'aws s3api ' + (r.action === 's3:PutObject' ? 'put-object' : r.action === 's3:DeleteObject' ? 'delete-object' : r.action === 's3:ListBucket' ? 'list-objects-v2' : 'get-object') + ' --bucket ' + bucket + (r.key ? ' --key ' + r.key : '') + ' --profile ' + r.who.split('/').pop()}\n${r.ok ? (r.status === 404 ? 'NoSuchKey (404)' : r.action === 's3:PutObject' ? '{ "ETag": "\\"9b2cf535f27731c974343645a3985328\\"", "ServerSideEncryption": "' + (enc === 'SSE-S3' ? 'AES256' : 'aws:kms') + '" }' : 'HTTP 200 OK') : 'An error occurred (AccessDenied) when calling the ' + (r.action.split(':')[1]) + ' operation: Access Denied'}`);
    R.ok = true; return R;
  }
  /* ---------------- CloudFront ---------------- */
  const MANAGED = {
    CachingOptimized: { defaultTTL: 86400, maxTTL: 31536000, minTTL: 1, queryStrings: 'none', headers: [], cookies: 'none' },
    CachingDisabled: { defaultTTL: 0, maxTTL: 0, minTTL: 0, queryStrings: 'none', headers: [], cookies: 'none' },
    UseOriginCacheControlHeaders: { defaultTTL: 0, maxTTL: 31536000, minTTL: 0, queryStrings: 'none', headers: ['Host'], cookies: 'none' }
  };
  const ORIGIN_HEADERS = { // what the origin returns for each path (Cache-Control)
    '/index.html': 'no-cache', '/app.js': 'max-age=300', '/assets/app.3f9c2e1.js': 'max-age=31536000, immutable', '/images/logo.png': 'max-age=86400',
    '/videos/intro.mp4': 'max-age=604800', '/private/salary.csv': 'private, no-store', '/downloads/report.pdf': null, '/api/invoices': 'no-store'
  };
  const sizeOf = p => /\.mp4$/.test(p) ? 20480 : /\.pdf$/.test(p) ? 800 : /\.js$/.test(p) ? 320 : /\.png|\.jpg/.test(p) ? 60 : /\.css$/.test(p) ? 40 : /\.html$/.test(p) ? 24 : 6;
  function cdn(text, opts) {
    opts = opts || {};
    const R = { mode: 'cdn', findings: [], results: [], log: [] };
    const F = (sev, msg, fix) => { if (!R.findings.some(f => f.msg === msg)) R.findings.push({ sev, msg, fix }); };
    const p = parseJSON(text); if (p.err) { R.error = p.err; return R; }
    const c = p.v; if (!isObj(c)) { R.error = 'distribution config must be a JSON object'; return R; }
    R.config = c;
    const origins = isObj(c.origins) ? c.origins : {}; if (!Object.keys(origins).length) { R.error = 'InvalidArgument: The parameter Origins is required'; return R; }
    const db = c.defaultBehavior; if (!isObj(db) || !db.origin) { R.error = 'InvalidArgument: DefaultCacheBehavior with a TargetOriginId is required'; return R; }
    const behaviors = arr(c.behaviors).concat([Object.assign({ path: '*', isDefault: true }, db)]);
    for (const b of behaviors) { if (!origins[b.origin]) { R.error = `NoSuchOrigin: One or more of your origins or origin groups do not exist (behavior ${b.path} → "${b.origin}")`; return R; } if (!b.path) { R.error = 'InvalidArgument: every cache behavior needs a "path" pattern'; return R; } }
    if (arr(c.aliases).length) {
      if (!c.certificate) { R.error = 'InvalidViewerCertificate: To add an alternate domain name (CNAME) to a CloudFront distribution, you must attach a trusted certificate that validates your authorization to use the domain name.'; return R; }
      if (!/^arn:aws:acm:us-east-1:\d{12}:certificate\//.test(c.certificate)) { R.error = `InvalidViewerCertificate: The specified SSL certificate doesn't exist, isn't in us-east-1 region, isn't valid, or doesn't include a valid certificate chain. (${c.certificate})`; return R; }
    }
    if (c.signedUrls && arr(c.signedUrls.paths).length && !c.signedUrls.keyGroup) { R.error = 'InvalidArgument: a behavior that restricts viewer access needs TrustedKeyGroups ("keyGroup")'; return R; }
    if (c.priceClass && !/^PriceClass_(100|200|All)$/.test(c.priceClass)) { R.error = `InvalidArgument: PriceClass must be PriceClass_100, PriceClass_200 or PriceClass_All (got ${c.priceClass})`; return R; }
    const dist = c.id || 'E2QWRUHAPOMQZL'; R.domain = `d${(dist.toLowerCase() + '1a2b3c4d5e6f').slice(1, 14)}.cloudfront.net`;
    for (const [name, o] of Object.entries(origins)) {
      const s3o = /\.s3[.-]/.test(o.domain || '') || o.type === 's3';
      if (s3o && !o.oac && !o.oai) F('HIGH', `origin "${name}" is an S3 bucket without Origin Access Control: the bucket must be public for CloudFront to read it`, 'enable OAC ("oac": true) and allow only this distribution in the bucket policy');
      if (o.oai && !o.oac) F('LOW', `origin "${name}" uses legacy OAI`, 'migrate to OAC (supports SSE-KMS and all Regions)');
      if (!s3o && o.protocol && o.protocol !== 'https-only') F('MEDIUM', `origin "${name}" is reached over ${o.protocol} (CloudFront → origin traffic can be plain HTTP)`, '"protocol": "https-only"');
    }
    for (const b of behaviors) {
      const vp = b.viewerProtocol || 'allow-all';
      if (vp === 'allow-all') F('MEDIUM', `behavior ${b.path} allows plain HTTP (viewerProtocol allow-all)`, '"viewerProtocol": "redirect-to-https"');
    }
    if (!c.responseHeaders || !c.responseHeaders.hsts) F('LOW', 'no security response headers policy (HSTS, nosniff, frame-options)', 'attach the managed SecurityHeadersPolicy or set "responseHeaders": {"hsts": true}');
    if (!c.waf) F('LOW', 'no AWS WAF web ACL attached', 'attach a WAF web ACL with AWS managed rules and a rate-based rule');
    if (c.certificate && c.minTLS && /TLSv1(_2016)?$|TLSv1.1/.test(c.minTLS)) F('MEDIUM', `minimum viewer TLS ${c.minTLS} allows old TLS`, '"minTLS": "TLSv1.2_2021"');
    if (!c.logging) F('LOW', 'standard logging is off', 'enable standard logs (or real-time logs) to S3/CloudWatch');
    // replay
    R.kbOut = 0; R.kbOrigin = 0;
    const cache = new Map(); let originHits = 0, edgeHits = 0; const signedPaths = arr((c.signedUrls || {}).paths);
    const reqs = opts.requests || [
      { t: 0, path: '/index.html' }, { t: 5, path: '/index.html' }, { t: 10, path: '/assets/app.3f9c2e1.js' }, { t: 20, path: '/assets/app.3f9c2e1.js' },
      { t: 30, path: '/images/logo.png', query: 'v=1' }, { t: 40, path: '/images/logo.png', query: 'v=2' }, { t: 50, path: '/api/invoices' }, { t: 60, path: '/index.html', scheme: 'http' }
    ];
    const ttlOf = (pol, cc) => {
      const s = cc || ''; const ma = s.match(/(?:s-maxage|max-age)=(\d+)/);
      if (/no-store|private|no-cache/.test(s) && !ma) return Math.max(0, pol.minTTL || 0);
      let ttl = ma ? +ma[1] : pol.defaultTTL; ttl = Math.max(pol.minTTL || 0, Math.min(pol.maxTTL == null ? 31536000 : pol.maxTTL, ttl)); return ttl;
    };
    for (const q of reqs) {
      if (q.invalidate) { const pats = arr(q.invalidate); let n = 0; for (const k of [...cache.keys()]) if (pats.some(pt => glob(pt, k.split('?')[0].split('|')[0]))) { cache.delete(k); n++; } R.results.push({ t: q.t, invalidation: pats, removed: n, line: `t=${q.t}s  INVALIDATION ${pats.join(' ')} → ${n} cached object(s) removed` }); continue; }
      let path = q.path || '/';
      if (path === '/' && c.defaultRootObject) path = '/' + String(c.defaultRootObject).replace(/^\//, ''); const scheme = q.scheme || 'https'; const host = q.host || (arr(c.aliases)[0] || R.domain);
      const b = behaviors.find(x => !x.isDefault && glob(x.path.startsWith('/') ? x.path : '/' + x.path, path)) || behaviors[behaviors.length - 1];
      const o = origins[b.origin]; const pol = typeof b.cachePolicy === 'string' ? (MANAGED[b.cachePolicy] || MANAGED.CachingOptimized) : Object.assign({}, MANAGED.CachingOptimized, b.cachePolicy || {});
      const res = { t: q.t || 0, path: q.path || '/', key: path, query: q.query || '', scheme, behavior: b.path, origin: b.origin };
      const out = (status, xc, why) => { Object.assign(res, { status, xcache: xc, why }); R.results.push(res); };
      if (q.host && q.host !== R.domain && !arr(c.aliases).includes(q.host)) { out(403, 'Error from cloudfront', `403 ERROR: The request could not be satisfied (${q.host} is not an alternate domain name of this distribution)`); continue; }
      if (c.geo && c.geo.countries && q.country) { const inList = arr(c.geo.countries).includes(q.country); if ((c.geo.type === 'allow' || c.geo.type === 'whitelist') ? !inList : inList) { out(403, 'Error from cloudfront', `geo restriction blocks ${q.country}`); continue; } }
      if (q.burst && c.waf && c.waf.rateLimit && q.burst > c.waf.rateLimit) { out(403, 'Error from cloudfront', `blocked by AWS WAF rate-based rule (${q.burst} requests / 5 min > ${c.waf.rateLimit})`); continue; }
      if (q.attack) { if (c.waf && c.waf.managedRules !== false) { out(403, 'Error from cloudfront', `blocked by AWS WAF (${q.attack})`); continue; } }
      const vp = b.viewerProtocol || 'allow-all';
      if (scheme === 'http' && vp === 'redirect-to-https') { out(301, 'Redirect from cloudfront', 'Location: https://' + host + path); continue; }
      if (scheme === 'http' && vp === 'https-only') { out(403, 'Error from cloudfront', 'viewer protocol policy is https-only'); continue; }
      if (signedPaths.some(sp => glob(sp, path))) { if (!q.signed) { out(403, 'Error from cloudfront', 'MissingKey: this path requires a signed URL or signed cookies'); continue; } if (q.expires != null && q.expires <= (q.t || 0)) { out(403, 'Error from cloudfront', 'AccessDenied: the signed URL has expired'); continue; } }
      const qsKey = pol.queryStrings === 'all' ? q.query || '' : Array.isArray(pol.queryStrings) ? (q.query || '').split('&').filter(kv => pol.queryStrings.includes(kv.split('=')[0])).join('&') : '';
      const hKey = arr(pol.headers).map(h => h.toLowerCase() === 'host' ? host : (q.headers || {})[h] || '').join(',');
      const cKey = pol.cookies === 'all' ? (q.cookie || '') : '';
      const key = `${path}?${qsKey}|${hKey}|${cKey}`;
      const hit = cache.get(key);
      const size = sizeOf(path), zip = b.compress === true && /\.(js|css|html|json|svg|txt)$/.test(path);
      res.kb = zip ? Math.round(size / 4) : size; if (zip) res.encoding = 'br';
      if (c.responseHeaders && c.responseHeaders.hsts) res.hsts = true;
      if (hit && hit.expires > (q.t || 0)) { edgeHits++; res.age = (q.t || 0) - hit.at; res.ttl = hit.ttl; R.kbOut += res.kb; out(hit.status, hit.status === 200 ? 'Hit from cloudfront' : 'Error from cloudfront', `cached at t=${hit.at}s, TTL ${hit.ttl}s${hit.page ? ' (error page ' + hit.page + ')' : ''}`); continue; }
      // origin fetch
      originHits++;
      const s3o = /\.s3[.-]/.test(o.domain || '') || o.type === 's3';
      let status = 200, cc = Object.prototype.hasOwnProperty.call(ORIGIN_HEADERS, path) ? ORIGIN_HEADERS[path] : 'max-age=3600'; let why = '';
      if (s3o && !o.oac && !o.oai && !opts.bucketPublic) { status = 403; why = 'S3 returned AccessDenied: the bucket is private and CloudFront has no OAC'; cc = null; }
      else if (s3o && /^\/api\//.test(path)) { status = 403; why = 'S3 has no object at ' + path + ' (an API path was routed to the S3 origin)'; }
      else if (s3o && !(path in ORIGIN_HEADERS) && !/\.(css|js|png|jpg|svg|html|mp4|pdf|json|txt)$/.test(path)) { status = 403; why = 'S3 returned 403 for a missing key (no ListBucket permission)'; }
      if (q.attack && !c.waf) { why = `request reached the origin unfiltered (${q.attack})`; }
      let page = null;
      if (status !== 200) { const er = arr(c.errorResponses).find(e => +e.code === status); if (er) { page = er.page; status = +(er.responseCode || status); why = `origin returned ${er.code}; custom error response served ${er.page} with ${status}`; } }
      const ttl = status === 200 && !page ? ttlOf(pol, cc) : 10;
      res.ttl = ttl; R.kbOrigin += res.kb; R.kbOut += res.kb;
      if (ttl > 0) cache.set(key, { at: q.t || 0, ttl, expires: (q.t || 0) + ttl, status, page });
      if (page) { out(status, 'Miss from cloudfront', why); continue; }
      out(status, status === 200 ? 'Miss from cloudfront' : 'Error from cloudfront', why || `fetched from origin "${b.origin}" (Cache-Control: ${cc || 'none'}) → ${ttl > 0 ? 'cached ' + ttl + 's' : 'not cached'}`);
    }
    R.stats = { requests: R.results.filter(r => !r.invalidation).length, hits: edgeHits, origin: originHits };
    R.stats.kbOut = R.kbOut; R.stats.kbOrigin = R.kbOrigin;
    R.stats.hitRatio = R.stats.requests ? Math.round(edgeHits / R.stats.requests * 100) : 0;
    R.ok = true; return R;
  }
  return { s3, cdn, condOk, parseJSON };
})();

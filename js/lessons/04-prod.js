window.PERF_SCENE = { type: 'graph', nodes: [
  { id: 'users', x: 80, y: 250, icon: 'users', label: 'Viewers', sub: 'PH · SG · AU · JP' },
  { id: 'edge', x: 300, y: 250, icon: 'cloud', label: 'Edges', sub: 'PriceClass_200' },
  { id: 'shield', x: 530, y: 110, icon: 'server', label: 'Origin Shield', sub: 'one extra cache layer' },
  { id: 'logs', x: 530, y: 390, icon: 'log', label: 'Logs + metrics', sub: 'hit ratio · bytes' },
  { id: 's3', x: 770, y: 250, icon: 'bucket', label: 'S3', sub: 'Intelligent-Tiering' },
  { id: 'bill', x: 770, y: 390, icon: 'list', label: 'Bill', sub: 'GB out · requests' }
], edges: [{ a: 'users', b: 'edge' }, { a: 'edge', b: 'shield' }, { a: 'shield', b: 's3' }, { a: 'edge', b: 'logs' }, { a: 'logs', b: 'bill' }, { a: 's3', b: 'bill' }] };
window.CAP_SCENE = { type: 'graph', nodes: [
  { id: 'user', x: 70, y: 250, icon: 'users', label: 'Users', sub: 'files.example.com' },
  { id: 'r53', x: 230, y: 90, icon: 'globe', label: 'Route 53 + ACM', sub: 'alias · us-east-1 cert' },
  { id: 'waf', x: 230, y: 410, icon: 'firewall', label: 'WAF + geo', sub: 'managed · rate' },
  { id: 'cf', x: 420, y: 250, icon: 'cloud', label: 'CloudFront', sub: 'behaviors · signed URLs' },
  { id: 'api', x: 620, y: 90, icon: 'lambda', label: 'API', sub: '/api/* · no cache' },
  { id: 's3', x: 620, y: 410, icon: 'bucket', label: 'S3 (private)', sub: 'OAC · KMS · versions' },
  { id: 'db', x: 820, y: 90, icon: 'disk', label: 'DynamoDB', sub: 'file metadata' },
  { id: 'thumb', x: 820, y: 410, icon: 'lambda', label: 'Processor', sub: 'S3 events' }
], edges: [{ a: 'user', b: 'r53' }, { a: 'user', b: 'waf' }, { a: 'r53', b: 'cf' }, { a: 'waf', b: 'cf' }, { a: 'cf', b: 'api' }, { a: 'cf', b: 's3' }, { a: 'api', b: 'db' }, { a: 'api', b: 's3' }, { a: 's3', b: 'thumb' }] };

/* ============ 15 PERFORMANCE & COST ============ */
LESSONS.push({
  id: 'perf-cost', num: 15, cat: 'prod', layer: 6, mins: 15, lab: 'cdn',
  title: 'Performance & Cost', short: 'Hit ratio, compression, price classes, observability',
  overview: `<p>The same architecture can cost $20 or $2,000 a month. The levers: a high <b>cache hit ratio</b> (fewer origin requests), <b>compression</b> (fewer bytes), the right <b>price class</b> (only the edge locations your users need), <b>Origin Shield</b> for origins hit from many Regions, cheap <b>storage classes</b> for cold data, and <b>logs and metrics</b> so you can see what's happening.</p>`,
  hook: `<b>"Every miss and every byte is on the bill."</b>`,
  why: `Cost optimisation is a pillar of the AWS Well-Architected Framework and a daily concern for Solutions Architects. Being able to explain where CDN money goes makes you stand out in interviews.`,
  scene: PERF_SCENE,
  steps: [
    { t: 'What you pay for', sub: 'Transfer out, requests, extras',
      body: `<p>CloudFront bills <b>data transfer out</b> to viewers per GB (cheaper at volume and varying by Region), <b>HTTPS requests</b> per 10,000, plus extras like invalidations beyond 1,000 paths, Functions, real-time logs and WAF. The always-free tier includes 1 TB out and 10 million requests a month. A flat-rate plan also exists that bundles CloudFront, WAF and more for a fixed monthly price.</p>`,
      analogy: `You pay the courier <b>per kilogram and per parcel</b>.`,
      hook: `<b>GB out + requests (+ extras).</b>`,
      words: ['data transfer out', 'request pricing', 'free tier', 'flat-rate plan', 'invalidation cost'],
      flow: { from: 'edge', to: 'users', label: 'GB OUT', detail: ['billed per GB'], color: 'amber' }, focus: ['edge', 'users', 'bill'],
      cmds: [{ c: 'aws ce get-cost-and-usage --time-period Start=2026-11-01,End=2026-12-01 --granularity MONTHLY --metrics UnblendedCost \\\n  --filter \'{"Dimensions":{"Key":"SERVICE","Values":["Amazon CloudFront"]}}\' --query "ResultsByTime[0].Total.UnblendedCost.Amount"', o: '"14.72"', k: 'cli' }] },
    { t: 'Compression', sub: 'Brotli and gzip at the edge',
      body: `<p>With compression on (and the cache policy accepting gzip/br), CloudFront compresses text files (HTML, CSS, JS, JSON, SVG) between 1 KB and 10 MB, typically 70–80% smaller. Images and videos are already compressed: optimise them before upload (WebP/AVIF, right dimensions).</p>`,
      analogy: `<b>Vacuum-packing</b> clothes before shipping.`,
      hook: `<b>Text → br/gzip. Media → optimise first.</b>`,
      words: ['Brotli', 'gzip', 'Accept-Encoding', 'compressible types', 'WebP', 'AVIF'],
      flow: { from: 'edge', to: 'users', label: 'BR', detail: ['320 → 80 KB'], color: 'green' }, focus: ['edge', 'users'],
      cmds: [{ c: 'for e in identity br; do curl -s -H "Accept-Encoding: $e" -o /dev/null -w "$e %{size_download}\\n" https://files.example.com/assets/app.3f9c2e1.js; done', o: 'identity 327680\nbr 81920', k: 'http' }] },
    { t: 'Price classes', sub: 'Only the edges you need',
      body: `<p><b>PriceClass_100</b> uses edges in North America, Europe and Israel; <b>PriceClass_200</b> adds most of Asia, the Middle East and Africa; <b>PriceClass_All</b> uses every edge including the most expensive (South America, Australia/NZ edges are in All). Viewers outside the class are still served, just from a farther edge. For users in the Philippines and Singapore, 200 is the sweet spot; All gives Sydney users the closest edge.</p>`,
      analogy: `Choosing which <b>branch stores</b> to keep open based on where your customers live.`,
      hook: `<b>Asia users → at least PriceClass_200.</b>`,
      words: ['PriceClass_100', 'PriceClass_200', 'PriceClass_All', 'edge selection', 'latency vs cost'],
      flow: { from: 'users', to: 'edge', label: 'NEAREST', detail: ['within price class'], color: 'purple' }, focus: ['users', 'edge'],
      cmds: [{ c: 'aws cloudfront get-distribution-config --id E2QWRUHAPOMQZL --query DistributionConfig.PriceClass', o: '"PriceClass_200"', k: 'cli' }] },
    { t: 'Origin Shield', sub: 'One more cache in front of the origin',
      body: `<p><b>Origin Shield</b> adds a single regional cache (choose the one nearest your origin, e.g. Singapore) that all edges go through. Many edges missing at once become one origin fetch, raising the effective hit ratio and protecting busy or expensive origins (live video, image processing). It costs a small fee per request.</p>`,
      analogy: `A <b>regional warehouse</b> between the branch stores and the factory.`,
      hook: `<b>Many edges → one origin fetch.</b>`,
      words: ['Origin Shield', 'request collapsing', 'origin load', 'regional cache'],
      flow: { from: 'shield', to: 's3', label: '1 FETCH', detail: ['for all edges'], color: 'teal' }, focus: ['edge', 'shield', 's3'],
      cmds: [{ c: 'aws cloudfront get-distribution-config --id E2QWRUHAPOMQZL --query "DistributionConfig.Origins.Items[0].OriginShield"', o: '{\n    "Enabled": true,\n    "OriginShieldRegion": "ap-southeast-1"\n}', k: 'cli' }] },
    { t: 'Observe it', sub: 'Metrics, logs, reports',
      body: `<p>CloudFront publishes <b>CloudWatch metrics</b> (requests, bytes, 4xx/5xx rates; enable additional metrics for cache hit rate and origin latency) in us-east-1. <b>Standard logs</b> go to S3 or CloudWatch Logs; query them with Athena. Set alarms on 5xx rate and a sudden drop in hit ratio, which usually means someone changed a cache policy or the origin's Cache-Control.</p>`,
      analogy: `A <b>dashboard in the delivery van</b>: you notice the problem before customers do.`,
      hook: `<b>Alarm on 5xx + hit-ratio drops.</b>`,
      words: ['CloudWatch metrics', 'additional metrics', 'standard logs', 'real-time logs', 'Athena', 'alarms'],
      flow: { from: 'edge', to: 'logs', label: 'LOG', detail: ['S3 / CloudWatch'], color: 'red' }, focus: ['edge', 'logs', 'bill'],
      cmds: [{ c: 'SELECT x_edge_result_type, count(*) AS n\nFROM cloudfront_logs WHERE date = DATE \'2026-11-29\'\nGROUP BY 1 ORDER BY n DESC;', o: 'x_edge_result_type  n\nHit                 912044\nMiss                 41210\nRefreshHit           18877\nError                 1204', k: 'code', f: 'athena.sql' }] }
  ],
  summary: { title: 'Fast and cheap, measurably', sub: 'hits · bytes · edges · shield · logs', text: `<p>Raise the hit ratio with good cache policies, shrink bytes with compression and optimised media, choose a price class that covers your users, add Origin Shield for heavy origins, and watch metrics and logs so regressions are caught early.</p>` },
  quiz: [
    { q: 'Most users are in the Philippines. Which price class avoids paying for every edge while keeping Asian edges?', a: ['PriceClass_100', 'PriceClass_200', 'PriceClass_All', 'No price class'], c: 1, why: '200 includes most of Asia; 100 is North America, Europe and Israel only.', w: ['No Asian edges.', null, 'Includes the most expensive edges too.', 'One must be chosen (default All).'] },
    { q: 'Which files benefit from CloudFront compression?', a: ['JPEG and MP4', 'HTML, CSS, JS, JSON, SVG', 'Everything equally', 'Only files over 10 MB'], c: 1, why: 'Text compresses well; media is already compressed.', w: ['Already compressed.', null, 'No.', 'The limit is 10 MB max.'] },
    { q: 'What problem does Origin Shield solve?', a: ['TLS certificates', 'Many edges each missing and fetching from the origin separately', 'Geo blocking', 'Bucket encryption'], c: 1, why: 'It collapses requests from all edges into one regional cache.', w: ['ACM does that.', null, 'Geo restriction does that.', 'S3/KMS do that.'] },
    { q: 'The hit ratio suddenly drops from 92% to 30% after a deploy. First suspect?', a: ['AWS outage', 'A cache policy or Cache-Control change (e.g. no-store or all query strings in the key)', 'Too many users', 'Route 53'], c: 1, why: 'Configuration changes to caching are by far the most common cause.', w: ['Possible but rare.', null, 'More users usually raise the ratio.', 'DNS doesn\'t affect caching.'] }
  ],
  challenge: {
    requests: [
      { t: 0, path: '/index.html' }, { t: 1, path: '/assets/app.3f9c2e1.js' }, { t: 2, path: '/assets/style.8a1d0b7.css' }, { t: 3, path: '/images/logo.png' },
      { t: 10, path: '/assets/app.3f9c2e1.js' }, { t: 11, path: '/assets/style.8a1d0b7.css' }, { t: 12, path: '/images/logo.png' },
      { t: 20, path: '/assets/app.3f9c2e1.js' }, { t: 21, path: '/assets/style.8a1d0b7.css' }, { t: 22, path: '/images/logo.png' }
    ],
    task: 'Users in PH, SG, AU and JP complain the site is slow and the bill is high. Cache with CachingOptimized, turn on compression, choose PriceClass_200, and enable logging. Reach ≥ 60% hit ratio and send viewers no more than 1,500 KB in total; zero findings of any severity (so also add HSTS headers and WAF).',
    starter: `{
  "priceClass": "PriceClass_All",
  "origins": {
    "site": { "domain": "raul-site.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultRootObject": "index.html",
  "defaultBehavior": {
    "origin": "site",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingDisabled",
    "compress": false
  }
}
`,
    hint: `{
  "priceClass": "PriceClass_200",
  "logging": { "bucket": "raul-cf-logs.s3.amazonaws.com", "prefix": "site/" },
  "responseHeaders": { "hsts": true },
  "waf": { "managedRules": true, "rateLimit": 2000 },
  "origins": {
    "site": { "domain": "raul-site.s3.ap-southeast-1.amazonaws.com", "oac": true, "originShield": "ap-southeast-1" }
  },
  "defaultRootObject": "index.html",
  "defaultBehavior": {
    "origin": "site",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`,
    check: r => { if (CF.why(r)) return CF.why(r); if (CF.reqs(r).some(x => x.status !== 200)) return 'every request should return 200'; if (r.stats.hitRatio < 60) return `hit ratio is ${r.stats.hitRatio}%: cache the static files`;
      if (r.stats.kbOut > 1500) return `viewers downloaded ${r.stats.kbOut} KB: turn on compression`; const pc = r.config.priceClass; if (pc !== 'PriceClass_200') return 'use PriceClass_200 (Asia edges without paying for every edge)';
      if (r.findings.length) return `${r.findings.length} finding(s) left: ${r.findings[0].msg}`; return true; } },
  next: `Everything is in place. Final lesson: the <b>capstone</b>: a secure, fast file-sharing platform in one distribution.`,
  cheat: [['"compress": true + CachingOptimized', 'fewer bytes, more hits'], ['PriceClass_100 / 200 / All', 'edge coverage vs cost'], ['OriginShield: ap-southeast-1', 'protect the origin'], ['CloudFront metrics live in us-east-1', 'CloudWatch'], ['standard logs → S3 → Athena', 'analysis'], ['aws ce get-cost-and-usage', 'what it cost']]
});

/* ============ 16 CAPSTONE ============ */
LESSONS.push({
  id: 'capstone', num: 16, cat: 'prod', layer: 6, mins: 25, lab: 'cdn',
  title: 'Capstone: Secure File-Sharing Platform', short: 'One distribution that passes every check',
  overview: `<p>Bring it all together for <b>files.example.com</b>: a private S3 origin with <b>OAC</b> serving a single-page app (default root object, SPA error page, hashed assets cached for a year), an <b>API origin</b> on <code>/api/*</code> with caching disabled and HTTPS only, <b>signed URLs</b> for <code>/files/*</code>, a <b>us-east-1 ACM certificate</b> with TLSv1.2_2021 and <b>HSTS</b>, <b>WAF</b> with managed and rate rules, geo restriction to your markets, <b>logging</b>, and HTTP redirected to HTTPS. Zero findings.</p>`,
  hook: `<b>"Private origin · smart cache · signed files · encrypted · filtered · logged."</b>`,
  why: `Portfolio proof: this distribution plus the bucket policies from lessons 5, 8 and 12 is a complete, defensible design you can draw on a whiteboard, put in Terraform, and walk an interviewer through for Cloud Engineer, Cloud Security or Solutions Architect roles.`,
  scene: CAP_SCENE,
  steps: [
    { t: 'The storage layer', sub: 'Lessons 3–8 and 12',
      body: `<p>One private bucket: Block Public Access on, SSE-KMS with a Bucket Key, versioning with noncurrent expiry, lifecycle for cold data, deny plain HTTP, and a bucket policy whose only Allow is the OAC statement pinned to this distribution (plus narrowly scoped app roles). Users upload through presigned URLs into <code>users/{id}/</code>; events trigger processing.</p>`,
      analogy: `The <b>vault</b>: locked, logged, and only the courier with today's badge gets in.`,
      hook: `<b>Private · KMS · versioned · OAC-only.</b>`,
      words: ['Block Public Access', 'SSE-KMS', 'versioning', 'OAC', 'presigned upload', 'lifecycle'],
      flow: { from: 'cf', to: 's3', label: 'OAC', detail: ['SigV4 · SourceArn'], color: 'purple' }, focus: ['cf', 's3', 'thumb'],
      cmds: [{ c: 'aws s3api get-bucket-policy-status --bucket raul-files --query PolicyStatus.IsPublic', o: 'false', k: 'cli' }] },
    { t: 'The routing layer', sub: 'Lessons 10, 11 and 7',
      body: `<p>Default behavior → S3 with CachingOptimized and compression; <code>index.html</code> no-cache, hashed assets immutable; default root object and a 403/404 → <code>/index.html</code> (200) error response for the SPA. <code>/api/*</code> → API origin, https-only, CachingDisabled, all methods.</p>`,
      analogy: `A <b>switchboard</b>: each path to the right desk with the right rules.`,
      hook: `<b>Static cached · API never cached.</b>`,
      words: ['default behavior', '/api/*', 'CachingDisabled', 'defaultRootObject', 'errorResponses'],
      flow: { from: 'cf', to: 'api', label: '/api/*', detail: ['no cache'], color: 'teal' }, focus: ['cf', 'api', 's3'],
      cmds: [{ c: 'curl -sI https://files.example.com/assets/app.3f9c2e1.js | grep -i "x-cache\\|cache-control\\|content-encoding"', o: 'cache-control: max-age=31536000, immutable\ncontent-encoding: br\nx-cache: Hit from cloudfront', k: 'http' }] },
    { t: 'The access layer', sub: 'Lessons 13 and 14',
      body: `<p>Custom domain with an ACM certificate in us-east-1, TLSv1.2_2021, redirect-to-https, HSTS via a response headers policy. <code>/files/*</code> requires signed URLs from the <code>raul-signers</code> key group, issued by the API after checking the user. WAF with managed rules and a rate-based rule; geo allow list for PH, SG and AU.</p>`,
      analogy: `<b>Passport control, ticket check and a bouncer</b> before anyone reaches the shelves.`,
      hook: `<b>TLS · signatures · WAF · geo.</b>`,
      words: ['ACM us-east-1', 'TLSv1.2_2021', 'HSTS', 'key group', 'WAF', 'geo restriction'],
      flow: { from: 'waf', to: 'cf', label: 'FILTERED', detail: ['SQLi · floods blocked'], color: 'red' }, focus: ['user', 'waf', 'r53', 'cf'],
      cmds: [{ c: 'curl -s -o /dev/null -w "%{http_code}\\n" https://files.example.com/files/report.pdf', o: '403', k: 'http' }] },
    { t: 'The operations layer', sub: 'Lesson 15',
      body: `<p>PriceClass_200 for Asian users, standard logs to a log bucket (queried with Athena), CloudWatch alarms on 5xx rate and hit-ratio drops, Cost Explorer budgets. Everything defined as code (CloudFormation, CDK or Terraform) so it can be reviewed, versioned and rebuilt.</p>`,
      analogy: `The <b>control room</b>: dashboards, alarms, and the blueprint for rebuilding.`,
      hook: `<b>Logs · alarms · budgets · IaC.</b>`,
      words: ['standard logs', 'CloudWatch alarms', 'AWS Budgets', 'infrastructure as code', 'Terraform'],
      flow: { from: 'cf', to: 'r53', label: 'DNS', detail: ['alias A/AAAA'], color: 'amber' }, focus: ['cf', 'r53'],
      cmds: [{ c: 'terraform plan -out tfplan | tail -1', o: 'Plan: 14 to add, 0 to change, 0 to destroy.', k: 'tool' }] },
    { t: 'Ship it', sub: 'Your turn',
      body: `<p>Open the <b>Cloud Lab</b>. The starter is the "it works" version. Make it production-ready: every request in the test suite must behave as expected and the findings panel must be empty. Use the hint if you get stuck: it's the full reference solution.</p>`,
      analogy: `The <b>final inspection</b> before opening day.`,
      hook: `<b>All requests as expected, zero findings.</b>`,
      words: ['production readiness', 'security review', 'portfolio'],
      flow: { from: 'user', to: 'cf', label: 'LIVE', detail: ['HTTPS 200 ✓'], color: 'green' }, focus: ['user', 'cf', 'api', 's3'],
      cmds: [{ c: 'aws cloudfront wait distribution-deployed --id E2QWRUHAPOMQZL && echo deployed', o: 'deployed', k: 'cli' }] }
  ],
  summary: { title: 'You built a production file platform', sub: 'storage · routing · access · operations', text: `<p>A private, encrypted, versioned bucket reachable only through OAC; behaviors that cache static files aggressively and never cache the API; a single-page app that survives refreshes; signed URLs for private files; HTTPS with a us-east-1 certificate, modern TLS and HSTS; WAF and geo rules at the edge; logs, alarms and a sensible price class. That's a design you can defend.</p>` },
  quiz: [
    { q: 'A user refreshes https://files.example.com/settings and gets a CloudFront 403. Which setting fixes it?', a: ['Signed URLs', 'Custom error response 403 → /index.html (200)', 'WAF rate rule', 'PriceClass_All'], c: 1, why: 'The route exists only in the SPA; serve index.html.', w: ['Unrelated.', null, 'Unrelated.', 'Unrelated.'] },
    { q: 'Why is /files/* protected with signed URLs instead of making the bucket public with hard-to-guess names?', a: ['Signed URLs are faster', 'Obscure names leak and never expire; signatures are time-limited and per-user', 'Buckets can\'t be public', 'CloudFront requires it'], c: 1, why: 'Security through obscurity fails; signed URLs give revocable, expiring access.', w: ['Speed is the same.', null, 'They can, but shouldn\'t.', 'Optional.'] },
    { q: 'Which single setting prevents viewers bypassing WAF and signed URLs via the S3 URL?', a: ['HSTS', 'OAC with a bucket policy pinned to the distribution (bucket private)', 'Compression', 'Geo restriction'], c: 1, why: 'If the origin only accepts CloudFront, edge controls can\'t be bypassed.', w: ['Only affects browsers\' protocol.', null, 'Unrelated.', 'Edge-only.'] },
    { q: 'In the capstone, why does /api/* use https-only instead of redirect-to-https?', a: ['Redirects are slower for caching', 'API clients should fail loudly on HTTP rather than follow a redirect that may drop the request body', 'CloudFront can\'t redirect APIs', 'For geo blocking'], c: 1, why: 'A 301 on a POST can lose the body or leak data over HTTP first.', w: ['Not the reason.', null, 'It can.', 'Unrelated.'] }
  ],
  challenge: {
    requests: [
      { t: 0, path: '/', host: 'files.example.com', country: 'PH' },
      { t: 2, path: '/settings', host: 'files.example.com', country: 'PH' },
      { t: 4, path: '/assets/app.3f9c2e1.js', country: 'SG' },
      { t: 6, path: '/assets/app.3f9c2e1.js', country: 'AU' },
      { t: 8, path: '/api/invoices', country: 'PH' },
      { t: 8.5, path: '/api/invoices', country: 'PH' },
      { t: 10, path: '/files/report.pdf', country: 'PH' },
      { t: 12, path: '/files/report.pdf', signed: true, expires: 600, country: 'PH' },
      { t: 14, path: '/', scheme: 'http', host: 'files.example.com', country: 'PH' },
      { t: 16, path: '/api/invoices', query: "id=1' OR 1=1--", attack: 'SQLi', country: 'PH' },
      { t: 18, path: '/', country: 'US' }
    ],
    task: 'Make the platform production-ready. Expected: 200, 200 (SPA route), Miss then Hit for the hashed asset, two uncached 200s from the "api" origin, 403 then 200 for /files/report.pdf (signed URLs), 301 for HTTP, 403 for SQLi, 403 outside PH/SG/AU. Also: us-east-1 cert, TLSv1.2_2021, HSTS, logging, PriceClass_200, and zero findings.',
    starter: `{
  "aliases": ["files.example.com"],
  "certificate": "arn:aws:acm:us-east-1:123456789012:certificate/1f2e3d4c-5b6a-7980-a1b2-c3d4e5f60718",
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com" },
    "api": { "domain": "api.example.com", "protocol": "http-only" }
  },
  "behaviors": [
    { "path": "/api/*", "origin": "api", "viewerProtocol": "allow-all", "cachePolicy": "CachingOptimized" }
  ],
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "allow-all",
    "cachePolicy": "CachingOptimized"
  }
}
`,
    hint: `{
  "aliases": ["files.example.com"],
  "certificate": "arn:aws:acm:us-east-1:123456789012:certificate/1f2e3d4c-5b6a-7980-a1b2-c3d4e5f60718",
  "minTLS": "TLSv1.2_2021",
  "priceClass": "PriceClass_200",
  "logging": { "bucket": "raul-cf-logs.s3.amazonaws.com", "prefix": "files/" },
  "responseHeaders": { "hsts": true, "contentTypeOptions": true, "frameOptions": "DENY" },
  "waf": { "managedRules": true, "rateLimit": 2000 },
  "geo": { "type": "allow", "countries": ["PH", "SG", "AU"] },
  "signedUrls": { "paths": ["/files/*"], "keyGroup": "raul-signers" },
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true },
    "api": { "domain": "api.example.com", "protocol": "https-only" }
  },
  "defaultRootObject": "index.html",
  "errorResponses": [
    { "code": 403, "page": "/index.html", "responseCode": 200 },
    { "code": 404, "page": "/index.html", "responseCode": 200 }
  ],
  "behaviors": [
    {
      "path": "/api/*",
      "origin": "api",
      "viewerProtocol": "https-only",
      "cachePolicy": "CachingDisabled",
      "originRequestPolicy": "AllViewerExceptHostHeader"
    }
  ],
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`,
    check: r => { const e = CF.expect(r, [200, 200, [200, 'Miss'], [200, 'Hit'], [200, 'Miss'], [200, 'Miss'], 403, 200, 301, 403, 403]); if (e !== true) return e;
      const rs = CF.reqs(r); if (rs[4].origin !== 'api' || rs[5].origin !== 'api') return '/api/* must go to the "api" origin';
      if (!rs[0].hsts) return 'add HSTS ("responseHeaders": {"hsts": true})';
      const cfg = r.config; if (cfg.minTLS !== 'TLSv1.2_2021') return 'set "minTLS": "TLSv1.2_2021"'; if (cfg.priceClass !== 'PriceClass_200') return 'use PriceClass_200';
      if (r.findings.length) return `${r.findings.length} finding(s) left: ${r.findings[0].msg}`; return true; } },
  next: `🎉 You finished <b>AWS, S3 & CloudFront Explorer</b>. Rebuild the capstone for real in a free-tier account with Terraform or CDK, put the code and an architecture diagram on GitHub, and you have a portfolio project covering IAM, S3 security, CloudFront, WAF and cost optimisation.`,
  cheat: [['OAC + SourceArn-pinned bucket policy', 'private origin'], ['/api/* → https-only · CachingDisabled', 'API'], ['defaultRootObject + 403→/index.html', 'SPA'], ['signedUrls /files/* · keyGroup', 'private files'], ['ACM us-east-1 · TLSv1.2_2021 · HSTS', 'transport'], ['WAF managed + rate · geo allow', 'edge filtering'], ['PriceClass_200 · logs · alarms', 'operations']]
});

window.CDN_SCENE = { type: 'graph', nodes: [
  { id: 'ph', x: 80, y: 110, icon: 'users', label: 'Viewers (Manila)', sub: '~25 ms to SIN' },
  { id: 'au', x: 80, y: 390, icon: 'users', label: 'Viewers (Sydney)', sub: '~10 ms to SYD' },
  { id: 'pop1', x: 320, y: 110, icon: 'cloud', label: 'Edge SIN', sub: 'cache' },
  { id: 'pop2', x: 320, y: 390, icon: 'cloud', label: 'Edge SYD', sub: 'cache' },
  { id: 'rec', x: 560, y: 250, icon: 'server', label: 'Regional edge cache', sub: 'bigger, fewer' },
  { id: 'origin', x: 790, y: 250, icon: 'bucket', label: 'Origin', sub: 'S3 ap-southeast-1' }
], edges: [{ a: 'ph', b: 'pop1' }, { a: 'au', b: 'pop2' }, { a: 'pop1', b: 'rec' }, { a: 'pop2', b: 'rec' }, { a: 'rec', b: 'origin' }] };
window.DIST_SCENE = { type: 'graph', nodes: [
  { id: 'viewer', x: 80, y: 250, icon: 'users', label: 'Viewer', sub: 'https://files.example.com' },
  { id: 'dist', x: 300, y: 250, icon: 'cloud', label: 'Distribution', sub: 'E2QWRUHAPOMQZL' },
  { id: 'beh1', x: 530, y: 110, icon: 'list', label: '/api/*', sub: 'CachingDisabled' },
  { id: 'beh2', x: 530, y: 390, icon: 'list', label: 'Default (*)', sub: 'CachingOptimized' },
  { id: 'api', x: 770, y: 110, icon: 'api', label: 'API origin', sub: 'api.example.com' },
  { id: 's3', x: 770, y: 390, icon: 'bucket', label: 'S3 origin', sub: 'OAC' }
], edges: [{ a: 'viewer', b: 'dist' }, { a: 'dist', b: 'beh1' }, { a: 'dist', b: 'beh2' }, { a: 'beh1', b: 'api' }, { a: 'beh2', b: 's3' }] };
window.CACHE_SCENE = { type: 'graph', nodes: [
  { id: 'req', x: 80, y: 250, icon: 'screen', label: 'Request', sub: '/logo.png?v=2&utm=fb' },
  { id: 'key', x: 300, y: 110, icon: 'key', label: 'Cache key', sub: 'path + chosen parts' },
  { id: 'ttl', x: 300, y: 390, icon: 'clock', label: 'TTL', sub: 'min · default · max' },
  { id: 'edge', x: 530, y: 250, icon: 'cloud', label: 'Edge cache', sub: 'HIT or MISS' },
  { id: 'inv', x: 760, y: 110, icon: 'bug', label: 'Invalidation', sub: 'remove now' },
  { id: 'origin', x: 760, y: 390, icon: 'bucket', label: 'Origin', sub: 'Cache-Control' }
], edges: [{ a: 'req', b: 'key' }, { a: 'req', b: 'ttl' }, { a: 'key', b: 'edge' }, { a: 'ttl', b: 'edge' }, { a: 'inv', b: 'edge' }, { a: 'edge', b: 'origin' }, { a: 'origin', b: 'ttl' }] };
window.OAC_SCENE = { type: 'graph', nodes: [
  { id: 'net', x: 80, y: 110, icon: 'globe', label: 'Internet', sub: 'direct S3 URL' },
  { id: 'viewer', x: 80, y: 390, icon: 'users', label: 'Viewer', sub: 'via CloudFront' },
  { id: 'cf', x: 320, y: 390, icon: 'cloud', label: 'CloudFront', sub: 'distribution E2QW…' },
  { id: 'oac', x: 540, y: 390, icon: 'lock', label: 'OAC', sub: 'SigV4-signed' },
  { id: 'pol', x: 540, y: 110, icon: 'file', label: 'Bucket policy', sub: 'only this distribution' },
  { id: 's3', x: 780, y: 250, icon: 'bucket', label: 'Private bucket', sub: 'BPA on' }
], edges: [{ a: 'net', b: 'pol' }, { a: 'viewer', b: 'cf' }, { a: 'cf', b: 'oac' }, { a: 'oac', b: 's3' }, { a: 'pol', b: 's3' }] };
window.TLS_SCENE = { type: 'graph', nodes: [
  { id: 'viewer', x: 80, y: 250, icon: 'users', label: 'Browser', sub: 'files.example.com' },
  { id: 'dns', x: 300, y: 110, icon: 'globe', label: 'Route 53', sub: 'alias A/AAAA' },
  { id: 'acm', x: 300, y: 390, icon: 'lock', label: 'ACM certificate', sub: 'us-east-1 only' },
  { id: 'cf', x: 530, y: 250, icon: 'cloud', label: 'CloudFront', sub: 'TLSv1.2_2021 · HSTS' },
  { id: 'origin', x: 770, y: 250, icon: 'bucket', label: 'Origin', sub: 'HTTPS / OAC' }
], edges: [{ a: 'viewer', b: 'dns' }, { a: 'dns', b: 'cf' }, { a: 'viewer', b: 'cf' }, { a: 'acm', b: 'cf' }, { a: 'cf', b: 'origin' }] };
window.EDGESEC_SCENE = { type: 'graph', nodes: [
  { id: 'good', x: 80, y: 110, icon: 'user', label: 'Subscriber', sub: 'signed URL' },
  { id: 'bad', x: 80, y: 390, icon: 'bug', label: 'Attacker / bot', sub: 'SQLi · floods' },
  { id: 'waf', x: 310, y: 390, icon: 'firewall', label: 'AWS WAF', sub: 'managed + rate rules' },
  { id: 'geo', x: 310, y: 110, icon: 'globe', label: 'Geo restriction', sub: 'allow PH · SG · AU' },
  { id: 'cf', x: 550, y: 250, icon: 'cloud', label: 'CloudFront', sub: 'key group check' },
  { id: 's3', x: 790, y: 250, icon: 'bucket', label: 'premium/', sub: 'private videos' }
], edges: [{ a: 'good', b: 'geo' }, { a: 'bad', b: 'waf' }, { a: 'geo', b: 'cf' }, { a: 'waf', b: 'cf' }, { a: 'cf', b: 's3' }] };

/* ============ 09 CDN BASICS ============ */
LESSONS.push({
  id: 'cdn-basics', num: 9, cat: 'cdn', layer: 5, mins: 13, lab: 'cdn',
  title: 'How a CDN Works', short: 'Edge locations, cache hits and origin offload',
  overview: `<p>A <b>content delivery network</b> keeps copies of your files in hundreds of <b>edge locations</b> close to users. The first viewer near an edge causes a <b>cache miss</b>: the edge fetches from your <b>origin</b> (S3, an ALB, any HTTPS server) and keeps a copy. Everyone after gets a <b>cache hit</b>, served in milliseconds without touching the origin. <b>Amazon CloudFront</b> is AWS's CDN.</p>`,
  hook: `<b>"Fetch once, serve thousands, close to the user."</b>`,
  why: `CDNs make sites fast worldwide, absorb traffic spikes and DDoS, and cut data-transfer costs (S3 → CloudFront transfer is free). The hit ratio is the number you'll be asked to improve.`,
  scene: CDN_SCENE,
  steps: [
    { t: 'Latency is distance', sub: 'Why the edge matters',
      body: `<p>Light in fibre covers ~200 km per millisecond, and a page needs many round trips (DNS, TCP, TLS, requests). A viewer in Sydney fetching from Singapore pays ~90 ms per round trip; from a Sydney edge, ~10 ms. CloudFront has 600+ points of presence plus <b>regional edge caches</b> that hold less-popular files longer.</p>`,
      analogy: `A <b>convenience store on every corner</b> vs one big warehouse across the country.`,
      hook: `<b>Closer = fewer slow round trips.</b>`,
      words: ['edge location', 'point of presence', 'regional edge cache', 'latency', 'round trip'],
      flow: { from: 'au', to: 'pop2', label: '10 ms', detail: ['local edge'], color: 'green' }, focus: ['ph', 'au', 'pop1', 'pop2'],
      cmds: [{ c: 'curl -s -o /dev/null -w "connect %{time_connect}s  tls %{time_appconnect}s  total %{time_total}s\\n" https://d1a2b3c4d5e6f7.cloudfront.net/images/logo.png', o: 'connect 0.011s  tls 0.032s  total 0.041s', k: 'http' }] },
    { t: 'Miss, then hit', sub: 'X-Cache tells you which',
      body: `<p>The response header <code>x-cache</code> says <code>Miss from cloudfront</code> (fetched from origin) or <code>Hit from cloudfront</code> (served from the edge), and <code>age</code> says how many seconds the copy has been cached. <code>x-amz-cf-pop</code> shows which edge answered (e.g. <code>SIN2-P3</code>).</p>`,
      analogy: `The first customer waits while the shop <b>orders from the warehouse</b>; the next ones get it <b>off the shelf</b>.`,
      hook: `<b>x-cache: Miss → Hit.</b>`,
      words: ['cache miss', 'cache hit', 'x-cache', 'age', 'x-amz-cf-pop'],
      flow: { from: 'pop1', to: 'origin', label: 'MISS', detail: ['fetch + store'], color: 'amber' }, focus: ['pop1', 'rec', 'origin'],
      cmds: [{ c: 'for i in 1 2; do curl -sI https://d1a2b3c4d5e6f7.cloudfront.net/images/logo.png | grep -i "x-cache\\|^age"; done', o: 'x-cache: Miss from cloudfront\nage: 4\nx-cache: Hit from cloudfront', k: 'http' }] },
    { t: 'Cache hit ratio', sub: 'The CDN\'s report card',
      body: `<p><b>Hit ratio = hits ÷ requests</b>. A static site should be above 90%. Low ratios usually mean the <b>cache key</b> contains things that vary per user (all query strings, cookies, headers), TTLs that are too short, or a cache policy that disables caching. Every miss costs origin load, latency and (for non-S3 origins) money.</p>`,
      analogy: `How often the shop has it <b>on the shelf</b> vs has to <b>call the warehouse</b>.`,
      hook: `<b>Static content → aim for 90%+.</b>`,
      words: ['cache hit ratio', 'origin offload', 'CloudFront reports', 'cache statistics'],
      flow: { from: 'pop1', to: 'ph', label: 'HIT', detail: ['served at edge'], color: 'green' }, focus: ['pop1', 'ph'],
      cmds: [{ c: 'aws cloudwatch get-metric-statistics --region us-east-1 --namespace AWS/CloudFront --metric-name CacheHitRate \\\n  --dimensions Name=DistributionId,Value=E2QWRUHAPOMQZL Name=Region,Value=Global \\\n  --start-time 2026-11-29T00:00:00Z --end-time 2026-11-30T00:00:00Z --period 86400 --statistics Average --query "Datapoints[0].Average"', o: '93.4', k: 'cli' }] },
    { t: 'Cache policies', sub: 'Managed presets',
      body: `<p>A <b>cache policy</b> decides the TTLs and which query strings, headers and cookies form the cache key. AWS provides managed ones: <code>CachingOptimized</code> (default 1 day, nothing extra in the key, compression on) for static files, and <code>CachingDisabled</code> for dynamic APIs. Using CachingDisabled on images throws away the whole point of a CDN.</p>`,
      analogy: `A <b>shelving rule</b>: what goes on the shelf, and for how long.`,
      hook: `<b>Static → CachingOptimized.</b>`,
      words: ['cache policy', 'CachingOptimized', 'CachingDisabled', 'managed policy', 'compression'],
      flow: { from: 'rec', to: 'origin', label: 'POLICY', detail: ['TTL 86400 · key = path'], color: 'purple' }, focus: ['rec', 'origin'],
      cmds: [{ c: 'aws cloudfront list-cache-policies --type managed --query "CachePolicyList.Items[].CachePolicy.CachePolicyConfig.[Name,DefaultTTL]" --output text | head -3', o: 'Managed-CachingOptimized\t86400\nManaged-CachingDisabled\t0\nManaged-UseOriginCacheControlHeaders\t0', k: 'cli' }] },
    { t: 'More than speed', sub: 'Cost, resilience, security',
      body: `<p>Data transfer from S3 to CloudFront is free, and CloudFront's price per GB to viewers is lower than S3's direct transfer-out, with 1 TB/month free. Edges terminate TLS, compress files with <b>gzip/Brotli</b>, absorb traffic spikes, and come with <b>AWS Shield Standard</b> DDoS protection. Your origin only sees the misses.</p>`,
      analogy: `Branch stores also <b>take the crowd</b> off the head office.`,
      hook: `<b>Faster · cheaper · shielded.</b>`,
      words: ['data transfer out', 'free tier', 'Brotli', 'gzip', 'AWS Shield Standard', 'origin offload'],
      flow: { from: 'pop2', to: 'au', label: 'BR', detail: ['320 KB → 80 KB'], color: 'teal' }, focus: ['pop2', 'au'],
      cmds: [{ c: 'curl -sI -H "Accept-Encoding: br" https://d1a2b3c4d5e6f7.cloudfront.net/assets/app.3f9c2e1.js | grep -i "content-encoding\\|content-length"', o: 'content-encoding: br\ncontent-length: 81920', k: 'http' }] }
  ],
  summary: { title: 'You know why CDNs exist', sub: 'edges · hit/miss · ratio · policies', text: `<p>CloudFront caches copies at edges close to viewers. Misses go to the origin; hits are served locally. The hit ratio measures success and depends on the cache key and TTLs set by the cache policy. A CDN also lowers transfer cost, compresses, and shields your origin.</p>` },
  quiz: [
    { q: 'What does "x-cache: Hit from cloudfront" mean?', a: ['The origin served it', 'The edge served a cached copy', 'The request was blocked', 'The file is compressed'], c: 1, why: 'Hit = served from cache; Miss = fetched from the origin.', w: ['That\'s a Miss.', null, 'Blocked responses are errors.', 'That\'s content-encoding.'] },
    { q: 'A static site has a 5% hit ratio. Most likely cause?', a: ['Too many edge locations', 'CachingDisabled or a cache key that includes every query string/cookie', 'S3 is too slow', 'HTTPS is enabled'], c: 1, why: 'Disabled caching or a fragmented cache key means almost everything misses.', w: ['Not a cause.', null, 'Origin speed doesn\'t change the ratio.', 'Unrelated.'] },
    { q: 'What do you pay for data transfer from S3 to CloudFront?', a: ['Same as to the internet', 'Nothing', 'Double', 'Only for Glacier'], c: 1, why: 'Origin fetches from AWS origins like S3 to CloudFront are free.', w: ['That\'s the point of using CloudFront.', null, 'No.', 'Unrelated.'] },
    { q: 'Which managed cache policy fits images and CSS?', a: ['CachingDisabled', 'CachingOptimized', 'AllViewer', 'None: never cache images'], c: 1, why: 'Long TTLs, compression and a minimal cache key.', w: ['For dynamic APIs.', null, 'That\'s an origin request policy.', 'Images are ideal to cache.'] }
  ],
  challenge: {
    requests: [{ t: 0, path: '/images/logo.png' }, { t: 2, path: '/images/logo.png' }, { t: 4, path: '/assets/app.3f9c2e1.js' }, { t: 6, path: '/images/logo.png' }, { t: 8, path: '/assets/app.3f9c2e1.js' }, { t: 10, path: '/videos/intro.mp4' }, { t: 12, path: '/videos/intro.mp4' }, { t: 14, path: '/assets/app.3f9c2e1.js' }],
    task: 'Every request goes to the origin (0% hit ratio). Switch to the CachingOptimized policy, turn on compression and redirect HTTP to HTTPS. Reach a hit ratio of at least 60% with every request returning 200.',
    starter: `{
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "allow-all",
    "cachePolicy": "CachingDisabled"
  }
}
`,
    hint: `{
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`,
    check: r => { const e = CF.expect(r, [200, 200, 200, 200, 200, 200, 200, 200]); if (e !== true) return e; if (r.stats.hitRatio < 60) return `hit ratio is ${r.stats.hitRatio}%: use a caching policy`;
      if (!CF.reqs(r).some(x => x.encoding)) return 'turn on compression ("compress": true)'; const m = CF.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `One origin, one behaviour is just the start. Next: <b>distributions with several origins and path-based behaviours</b>.`,
  cheat: [['x-cache / age / x-amz-cf-pop', 'debug headers'], ['CacheHitRate (us-east-1 metrics)', 'report card'], ['Managed-CachingOptimized', 'static files'], ['Managed-CachingDisabled', 'dynamic APIs'], ['"compress": true', 'gzip / Brotli'], ['S3 → CloudFront transfer: $0', 'cost']]
});

/* ============ 10 DISTRIBUTIONS ============ */
LESSONS.push({
  id: 'distributions', num: 10, cat: 'cdn', layer: 5, mins: 15, lab: 'cdn',
  title: 'Origins & Behaviors', short: 'One domain, many backends',
  overview: `<p>A <b>distribution</b> has one or more <b>origins</b> (S3 buckets, ALBs, API Gateway, any HTTPS host) and an ordered list of <b>cache behaviors</b>: path patterns like <code>/api/*</code> or <code>/images/*</code> that pick an origin and caching rules. Requests that match no pattern use the <b>default behavior</b> (<code>*</code>). This lets <code>files.example.com</code> serve the static app from S3 and the API from Lambda, on one domain, with no CORS.</p>`,
  hook: `<b>"Path decides the origin and the caching."</b>`,
  why: `Most production CloudFront setups route several backends through one distribution. Mis-ordered behaviours and cached API responses are common, painful bugs.`,
  scene: DIST_SCENE,
  steps: [
    { t: 'Origins', sub: 'Where CloudFront fetches from',
      body: `<p>Each origin has an ID, a domain name and settings: for S3, OAC; for <b>custom origins</b> (ALB, API Gateway, EC2), the protocol (<code>https-only</code>), ports, timeouts and optional custom headers. <b>Origin groups</b> add failover: if the primary returns 5xx, CloudFront retries the secondary.</p>`,
      analogy: `Different <b>suppliers</b> for different products.`,
      hook: `<b>S3 origin + custom origin, https-only.</b>`,
      words: ['origin', 'custom origin', 'origin protocol policy', 'https-only', 'origin group', 'failover'],
      flow: { from: 'dist', to: 'beh1', label: 'ROUTE', detail: ['two origins'], color: 'purple' }, focus: ['dist', 'api', 's3'],
      cmds: [{ c: 'aws cloudfront get-distribution-config --id E2QWRUHAPOMQZL --query "DistributionConfig.Origins.Items[].[Id,DomainName]" --output text', o: 'files\traul-files.s3.ap-southeast-1.amazonaws.com\napi\tapi.example.com', k: 'cli' }] },
    { t: 'Behaviors and precedence', sub: 'First match wins',
      body: `<p>Behaviors are checked <b>in order</b>; the first matching path pattern wins and the default <code>*</code> is last. Patterns are case-sensitive and support <code>*</code> and <code>?</code>. Put specific patterns (<code>/api/admin/*</code>) before general ones (<code>/api/*</code>).</p>`,
      analogy: `A <b>mail room sorting table</b>: check the most specific labels first.`,
      hook: `<b>Ordered list · first match · default last.</b>`,
      words: ['cache behavior', 'path pattern', 'precedence', 'default behavior', 'case-sensitive'],
      flow: { from: 'viewer', to: 'dist', label: '/api/invoices', detail: ['→ behavior /api/*'], color: 'teal' }, focus: ['viewer', 'dist', 'beh1'],
      cmds: [{ c: 'aws cloudfront get-distribution-config --id E2QWRUHAPOMQZL --query "DistributionConfig.CacheBehaviors.Items[].[PathPattern,TargetOriginId]" --output text', o: '/api/*\tapi\n/images/*\tfiles', k: 'cli' }] },
    { t: 'Never cache private API responses', sub: 'CachingDisabled for dynamic paths',
      body: `<p>API responses are often per-user. With CachingOptimized, even a <code>Cache-Control: no-store</code> response can be cached for the policy's <b>minimum TTL</b> (1 second for CachingOptimized), so a burst of requests could get another user's data. Use <code>CachingDisabled</code> for <code>/api/*</code>, plus an <b>origin request policy</b> (e.g. <code>AllViewerExceptHostHeader</code>) to forward headers, cookies and query strings to the API.</p>`,
      analogy: `Never put <b>someone's personal mail</b> on the public display shelf, not even for a second.`,
      hook: `<b>API → CachingDisabled + origin request policy.</b>`,
      words: ['CachingDisabled', 'minimum TTL', 'origin request policy', 'AllViewerExceptHostHeader', 'allowed methods'],
      flow: { from: 'beh1', to: 'api', label: 'PASS-THROUGH', detail: ['TTL 0'], color: 'red' }, focus: ['beh1', 'api'],
      cmds: [{ c: 'for i in 1 2; do curl -sI https://files.example.com/api/invoices -H "Authorization: Bearer $T" | grep -i x-cache; done', o: 'x-cache: Miss from cloudfront\nx-cache: Miss from cloudfront', k: 'http' }] },
    { t: 'Allowed methods', sub: 'GET for files, everything for APIs',
      body: `<p>Each behavior allows <code>GET, HEAD</code>, <code>GET, HEAD, OPTIONS</code>, or all seven methods including <code>POST, PUT, PATCH, DELETE</code>. Only GET/HEAD (and optionally OPTIONS) responses are cached. Keep static behaviors read-only so nobody can send writes towards the bucket through the CDN.</p>`,
      analogy: `The <b>gift shop</b> only sells; the <b>service desk</b> takes requests.`,
      hook: `<b>Static: GET/HEAD. API: all methods.</b>`,
      words: ['AllowedMethods', 'CachedMethods', 'POST', 'OPTIONS', 'read-only behavior'],
      flow: { from: 'viewer', to: 'beh2', label: 'GET', detail: ['cacheable'], color: 'green' }, focus: ['viewer', 'beh2', 's3'],
      cmds: [{ c: 'curl -s -X DELETE https://files.example.com/images/logo.png -o /dev/null -w "%{http_code}\\n"', o: '403', k: 'http' }] },
    { t: 'One domain, no CORS', sub: 'The quiet win',
      body: `<p>Because the browser sees <code>files.example.com</code> for both the app and <code>/api/*</code>, requests are <b>same-origin</b>: no CORS preflights, and cookies can be scoped to one domain. Many teams use this to hide that the "backend" is actually several services.</p>`,
      analogy: `One <b>reception desk</b> for the whole building, whichever floor you need.`,
      hook: `<b>Same origin → no CORS.</b>`,
      words: ['same-origin', 'preflight', 'cookies', 'backend for frontend'],
      flow: { from: 'dist', to: 'beh2', label: 'DEFAULT', detail: ['everything else → S3'], color: 'amber' }, focus: ['dist', 'beh2', 's3'],
      cmds: [{ c: 'curl -s https://files.example.com/api/health', o: '{"status":"ok","version":"1.4.2"}', k: 'http' }] }
  ],
  summary: { title: 'You route by path', sub: 'origins · ordered behaviors · caching per path', text: `<p>A distribution maps path patterns, checked in order, to origins and caching rules. Static files from S3 use a caching policy and read-only methods; <code>/api/*</code> goes to the API origin over HTTPS with caching disabled and the needed viewer data forwarded. One domain, no CORS.</p>` },
  quiz: [
    { q: 'Behaviors: 1) /api/* → api, 2) /api/admin/* → admin. Where does /api/admin/users go?', a: ['admin', 'api: the first match wins', 'The default behavior', 'Both'], c: 1, why: 'Order matters; put the more specific pattern first.', w: ['Only if listed first.', null, 'It matched /api/*.', 'Only one behavior applies.'] },
    { q: 'Why use CachingDisabled for /api/*?', a: ['APIs are too large to cache', 'Responses can be per-user; even minimum TTLs could serve one user\'s data to another', 'CloudFront can\'t reach APIs otherwise', 'To enable POST'], c: 1, why: 'Dynamic, personalised responses must not be cached at the edge.', w: ['Size isn\'t the issue.', null, 'It can reach them either way.', 'Allowed methods control that.'] },
    { q: 'What decides which query strings and cookies are sent to the API origin?', a: ['The cache policy only', 'The origin request policy (plus anything in the cache key)', 'S3', 'Route 53'], c: 1, why: 'Origin request policies forward values without adding them to the cache key.', w: ['The cache policy also forwards what it keys on, but not more.', null, 'Unrelated.', 'DNS doesn\'t forward headers.'] },
    { q: 'Why does serving the app and /api/* from one distribution remove CORS issues?', a: ['CloudFront disables CORS', 'Browser requests stay same-origin', 'APIs don\'t need CORS', 'Because of OAC'], c: 1, why: 'Same scheme + host + port = same origin.', w: ['It doesn\'t change browser rules.', null, 'Cross-origin APIs do.', 'OAC is for S3.'] }
  ],
  challenge: {
    requests: [{ t: 0, path: '/index.html' }, { t: 10, path: '/api/invoices' }, { t: 10.5, path: '/api/invoices' }, { t: 20, path: '/images/logo.png' }, { t: 30, path: '/images/logo.png' }],
    task: 'The new API is unreachable: /api/invoices goes to S3. Add an origin "api" (domain api.example.com, protocol https-only) and a behavior /api/* → api with CachingDisabled and HTTPS. API calls must be 200 and never cached (both Miss); images still cache (Miss then Hit). No MEDIUM+ findings.',
    starter: `{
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
`,
    hint: `{
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true },
    "api": { "domain": "api.example.com", "protocol": "https-only" }
  },
  "defaultRootObject": "index.html",
  "behaviors": [
    {
      "path": "/api/*",
      "origin": "api",
      "viewerProtocol": "https-only",
      "cachePolicy": "CachingDisabled",
      "originRequestPolicy": "AllViewerExceptHostHeader",
      "allowedMethods": ["GET", "HEAD", "OPTIONS", "PUT", "POST", "PATCH", "DELETE"]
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
    check: r => { const e = CF.expect(r, [200, [200, 'Miss'], [200, 'Miss'], [200, 'Miss'], [200, 'Hit']]); if (e !== true) return e; const a = CF.reqs(r)[1]; if (a.origin !== 'api') return '/api/invoices must be routed to the "api" origin (now: ' + a.origin + ')';
      const m = CF.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `Behaviors pick the caching rules. Next: <b>exactly how the cache key and TTLs work</b>, and how to ship updates without serving stale files.`,
  cheat: [['Origins: S3 (OAC) + custom (https-only)', 'backends'], ['CacheBehaviors: ordered PathPattern list', 'routing'], ['/api/* → CachingDisabled + AllViewerExceptHostHeader', 'APIs'], ['AllowedMethods GET,HEAD for static', 'read-only'], ['Origin groups', 'failover'], ['same domain → no CORS', 'bonus']]
});

/* ============ 11 CACHE KEYS & TTL ============ */
LESSONS.push({
  id: 'cache-control', num: 11, cat: 'cdn', layer: 5, mins: 17, lab: 'cdn',
  title: 'Cache Keys, TTLs & Invalidation', short: 'Fresh when it matters, cached when it can be',
  overview: `<p>Two questions decide everything: <b>is this the same object?</b> (the <b>cache key</b>: path plus any query strings, headers and cookies you include) and <b>is my copy still fresh?</b> (the <b>TTL</b>: from the origin's <code>Cache-Control</code>, clamped between the policy's minimum and maximum). When you need something gone now, you <b>invalidate</b>, but the better habit is <b>versioned file names</b>.</p>`,
  hook: `<b>"Key decides sameness. TTL decides freshness."</b>`,
  why: `Stale content after a deploy and low hit ratios from bloated cache keys are the two most common CDN tickets. Understanding cache keys and TTLs is what makes you the person who can fix them.`,
  scene: CACHE_SCENE,
  steps: [
    { t: 'The cache key', sub: 'Path + only what changes the response',
      body: `<p>By default the key is the host and path. If you include <b>all query strings</b>, then <code>?utm_source=fb</code> and <code>?utm_source=x</code> become separate cache entries for the same file, wrecking the hit ratio. Include only the parameters that actually change the response (an allow-list like <code>v</code> or <code>w</code> for image width). Same for headers and cookies.</p>`,
      analogy: `Shelving by <b>product code</b>, not by <b>which ad the customer clicked</b>.`,
      hook: `<b>Allow-list query strings; never "all" for static.</b>`,
      words: ['cache key', 'query string allow-list', 'utm parameters', 'headers in key', 'cookies in key'],
      flow: { from: 'req', to: 'key', label: 'KEY', detail: ['/logo.png?v=2'], color: 'purple' }, focus: ['req', 'key'],
      cmds: [{ c: 'aws cloudfront create-cache-policy --cache-policy-config \'{"Name":"static-v","MinTTL":0,"DefaultTTL":86400,"MaxTTL":31536000,"ParametersInCacheKeyAndForwardedToOrigin":{"EnableAcceptEncodingGzip":true,"EnableAcceptEncodingBrotli":true,"HeadersConfig":{"HeaderBehavior":"none"},"CookiesConfig":{"CookieBehavior":"none"},"QueryStringsConfig":{"QueryStringBehavior":"whitelist","QueryStrings":{"Quantity":1,"Items":["v"]}}}}\' --query CachePolicy.Id', o: '"4b0f1c2e-8f7a-4d1e-9a3b-6c5d4e3f2a10"', k: 'cli' }] },
    { t: 'TTL from Cache-Control', sub: 'Origin suggests, policy clamps',
      body: `<p>CloudFront uses the origin's <code>Cache-Control: max-age</code> (or <code>s-maxage</code>), clamped to the policy's <b>MinTTL ≤ TTL ≤ MaxTTL</b>. No header → <b>DefaultTTL</b>. <code>no-cache</code>/<code>no-store</code>/<code>private</code> → not cached, unless MinTTL > 0. Set the headers when you upload: <code>aws s3 cp --cache-control</code>.</p>`,
      analogy: `The supplier writes a <b>best-before date</b>; the shop has its own <b>minimum and maximum shelf life</b>.`,
      hook: `<b>TTL = clamp(max-age, MinTTL, MaxTTL).</b>`,
      words: ['Cache-Control', 'max-age', 's-maxage', 'MinTTL', 'DefaultTTL', 'MaxTTL', 'no-cache'],
      flow: { from: 'origin', to: 'ttl', label: 'HEADER', detail: ['max-age=86400'], color: 'teal' }, focus: ['origin', 'ttl', 'edge'],
      cmds: [{ c: 'curl -sI https://files.example.com/images/logo.png | grep -i "cache-control\\|^age\\|x-cache"', o: 'cache-control: max-age=86400\nage: 3510\nx-cache: Hit from cloudfront', k: 'http' }] },
    { t: 'Versioned file names', sub: 'The deploy-safe pattern',
      body: `<p>Build tools add a content hash: <code>app.3f9c2e1.js</code>. A new build makes a new name, so you can cache assets for a year with <code>immutable</code>, and only <code>index.html</code> (which references them) needs <code>no-cache</code>. For images you can't rename, a version query parameter (<code>logo.png?v=2</code>) works if <code>v</code> is in the cache key.</p>`,
      analogy: `Printing a <b>new edition number</b> instead of recalling every old copy.`,
      hook: `<b>New content → new URL.</b>`,
      words: ['content hash', 'cache busting', 'immutable', 'version parameter', 'index.html no-cache'],
      flow: { from: 'key', to: 'edge', label: 'NEW KEY', detail: ['?v=2 → MISS'], color: 'green' }, focus: ['key', 'edge'],
      cmds: [{ c: 'ls dist/assets/', o: 'app.3f9c2e1.js  app.3f9c2e1.js.map  style.8a1d0b7.css', k: 'tool' }] },
    { t: 'Invalidations', sub: 'The emergency brake',
      body: `<p><code>aws cloudfront create-invalidation --paths "/index.html"</code> removes objects from every edge, usually within a minute or two. The first 1,000 paths per month are free, then $0.005 per path; a wildcard <code>/*</code> counts as one path but empties your whole cache, so the origin gets hammered. Use invalidations for mistakes, not as your deploy strategy.</p>`,
      analogy: `A <b>product recall</b>: effective, but you don't want to do it every week.`,
      hook: `<b>Invalidate for emergencies; version for deploys.</b>`,
      words: ['invalidation', 'create-invalidation', 'wildcard path', 'invalidation cost', 'origin surge'],
      flow: { from: 'inv', to: 'edge', label: 'PURGE', detail: ['/index.html'], color: 'red' }, focus: ['inv', 'edge'],
      cmds: [{ c: 'aws cloudfront create-invalidation --distribution-id E2QWRUHAPOMQZL --paths "/index.html" --query "Invalidation.[Id,Status]" --output text', o: 'I2J0I21PCUYOIK\tInProgress', k: 'cli' }] },
    { t: 'Debugging staleness', sub: 'Age, Cache-Control and the key',
      body: `<p>"My change isn't showing": check <code>age</code> (how long it's been cached), <code>cache-control</code> (what the origin said), and whether the URL is the same as before. Browsers cache too: CloudFront may be fresh while the browser still uses its copy. Test with <code>curl -sI</code>, not a browser tab.</p>`,
      analogy: `Before blaming the shop, check <b>your own fridge</b>.`,
      hook: `<b>curl -sI · read age + cache-control.</b>`,
      words: ['age header', 'browser cache', 'stale content', 'curl -sI'],
      flow: { from: 'edge', to: 'req', label: 'AGE', detail: ['3510 s old'], color: 'amber' }, focus: ['edge', 'req'],
      cmds: [{ c: 'curl -sI https://files.example.com/index.html | grep -i "cache-control\\|^age\\|x-cache"', o: 'cache-control: no-cache\nx-cache: RefreshHit from cloudfront', k: 'http' }] }
  ],
  summary: { title: 'You control freshness', sub: 'key · TTL · versioning · invalidation', text: `<p>Keep the cache key minimal (allow-list only meaningful parameters). TTLs come from Cache-Control, clamped by the policy. Ship changes with new URLs (content hashes or a version parameter in the key) and keep <code>index.html</code> uncached; use invalidations only for emergencies.</p>` },
  quiz: [
    { q: 'Including all query strings in the cache key for images causes…', a: ['Faster responses', 'Separate cache entries for tracking parameters, lowering the hit ratio', 'Images to be compressed', 'OAC failures'], c: 1, why: 'Each unique query string becomes a different cached object.', w: ['The opposite.', null, 'Unrelated.', 'Unrelated.'] },
    { q: 'Origin says max-age=60; policy MinTTL=300, MaxTTL=86400. TTL?', a: ['60', '300', '86400', '0'], c: 1, why: 'TTL is clamped up to the minimum.', w: ['Below MinTTL.', null, 'Only if the origin asked for more.', 'Only if MinTTL were 0 with no-store.'] },
    { q: 'Best way to make a new app.js visible right after deploy?', a: ['Invalidate /* every deploy', 'Publish it as app.<hash>.js and reference it from an uncached index.html', 'Set TTL 0 everywhere', 'Wait 24 hours'], c: 1, why: 'New URL, so no stale copies anywhere.', w: ['Works but costly and empties the cache.', null, 'Destroys caching.', 'Unacceptable.'] },
    { q: 'How much does invalidating "/*" count against the 1,000 free paths?', a: ['Every object in the bucket', 'One path', '1,000 paths', 'It\'s not allowed'], c: 1, why: 'A wildcard is one path, but it clears everything, causing an origin surge.', w: ['Counted as one.', null, 'No.', 'It\'s allowed.'] }
  ],
  challenge: {
    requests: [{ t: 0, path: '/images/logo.png', query: 'v=1' }, { t: 10, path: '/images/logo.png', query: 'v=1&utm_source=fb' }, { t: 20, path: '/images/logo.png', query: 'v=2' }, { t: 30, path: '/images/logo.png', query: 'v=2&utm_source=x' }, { t: 40, invalidate: ['/index.html'] }, { t: 41, path: '/index.html' }],
    task: 'Designers bump ?v= when the logo changes, but users still see the old one (query strings are ignored), and ad links with utm_* parameters must not cause misses. Use a custom cache policy whose queryStrings is an allow-list containing only "v" (keep TTLs: minTTL 0, defaultTTL 86400, maxTTL 31536000). Expected: Miss, Hit, Miss, Hit, then 200 for index.html after the invalidation.',
    starter: `{
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultRootObject": "index.html",
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "redirect-to-https",
    "compress": true,
    "cachePolicy": {
      "minTTL": 0,
      "defaultTTL": 86400,
      "maxTTL": 31536000,
      "queryStrings": "none"
    }
  }
}
`,
    hint: `{
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultRootObject": "index.html",
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "redirect-to-https",
    "compress": true,
    "cachePolicy": {
      "minTTL": 0,
      "defaultTTL": 86400,
      "maxTTL": 31536000,
      "queryStrings": ["v"]
    }
  }
}
`,
    check: r => { const e = CF.expect(r, [[200, 'Miss'], [200, 'Hit'], [200, 'Miss'], [200, 'Hit'], 200]); if (e !== true) return e; const m = CF.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `Caching is tuned. Now make sure the <b>only</b> way to your bucket is through CloudFront: <b>Origin Access Control</b>.`,
  cheat: [['QueryStringBehavior: whitelist ["v"]', 'small cache key'], ['TTL = clamp(max-age, MinTTL, MaxTTL)', 'freshness'], ['aws s3 cp --cache-control "max-age=31536000,immutable"', 'set headers'], ['app.<hash>.js + index.html no-cache', 'deploy pattern'], ['aws cloudfront create-invalidation --paths "/index.html"', 'emergency purge'], ['curl -sI … | grep -i "age\\|cache"', 'debug']]
});

/* ============ 12 OAC ============ */
LESSONS.push({
  id: 'oac', num: 12, cat: 'cdn', layer: 4, mins: 14, lab: 's3',
  title: 'Origin Access Control', short: 'Only CloudFront may read the bucket',
  overview: `<p>If your bucket is public, anyone can skip CloudFront and read objects directly, bypassing caching, WAF, geo rules and signed URLs. <b>Origin Access Control (OAC)</b> makes CloudFront sign its requests to S3 with SigV4. The bucket stays private and its policy allows the <b>CloudFront service principal</b> only when <code>AWS:SourceArn</code> is <b>your distribution</b>.</p>`,
  hook: `<b>"The CDN is the only door."</b>`,
  why: `OAC is AWS's recommended pattern and a frequent exam and interview question (OAC vs OAI vs public bucket). It's also the bucket half of the capstone.`,
  scene: OAC_SCENE,
  steps: [
    { t: 'The bypass problem', sub: 'Public origin = optional CDN',
      body: `<p>With a public bucket, <code>https://raul-site.s3.amazonaws.com/premium/video.mp4</code> works for anyone who guesses it. All the protections you configure on CloudFront (signed URLs, WAF, geo blocking, logging) are skipped, and you pay S3's higher transfer-out price.</p>`,
      analogy: `A guarded front gate is useless if the <b>back door is wide open</b>.`,
      hook: `<b>Public origin defeats edge security.</b>`,
      words: ['origin bypass', 'direct S3 URL', 'public bucket', 'defence in depth'],
      flow: { from: 'net', to: 'pol', label: 'DIRECT', detail: ['should be 403'], color: 'red' }, focus: ['net', 'pol', 's3'],
      cmds: [{ c: 'curl -s -o /dev/null -w "%{http_code}\\n" https://raul-site.s3.ap-southeast-1.amazonaws.com/index.html', o: '403', k: 'http' }] },
    { t: 'How OAC works', sub: 'CloudFront signs, S3 verifies',
      body: `<p>Create an OAC (signing behavior <code>always</code>, protocol <code>sigv4</code>) and attach it to the S3 origin. CloudFront then signs each origin request as the service principal <code>cloudfront.amazonaws.com</code>, and S3 evaluates the bucket policy as usual. OAC supports all Regions, SSE-KMS, and PUT/POST to S3.</p>`,
      analogy: `The courier shows a <b>company badge with today's stamp</b> at the stock-room door.`,
      hook: `<b>OAC = SigV4 from cloudfront.amazonaws.com.</b>`,
      words: ['Origin Access Control', 'SigV4', 'service principal', 'cloudfront.amazonaws.com', 'signing behavior'],
      flow: { from: 'cf', to: 'oac', label: 'SIGN', detail: ['SigV4'], color: 'green' }, focus: ['viewer', 'cf', 'oac', 's3'],
      cmds: [{ c: 'aws cloudfront create-origin-access-control --origin-access-control-config Name=raul-site-oac,SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3 --query OriginAccessControl.Id', o: '"E1F83G1ZPJ4JHQ"', k: 'cli' }] },
    { t: 'The bucket policy', sub: 'Service principal + SourceArn',
      body: `<p>Allow <code>{"Service": "cloudfront.amazonaws.com"}</code> to <code>s3:GetObject</code> on <code>bucket/*</code> <b>with a condition</b> <code>StringEquals AWS:SourceArn = arn:aws:cloudfront::123456789012:distribution/E2QWRUHAPOMQZL</code>. Without the condition, <i>any</i> CloudFront distribution in any account could read your bucket: the "confused deputy" problem. Block Public Access stays on, because this policy is not public.</p>`,
      analogy: `The badge must be from <b>our</b> courier company, not any courier.`,
      hook: `<b>Always pin AWS:SourceArn.</b>`,
      words: ['AWS:SourceArn', 'confused deputy', 'StringEquals', 'service principal', 'not public'],
      flow: { from: 'pol', to: 's3', label: 'ALLOW', detail: ['only E2QWRUHAPOMQZL'], color: 'purple' }, focus: ['pol', 's3', 'oac'],
      cmds: [{ c: '{\n  "Sid": "AllowCloudFrontOAC",\n  "Effect": "Allow",\n  "Principal": { "Service": "cloudfront.amazonaws.com" },\n  "Action": "s3:GetObject",\n  "Resource": "arn:aws:s3:::raul-site/*",\n  "Condition": {\n    "StringEquals": {\n      "AWS:SourceArn": "arn:aws:cloudfront::123456789012:distribution/E2QWRUHAPOMQZL"\n    }\n  }\n}', f: 'statement', k: 'json' }] },
    { t: 'OAC vs OAI', sub: 'Use the new one',
      body: `<p><b>Origin Access Identity (OAI)</b> is the legacy mechanism: a special CloudFront user in the bucket policy. It doesn't support SSE-KMS, newer Regions or dynamic requests. Migrate to OAC. Note that neither works with the <b>S3 website endpoint</b> (a custom origin); use the REST endpoint.</p>`,
      analogy: `OAI is the <b>old paper pass</b>; OAC is the <b>chip badge</b> that opens more doors securely.`,
      hook: `<b>OAI → OAC. REST endpoint, not website endpoint.</b>`,
      words: ['OAI', 'OAC', 'legacy', 'SSE-KMS support', 'website endpoint'],
      flow: { from: 'oac', to: 's3', label: 'KMS OK', detail: ['kms:Decrypt via key policy'], color: 'amber' }, focus: ['oac', 's3'],
      cmds: [{ c: 'aws cloudfront list-cloud-front-origin-access-identities --query "CloudFrontOriginAccessIdentityList.Quantity"', o: '0', k: 'cli' }] },
    { t: 'KMS-encrypted buckets', sub: 'The key policy needs a line too',
      body: `<p>If objects use SSE-KMS, CloudFront also needs <code>kms:Decrypt</code>: add a statement to the <b>KMS key policy</b> for the <code>cloudfront.amazonaws.com</code> principal with the same <code>AWS:SourceArn</code> condition. Otherwise viewers get 403 even though the bucket policy is right.</p>`,
      analogy: `The stock-room key works, but the <b>safe inside</b> has its own lock.`,
      hook: `<b>SSE-KMS → key policy allows CloudFront too.</b>`,
      words: ['KMS key policy', 'kms:Decrypt', 'SSE-KMS', '403 KMS'],
      flow: { from: 'cf', to: 's3', label: 'DECRYPT', detail: ['key policy'], color: 'teal' }, focus: ['cf', 's3'],
      cmds: [{ c: 'curl -s https://files.example.com/reports/q3.pdf | head -c 120', o: '<?xml version="1.0" encoding="UTF-8"?><Error><Code>AccessDenied</Code><Message>The ciphertext refers to a customer master key that does not exist…', k: 'err' }] }
  ],
  summary: { title: 'CloudFront is the only door', sub: 'private bucket · OAC · SourceArn', text: `<p>Keep the bucket private with Block Public Access on. Attach an OAC to the S3 origin; allow <code>cloudfront.amazonaws.com</code> in the bucket policy only for your distribution's ARN; add the same to the KMS key policy if you use SSE-KMS. Direct S3 URLs then return 403, and every edge protection applies.</p>` },
  quiz: [
    { q: 'Why add a condition on AWS:SourceArn to the OAC statement?', a: ['It\'s required JSON syntax', 'Otherwise any CloudFront distribution, in any account, could read the bucket', 'To enable caching', 'For HTTPS'], c: 1, why: 'Pinning the distribution ARN prevents the confused-deputy problem.', w: ['It\'s optional syntax, but essential security.', null, 'Unrelated.', 'Unrelated.'] },
    { q: 'Does an OAC bucket policy conflict with Block Public Access?', a: ['Yes, turn BPA off', 'No: a service principal with SourceArn is not public', 'Only RestrictPublicBuckets', 'Only in us-east-1'], c: 1, why: 'The condition narrows the principal, so S3 doesn\'t consider it public.', w: ['Keep BPA on.', null, 'None of them.', 'Region-independent.'] },
    { q: 'Which origin works with OAC?', a: ['The S3 website endpoint', 'The S3 REST endpoint (bucket.s3.region.amazonaws.com)', 'Any HTTP server', 'An Elastic IP'], c: 1, why: 'Website endpoints are custom origins; OAC signs requests to the S3 REST API.', w: ['Website endpoints don\'t support OAC.', null, 'OAC is for S3 (and a few AWS origins).', 'No.'] },
    { q: 'Objects use SSE-KMS and CloudFront returns 403 though the bucket policy is correct. What\'s missing?', a: ['Versioning', 'kms:Decrypt for cloudfront.amazonaws.com in the KMS key policy', 'A public ACL', 'An invalidation'], c: 1, why: 'Reading KMS-encrypted objects also requires permission on the key.', w: ['Unrelated.', null, 'Never.', 'Not a permission issue.'] }
  ],
  challenge: {
    requests: [
      { who: 'cloudfront', dist: 'E2QWRUHAPOMQZL', action: 's3:GetObject', key: 'site/index.html' },
      { who: 'cloudfront', dist: 'EOTHERACCOUNT9', sourceArn: 'arn:aws:cloudfront::444455556666:distribution/EOTHERACCOUNT9', action: 's3:GetObject', key: 'site/index.html' },
      { who: 'anonymous', action: 's3:GetObject', key: 'site/index.html' },
      { who: 'role/deployer', action: 's3:PutObject', key: 'site/index.html' },
      { who: 'role/deployer', action: 's3:PutObject', key: 'site/index.html', tls: false }
    ],
    task: 'The site bucket is public. Make CloudFront the only reader: Block Public Access on, replace the public statement with an OAC statement for cloudfront.amazonaws.com pinned to distribution E2QWRUHAPOMQZL (AWS:SourceArn), and deny plain HTTP. Requests 1 and 4 allowed; 2, 3 and 5 denied; zero MEDIUM+ findings.',
    starter: `{
  "bucket": "raul-files",
  "blockPublicAccess": false,
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      {
        "Sid": "PublicWebsite",
        "Effect": "Allow",
        "Principal": "*",
        "Action": "s3:GetObject",
        "Resource": "arn:aws:s3:::raul-files/site/*"
      }
    ]
  },
  "iam": {
    "role/deployer": {
      "Version": "2012-10-17",
      "Statement": [{ "Effect": "Allow", "Action": "s3:PutObject", "Resource": "arn:aws:s3:::raul-files/site/*" }]
    }
  }
}
`,
    hint: `{
  "bucket": "raul-files",
  "blockPublicAccess": true,
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY},
      {
        "Sid": "AllowCloudFrontOAC",
        "Effect": "Allow",
        "Principal": { "Service": "cloudfront.amazonaws.com" },
        "Action": "s3:GetObject",
        "Resource": "arn:aws:s3:::raul-files/site/*",
        "Condition": {
          "StringEquals": { "AWS:SourceArn": "arn:aws:cloudfront::123456789012:distribution/E2QWRUHAPOMQZL" }
        }
      }
    ]
  },
  "iam": {
    "role/deployer": {
      "Version": "2012-10-17",
      "Statement": [{ "Effect": "Allow", "Action": "s3:PutObject", "Resource": "arn:aws:s3:::raul-files/site/*" }]
    }
  }
}
`,
    check: r => { const e = S.expect(r, [1, 0, 0, 1, 0]); if (e !== true) return e; const m = S.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `The origin is locked. Now the viewer side: your own domain with <b>HTTPS, ACM and Route 53</b>.`,
  cheat: [['create-origin-access-control … SigningBehavior=always', 'OAC'], ['Principal {"Service": "cloudfront.amazonaws.com"}', 'who'], ['"StringEquals": {"AWS:SourceArn": "arn:aws:cloudfront::acct:distribution/ID"}', 'pin it'], ['BPA stays on', 'not public'], ['KMS key policy: kms:Decrypt for CloudFront', 'SSE-KMS'], ['REST endpoint, not s3-website', 'origin type']]
});

/* ============ 13 HTTPS & DOMAINS ============ */
LESSONS.push({
  id: 'https-domain', num: 13, cat: 'cdn', layer: 5, mins: 15, lab: 'cdn',
  title: 'HTTPS, Custom Domains & ACM', short: 'files.example.com with a free certificate',
  overview: `<p>To serve <code>files.example.com</code> instead of <code>d1a2b3c4.cloudfront.net</code> you need three things: the name listed as an <b>alternate domain name (CNAME)</b> on the distribution, a <b>TLS certificate</b> from <b>AWS Certificate Manager</b> that covers it, requested in <b>us-east-1</b> (CloudFront is global and only reads certificates there), and a <b>Route 53 alias record</b> pointing the name at the distribution. Then harden it: redirect HTTP, modern TLS only, and security headers like HSTS.</p>`,
  hook: `<b>"Alias + ACM in us-east-1 + Route 53."</b>`,
  why: `"The certificate must be in us-east-1" is one of the most common CloudFront gotchas and a favourite exam question. Security headers and TLS policy show up in every web security review.`,
  scene: TLS_SCENE,
  steps: [
    { t: 'ACM certificates', sub: 'Free, auto-renewing, us-east-1',
      body: `<p>Request a public certificate for <code>files.example.com</code> (or <code>*.example.com</code>) in <b>us-east-1</b>, whatever Region your origin is in. Validate with <b>DNS</b>: ACM gives a CNAME record to add; with Route 53 it's one click, and renewals are automatic as long as the record stays.</p>`,
      analogy: `A passport that must be issued by the <b>one office CloudFront trusts</b>.`,
      hook: `<b>CloudFront certs live in us-east-1.</b>`,
      words: ['ACM', 'public certificate', 'us-east-1', 'DNS validation', 'wildcard certificate', 'auto-renewal'],
      flow: { from: 'acm', to: 'cf', label: 'ATTACH', detail: ['us-east-1 only'], color: 'purple' }, focus: ['acm', 'cf'],
      cmds: [{ c: 'aws acm request-certificate --region us-east-1 --domain-name files.example.com --validation-method DNS --query CertificateArn', o: '"arn:aws:acm:us-east-1:123456789012:certificate/1f2e3d4c-5b6a-7980-a1b2-c3d4e5f60718"', k: 'cli' }, { c: 'aws cloudfront update-distribution --id E2QWRUHAPOMQZL --distribution-config file://dist-with-sg-cert.json', o: 'An error occurred (InvalidViewerCertificate) when calling the UpdateDistribution operation: The specified SSL certificate doesn\'t exist, isn\'t in us-east-1 region, isn\'t valid, or doesn\'t include a valid certificate chain.', k: 'err' }] },
    { t: 'Alternate domain names', sub: 'Tell CloudFront which hosts it serves',
      body: `<p>Add <code>files.example.com</code> to the distribution's <b>Aliases</b>. CloudFront refuses the alias unless the attached certificate covers it, which proves you control the domain. Requests with a Host header that isn't an alias (or the cloudfront.net name) are rejected with 403.</p>`,
      analogy: `Registering the <b>shop's trading name</b>, backed by its licence.`,
      hook: `<b>Alias must be covered by the cert.</b>`,
      words: ['alternate domain name', 'CNAME', 'Aliases', 'Host header', 'SNI'],
      flow: { from: 'viewer', to: 'cf', label: 'SNI', detail: ['files.example.com'], color: 'teal' }, focus: ['viewer', 'cf'],
      cmds: [{ c: 'curl -sI https://files.example.com/ | head -1', o: 'HTTP/2 200', k: 'http' }] },
    { t: 'Route 53 alias records', sub: 'Point the name at the distribution',
      body: `<p>Create <b>A</b> and <b>AAAA</b> records of type <b>alias</b> targeting the distribution (hosted zone ID <code>Z2FDTNDATAQYW2</code>, the same for all CloudFront distributions). Alias records work at the zone apex (<code>example.com</code>), cost nothing to query and follow CloudFront's IPs automatically.</p>`,
      analogy: `A <b>signpost</b> that always points to wherever the shop currently is.`,
      hook: `<b>A + AAAA alias → distribution.</b>`,
      words: ['Route 53', 'alias record', 'A / AAAA', 'zone apex', 'Z2FDTNDATAQYW2'],
      flow: { from: 'viewer', to: 'dns', label: 'LOOKUP', detail: ['A/AAAA alias'], color: 'amber' }, focus: ['viewer', 'dns', 'cf'],
      cmds: [{ c: 'dig +short files.example.com', o: '18.155.68.12\n18.155.68.87\n18.155.68.104\n18.155.68.33', k: 'tool' }] },
    { t: 'Redirects and TLS policy', sub: 'No plain HTTP, no old TLS',
      body: `<p>Viewer protocol policy <code>redirect-to-https</code> answers HTTP with a <b>301</b>; <code>https-only</code> rejects it (better for APIs). Pick the security policy <code>TLSv1.2_2021</code> so TLS 1.0/1.1 and weak ciphers are refused. CloudFront → origin should be HTTPS too (OAC always is).</p>`,
      analogy: `The side door has a sign: <b>"use the main entrance"</b>.`,
      hook: `<b>redirect-to-https · TLSv1.2_2021.</b>`,
      words: ['viewer protocol policy', 'redirect-to-https', 'https-only', 'TLSv1.2_2021', 'security policy'],
      flow: { from: 'cf', to: 'origin', label: 'HTTPS', detail: ['end to end'], color: 'green' }, focus: ['viewer', 'cf', 'origin'],
      cmds: [{ c: 'curl -sI http://files.example.com/ | grep -i "^HTTP\\|location"', o: 'HTTP/1.1 301 Moved Permanently\nLocation: https://files.example.com/', k: 'http' }, { c: 'curl -s --tlsv1.1 --tls-max 1.1 https://files.example.com/ -o /dev/null', o: 'curl: (35) error:0A00042E:SSL routines::tlsv1 alert protocol version', k: 'err' }] },
    { t: 'Security headers', sub: 'Response headers policy',
      body: `<p>A <b>response headers policy</b> adds headers at the edge without touching your files: <code>Strict-Transport-Security</code> (HSTS, browsers never try HTTP again), <code>X-Content-Type-Options: nosniff</code>, <code>X-Frame-Options</code>, <code>Referrer-Policy</code> and a <code>Content-Security-Policy</code>. The managed <code>SecurityHeadersPolicy</code> is a good start.</p>`,
      analogy: `<b>Instructions printed on every package</b>: "handle only via HTTPS, don't frame me".`,
      hook: `<b>HSTS + nosniff + frame-options + CSP.</b>`,
      words: ['response headers policy', 'HSTS', 'nosniff', 'X-Frame-Options', 'CSP', 'SecurityHeadersPolicy'],
      flow: { from: 'cf', to: 'viewer', label: 'HEADERS', detail: ['HSTS · nosniff'], color: 'red' }, focus: ['cf', 'viewer'],
      cmds: [{ c: 'curl -sI https://files.example.com/ | grep -i "strict-transport\\|x-content-type\\|x-frame"', o: 'strict-transport-security: max-age=31536000; includeSubDomains\nx-content-type-options: nosniff\nx-frame-options: SAMEORIGIN', k: 'http' }] }
  ],
  summary: { title: 'Your own domain, done right', sub: 'ACM us-east-1 · alias · Route 53 · TLS · headers', text: `<p>Request an ACM certificate in us-east-1 with DNS validation, add the name as an alternate domain name, point Route 53 A/AAAA alias records at the distribution, redirect HTTP to HTTPS, require TLSv1.2_2021, and attach a response headers policy with HSTS and friends.</p>` },
  quiz: [
    { q: 'Your origin is in ap-southeast-1. Where must the CloudFront certificate be?', a: ['ap-southeast-1', 'us-east-1', 'Any Region', 'In IAM only'], c: 1, why: 'CloudFront reads viewer certificates from ACM in us-east-1.', w: ['Only for regional services like ALB.', null, 'No.', 'IAM certificate storage is legacy.'] },
    { q: 'Which Route 53 record should point example.com at CloudFront?', a: ['CNAME at the apex', 'A/AAAA alias to the distribution', 'MX', 'TXT'], c: 1, why: 'CNAMEs aren\'t allowed at the apex; alias records are, and are free to query.', w: ['Not allowed at the zone apex.', null, 'For email.', 'For verification text.'] },
    { q: 'What does HSTS do?', a: ['Encrypts the origin', 'Tells browsers to use only HTTPS for the domain from now on', 'Blocks bots', 'Compresses responses'], c: 1, why: 'Strict-Transport-Security prevents downgrade to HTTP on later visits.', w: ['OAC/origin protocol does that.', null, 'WAF does that.', 'Compression is separate.'] },
    { q: 'Which viewer protocol policy suits an API used by apps?', a: ['allow-all', 'redirect-to-https', 'https-only', 'http-only'], c: 2, why: 'API clients may not follow redirects with bodies; rejecting HTTP outright is clearer and safer.', w: ['Allows plain HTTP.', 'Fine for websites.', null, 'Doesn\'t exist for viewers.'] }
  ],
  challenge: {
    requests: [{ t: 0, path: '/', host: 'files.example.com' }, { t: 5, path: '/', host: 'files.example.com', scheme: 'http' }, { t: 10, path: '/', host: 'www.example.com' }],
    task: 'Adding files.example.com fails because the certificate is in ap-southeast-1. Use the us-east-1 certificate arn:aws:acm:us-east-1:123456789012:certificate/1f2e3d4c-5b6a-7980-a1b2-c3d4e5f60718, set minTLS TLSv1.2_2021, redirect HTTP to HTTPS and add HSTS (responseHeaders.hsts). Expected: 200, 301, 403 (www is not an alias); no MEDIUM+ findings.',
    starter: `{
  "aliases": ["files.example.com"],
  "certificate": "arn:aws:acm:ap-southeast-1:123456789012:certificate/9a8b7c6d-5e4f-3a2b-1c0d-e9f8a7b6c5d4",
  "minTLS": "TLSv1",
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultRootObject": "index.html",
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "allow-all",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`,
    hint: `{
  "aliases": ["files.example.com"],
  "certificate": "arn:aws:acm:us-east-1:123456789012:certificate/1f2e3d4c-5b6a-7980-a1b2-c3d4e5f60718",
  "minTLS": "TLSv1.2_2021",
  "responseHeaders": { "hsts": true, "contentTypeOptions": true, "frameOptions": "SAMEORIGIN", "referrerPolicy": "strict-origin-when-cross-origin" },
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
`,
    check: r => { const e = CF.expect(r, [200, 301, 403]); if (e !== true) return e; if (!CF.reqs(r)[0].hsts) return 'add HSTS: "responseHeaders": {"hsts": true}';
      const m = CF.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `Your site is secure in transit. Last CloudFront lesson: controlling <b>who</b> can get content: signed URLs, geo restriction and AWS WAF.`,
  cheat: [['aws acm request-certificate --region us-east-1 --validation-method DNS', 'cert'], ['Aliases: ["files.example.com"]', 'CNAME'], ['Route 53 A/AAAA alias → Z2FDTNDATAQYW2', 'DNS'], ['ViewerProtocolPolicy: redirect-to-https', 'HTTP → HTTPS'], ['MinimumProtocolVersion: TLSv1.2_2021', 'modern TLS'], ['Managed-SecurityHeadersPolicy', 'HSTS & co']]
});

/* ============ 14 SIGNED URLS, GEO, WAF ============ */
LESSONS.push({
  id: 'edge-security', num: 14, cat: 'cdn', layer: 5, mins: 17, lab: 'cdn',
  title: 'Signed URLs, Geo Blocking & WAF', short: 'Decide who gets in, at the edge',
  overview: `<p>CloudFront can enforce access <b>before</b> anything reaches your origin. <b>Signed URLs</b> and <b>signed cookies</b> restrict paths to people your app authorised (premium videos, invoices). <b>Geo restriction</b> allows or blocks whole countries (licensing). <b>AWS WAF</b> inspects requests and blocks SQL injection, XSS, bad bots and floods with managed and rate-based rules.</p>`,
  hook: `<b>"Stop it at the edge, not at the origin."</b>`,
  why: `Protecting paid or private content and absorbing attacks are core Cloud Security responsibilities. WAF managed rules and rate limiting are standard in every production checklist.`,
  scene: EDGESEC_SCENE,
  steps: [
    { t: 'Signed URLs and cookies', sub: 'Your app vouches for the viewer',
      body: `<p>Create an RSA or ECDSA key pair, upload the public key and put it in a <b>key group</b>, and mark a behavior (<code>/premium/*</code>) as <b>restricted to the key group</b>. Your backend signs a <b>policy</b> (URL + expiry, optionally IP range) with the private key, kept in Secrets Manager. Signed URLs suit one file; signed cookies suit many (a whole video stream's segments).</p>`,
      analogy: `A <b>concert wristband</b> issued at the box office: the gate staff check it, not the ticket database.`,
      hook: `<b>Key group + private key in Secrets Manager.</b>`,
      words: ['signed URL', 'signed cookies', 'key group', 'public key', 'canned policy', 'custom policy'],
      flow: { from: 'good', to: 'cf', label: 'SIGNED', detail: ['Expires · Signature · Key-Pair-Id'], color: 'green' }, focus: ['good', 'cf', 's3'],
      cmds: [{ c: 'aws cloudfront sign --url https://files.example.com/premium/video.mp4 --key-pair-id K2JCJMDEHXQW5F \\\n  --private-key file://cf_private.pem --date-less-than 2026-12-01T00:00:00Z | cut -c1-110', o: 'https://files.example.com/premium/video.mp4?Expires=1764547200&Signature=Qm9vdC5kZXYgaXMgY29vbA…&Key-Pair-Id=K2JCJ', k: 'cli' }] },
    { t: 'What failure looks like', sub: 'Missing, expired, tampered',
      body: `<p>No signature on a restricted path: <code>403 MissingKey</code>. Past the <code>Expires</code> time: <code>403 AccessDenied</code>. Changing the URL or expiry breaks the signature. Signed URLs are bearer tokens, so keep lifetimes short (minutes for downloads, hours for streaming) and serve them only over HTTPS.</p>`,
      analogy: `A wristband from <b>last night's</b> show doesn't get you in tonight.`,
      hook: `<b>Short expiry. Bearer token.</b>`,
      words: ['MissingKey', 'expired signature', 'bearer token', 'Expires'],
      flow: { from: 'cf', to: 'good', label: '403', detail: ['expired'], color: 'red' }, focus: ['cf', 'good'],
      cmds: [{ c: 'curl -s https://files.example.com/premium/video.mp4 | head -c 200', o: '<?xml version="1.0" encoding="UTF-8"?><Error><Code>MissingKey</Code><Message>Missing Key-Pair-Id query parameter or cookie value</Message></Error>', k: 'err' }] },
    { t: 'Geo restriction', sub: 'Country allow or block lists',
      body: `<p>Set an <b>allow list</b> (only these countries) or a <b>block list</b> for the whole distribution, based on the viewer IP's country. Blocked viewers get 403 (customise the page with an error response). For per-path or per-country logic, use WAF's geo match statements or a CloudFront Function with the <code>CloudFront-Viewer-Country</code> header.</p>`,
      analogy: `A <b>regional release</b>: the film is licensed only in some countries.`,
      hook: `<b>Licensing → geo allow list.</b>`,
      words: ['geo restriction', 'allow list', 'block list', 'CloudFront-Viewer-Country', 'licensing'],
      flow: { from: 'good', to: 'geo', label: 'COUNTRY', detail: ['PH ✓'], color: 'teal' }, focus: ['good', 'geo'],
      cmds: [{ c: 'aws cloudfront get-distribution-config --id E2QWRUHAPOMQZL --query "DistributionConfig.Restrictions.GeoRestriction"', o: '{\n    "RestrictionType": "whitelist",\n    "Quantity": 3,\n    "Items": [ "AU", "PH", "SG" ]\n}', k: 'cli' }] },
    { t: 'AWS WAF', sub: 'Managed rules and rate limits',
      body: `<p>Create a <b>web ACL</b> in us-east-1 (scope CLOUDFRONT) and associate it with the distribution. Start with AWS <b>managed rule groups</b>: Core rule set (XSS, bad inputs), SQL database, Known bad inputs, Amazon IP reputation. Add a <b>rate-based rule</b> (e.g. 2,000 requests per 5 minutes per IP) to slow brute force and scraping, and Bot Control if needed. Run new rules in <b>Count</b> mode first.</p>`,
      analogy: `A <b>bouncer</b> with a list of known troublemakers and a clicker counting how often each person comes back.`,
      hook: `<b>Managed rules + rate rule, Count before Block.</b>`,
      words: ['web ACL', 'managed rule group', 'AWSManagedRulesCommonRuleSet', 'SQLi', 'rate-based rule', 'Count mode'],
      flow: { from: 'bad', to: 'waf', label: 'BLOCK', detail: ['SQLi · flood'], color: 'red' }, focus: ['bad', 'waf'],
      cmds: [{ c: 'curl -s -o /dev/null -w "%{http_code}\\n" "https://files.example.com/api/invoices?id=1%27%20OR%201=1--"', o: '403', k: 'http' }, { c: 'aws wafv2 get-sampled-requests --scope CLOUDFRONT --region us-east-1 --web-acl-arn "$ACL" --rule-metric-name AWS-AWSManagedRulesSQLiRuleSet --time-window StartTime=2026-11-30T08:00Z,EndTime=2026-11-30T09:00Z --max-items 1 --query "SampledRequests[0].[Action,Request.URI]" --output text', o: 'BLOCK\t/api/invoices', k: 'cli' }] },
    { t: 'Layers together', sub: 'Order of checks at the edge',
      body: `<p>At the edge, a request is checked by <b>WAF</b> (and geo rules), then the <b>viewer protocol</b> policy, then <b>signed URL</b> requirements, then the cache; only a miss reaches the origin, where <b>OAC</b> and the bucket policy apply. AWS <b>Shield Standard</b> protects every distribution against network-layer DDoS at no cost; Shield Advanced adds response teams and cost protection.</p>`,
      analogy: `Passport control, then the ticket check, then the gate, then the seat.`,
      hook: `<b>WAF → protocol → signature → cache → origin.</b>`,
      words: ['defence in depth', 'Shield Standard', 'Shield Advanced', 'request flow'],
      flow: { from: 'cf', to: 's3', label: 'MISS ONLY', detail: ['OAC'], color: 'amber' }, focus: ['geo', 'waf', 'cf', 's3'],
      cmds: [{ c: 'aws cloudfront get-distribution-config --id E2QWRUHAPOMQZL --query "DistributionConfig.WebACLId"', o: '"arn:aws:wafv2:us-east-1:123456789012:global/webacl/raul-edge/8c2b4f1e-7d6a-4b3c-9e8f-1a2b3c4d5e6f"', k: 'cli' }] }
  ],
  summary: { title: 'You control who gets in', sub: 'signed URLs · geo · WAF · Shield', text: `<p>Restricted behaviors accept only URLs or cookies signed by your key group, with short expiry. Geo restriction enforces licensing by country. AWS WAF blocks injection, bad reputation IPs and floods with managed and rate-based rules. Together with OAC, nothing reaches your origin without passing every layer.</p>` },
  quiz: [
    { q: 'Where should the private key for CloudFront signed URLs live?', a: ['In the S3 bucket', 'In your backend\'s secret store (e.g. Secrets Manager)', 'In the browser', 'In the URL'], c: 1, why: 'Only the trusted signer should hold it; CloudFront holds the public key in a key group.', w: ['Anyone with bucket access could steal it.', null, 'Then anyone could sign.', 'The URL carries only the signature.'] },
    { q: 'Signed URLs vs signed cookies: which fits an HLS video with hundreds of segment files?', a: ['Signed URL per segment', 'Signed cookies covering /premium/*', 'Neither', 'Geo restriction'], c: 1, why: 'Cookies authorise many files without rewriting every URL.', w: ['Possible but painful.', null, 'Both work; cookies fit better.', 'That limits countries, not users.'] },
    { q: 'Which WAF rule slows a login brute-force attack from one IP?', a: ['Geo match', 'Rate-based rule', 'Size constraint', 'Managed IP reputation only'], c: 1, why: 'Rate-based rules block IPs exceeding a request rate.', w: ['Country isn\'t the problem.', null, 'Unrelated.', 'Helps only for known bad IPs.'] },
    { q: 'Why run new WAF rules in Count mode first?', a: ['It\'s cheaper', 'To see what would be blocked without breaking real users', 'Count mode is faster', 'Required by AWS'], c: 1, why: 'Observe false positives, then switch to Block.', w: ['Same cost.', null, 'No.', 'Optional but wise.'] }
  ],
  challenge: {
    requests: [
      { t: 10, path: '/premium/video.mp4', signed: true, expires: 3600, country: 'PH' },
      { t: 20, path: '/premium/video.mp4', country: 'PH' },
      { t: 200, path: '/premium/video.mp4', signed: true, expires: 100, country: 'SG' },
      { t: 30, path: '/images/logo.png', country: 'US' },
      { t: 40, path: '/images/logo.png', query: "id=1' OR 1=1--", attack: 'SQLi', country: 'PH' },
      { t: 50, path: '/images/logo.png', burst: 5000, country: 'AU' },
      { t: 60, path: '/images/logo.png', country: 'PH' }
    ],
    task: 'Premium videos are open to everyone, everywhere. Require signed URLs for /premium/* (key group raul-signers), allow only PH, SG and AU, and attach WAF with managed rules and a rate limit of 2000. Expected: 200, 403 (unsigned), 403 (expired), 403 (US), 403 (SQLi), 403 (flood), 200.',
    starter: `{
  "aliases": ["files.example.com"],
  "certificate": "arn:aws:acm:us-east-1:123456789012:certificate/1f2e3d4c-5b6a-7980-a1b2-c3d4e5f60718",
  "minTLS": "TLSv1.2_2021",
  "responseHeaders": { "hsts": true },
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`,
    hint: `{
  "aliases": ["files.example.com"],
  "certificate": "arn:aws:acm:us-east-1:123456789012:certificate/1f2e3d4c-5b6a-7980-a1b2-c3d4e5f60718",
  "minTLS": "TLSv1.2_2021",
  "responseHeaders": { "hsts": true },
  "signedUrls": { "paths": ["/premium/*"], "keyGroup": "raul-signers" },
  "geo": { "type": "allow", "countries": ["PH", "SG", "AU"] },
  "waf": { "managedRules": true, "rateLimit": 2000 },
  "origins": {
    "files": { "domain": "raul-files.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultBehavior": {
    "origin": "files",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`,
    check: r => { const e = CF.expect(r, [200, 403, 403, 403, 403, 403, 200]); if (e !== true) return e; const m = CF.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `You've covered every CloudFront building block. Next: making it <b>fast and cheap</b> at scale.`,
  cheat: [['aws cloudfront create-public-key / create-key-group', 'signers'], ['TrustedKeyGroups on /premium/*', 'restrict a path'], ['aws cloudfront sign --url … --date-less-than …', 'sign a URL'], ['GeoRestriction whitelist PH SG AU', 'licensing'], ['wafv2 web ACL (scope CLOUDFRONT, us-east-1)', 'WAF'], ['rate-based rule 2000 / 5 min', 'flood control']]
});

window.S3_SCENE = { type: 'graph', nodes: [
  { id: 'app', x: 80, y: 250, icon: 'laptop', label: 'App / CLI', sub: 'PUT · GET · LIST' },
  { id: 'api', x: 300, y: 250, icon: 'api', label: 'S3 API', sub: 'HTTPS endpoint' },
  { id: 'bucket', x: 530, y: 250, icon: 'bucket', label: 'raul-files', sub: 'bucket (one Region)' },
  { id: 'obj', x: 760, y: 110, icon: 'file', label: 'Object', sub: 'key + data + metadata' },
  { id: 'az', x: 760, y: 250, icon: 'server', label: '≥3 AZs', sub: '11 nines durability' },
  { id: 'cls', x: 760, y: 390, icon: 'disk', label: 'Storage class', sub: 'Standard · IA · Glacier' }
], edges: [{ a: 'app', b: 'api' }, { a: 'api', b: 'bucket' }, { a: 'bucket', b: 'obj' }, { a: 'bucket', b: 'az' }, { a: 'bucket', b: 'cls' }] };
window.UPLOAD_SCENE = { type: 'graph', nodes: [
  { id: 'browser', x: 80, y: 250, icon: 'screen', label: 'Browser', sub: 'files.example.com' },
  { id: 'api', x: 300, y: 110, icon: 'lambda', label: 'API (Lambda)', sub: 'checks the user' },
  { id: 'role', x: 300, y: 390, icon: 'key', label: 'role/uploader', sub: 'signs the URL' },
  { id: 'url', x: 530, y: 250, icon: 'lock', label: 'Presigned URL', sub: 'expires in 5 min' },
  { id: 'cors', x: 760, y: 110, icon: 'shield', label: 'CORS rules', sub: 'allowed origins' },
  { id: 'bucket', x: 760, y: 390, icon: 'bucket', label: 'raul-files', sub: 'uploads/' }
], edges: [{ a: 'browser', b: 'api' }, { a: 'api', b: 'role' }, { a: 'role', b: 'url' }, { a: 'api', b: 'url' }, { a: 'browser', b: 'url' }, { a: 'url', b: 'cors' }, { a: 'url', b: 'bucket' }, { a: 'cors', b: 'bucket' }] };
window.SEC_SCENE = { type: 'graph', nodes: [
  { id: 'net', x: 80, y: 250, icon: 'globe', label: 'Internet', sub: 'anyone' },
  { id: 'bpa', x: 300, y: 110, icon: 'firewall', label: 'Block Public Access', sub: 'account + bucket' },
  { id: 'pol', x: 300, y: 390, icon: 'file', label: 'Bucket policy', sub: 'Deny http · require KMS' },
  { id: 'bucket', x: 530, y: 250, icon: 'bucket', label: 'raul-files', sub: 'private' },
  { id: 'kms', x: 760, y: 110, icon: 'vault', label: 'KMS key', sub: 'SSE-KMS' },
  { id: 'ver', x: 760, y: 250, icon: 'clock', label: 'Versioning', sub: 'undo deletes' },
  { id: 'log', x: 760, y: 390, icon: 'log', label: 'CloudTrail', sub: 'data events' }
], edges: [{ a: 'net', b: 'bpa' }, { a: 'net', b: 'pol' }, { a: 'bpa', b: 'bucket' }, { a: 'pol', b: 'bucket' }, { a: 'bucket', b: 'kms' }, { a: 'bucket', b: 'ver' }, { a: 'bucket', b: 'log' }] };
window.LIFE_SCENE = { type: 'graph', nodes: [
  { id: 'new', x: 80, y: 250, icon: 'file', label: 'New object', sub: 'S3 Standard' },
  { id: 'ia', x: 300, y: 110, icon: 'disk', label: 'Standard-IA', sub: 'after 30 days' },
  { id: 'gl', x: 530, y: 110, icon: 'disk', label: 'Glacier', sub: 'after 90 days' },
  { id: 'exp', x: 760, y: 110, icon: 'bug', label: 'Expire', sub: 'after 365 days' },
  { id: 'ver', x: 300, y: 390, icon: 'clock', label: 'Old versions', sub: 'noncurrent' },
  { id: 'dr', x: 760, y: 390, icon: 'cloud', label: 'DR bucket', sub: 'ap-southeast-2' },
  { id: 'rule', x: 530, y: 390, icon: 'gear', label: 'Lifecycle + CRR', sub: 'rules run daily' }
], edges: [{ a: 'new', b: 'ia' }, { a: 'ia', b: 'gl' }, { a: 'gl', b: 'exp' }, { a: 'new', b: 'ver' }, { a: 'ver', b: 'rule' }, { a: 'rule', b: 'dr' }, { a: 'rule', b: 'gl' }] };
window.SITE_SCENE = { type: 'graph', nodes: [
  { id: 'user', x: 80, y: 250, icon: 'users', label: 'Visitors', sub: 'browser' },
  { id: 'web', x: 300, y: 110, icon: 'globe', label: 'S3 website endpoint', sub: 'HTTP only · public' },
  { id: 'cf', x: 300, y: 390, icon: 'cloud', label: 'CloudFront', sub: 'HTTPS · cache' },
  { id: 'oac', x: 530, y: 390, icon: 'lock', label: 'OAC', sub: 'signed requests' },
  { id: 'bucket', x: 760, y: 250, icon: 'bucket', label: 'site bucket', sub: 'index.html · assets/' }
], edges: [{ a: 'user', b: 'web' }, { a: 'user', b: 'cf' }, { a: 'web', b: 'bucket' }, { a: 'cf', b: 'oac' }, { a: 'oac', b: 'bucket' }] };
window.FS_SCENE = { type: 'graph', nodes: [
  { id: 'user', x: 80, y: 250, icon: 'user', label: 'User', sub: 'signed in (Cognito)' },
  { id: 'api', x: 270, y: 110, icon: 'lambda', label: 'api', sub: 'presigns · metadata' },
  { id: 'cf', x: 270, y: 390, icon: 'cloud', label: 'CloudFront', sub: 'downloads' },
  { id: 'bucket', x: 500, y: 250, icon: 'bucket', label: 'raul-files', sub: 'users/{id}/…' },
  { id: 'evt', x: 700, y: 110, icon: 'bell', label: 'S3 event', sub: 'ObjectCreated' },
  { id: 'thumb', x: 820, y: 250, icon: 'lambda', label: 'thumbnailer', sub: 'thumbnails/' },
  { id: 'db', x: 700, y: 390, icon: 'disk', label: 'DynamoDB', sub: 'file metadata' }
], edges: [{ a: 'user', b: 'api' }, { a: 'user', b: 'cf' }, { a: 'api', b: 'bucket' }, { a: 'cf', b: 'bucket' }, { a: 'bucket', b: 'evt' }, { a: 'evt', b: 'thumb' }, { a: 'thumb', b: 'bucket' }, { a: 'api', b: 'db' }] };
window.HTTPS_ONLY = `{
        "Sid": "DenyPlainHTTP",
        "Effect": "Deny",
        "Principal": "*",
        "Action": "s3:*",
        "Resource": ["arn:aws:s3:::raul-files", "arn:aws:s3:::raul-files/*"],
        "Condition": { "Bool": { "aws:SecureTransport": "false" } }
      }`;

/* ============ 03 S3 BASICS ============ */
LESSONS.push({
  id: 's3-basics', num: 3, cat: 's3', layer: 3, mins: 14, lab: 's3',
  title: 'S3 Fundamentals', short: 'Buckets, objects, keys and storage classes',
  overview: `<p><b>Amazon S3</b> stores <b>objects</b> (a file plus metadata) in <b>buckets</b>. There are no real folders: an object's full name is its <b>key</b>, like <code>uploads/2026/photo.jpg</code>, and the console just groups keys by <code>/</code> into "prefixes". S3 is accessed over HTTPS APIs, scales without limits, keeps data across at least three AZs, and charges for storage, requests and data transfer out.</p>`,
  hook: `<b>"A bucket of keys, not a tree of folders."</b>`,
  why: `S3 is the most used AWS service: static websites, file uploads, backups, data lakes, logs, ML datasets and Terraform state all live there. It's the origin behind most CloudFront distributions and a core topic in CCP and SAA.`,
  scene: S3_SCENE,
  steps: [
    { t: 'Buckets and objects', sub: 'Globally unique name, regional data',
      body: `<p>A <b>bucket</b> name is unique across all AWS accounts, 3–63 characters of lowercase letters, numbers, dots and hyphens. The bucket lives in one Region. Each <b>object</b> can be up to <b>5 TB</b>, and has a key, the data, system metadata (<code>Content-Type</code>, <code>ETag</code>, <code>Last-Modified</code>) and optional user metadata and tags.</p>`,
      analogy: `A bucket is a <b>warehouse</b>; each object is a <b>labelled box</b>, and the label is the key.`,
      hook: `<b>bucket + key = one object (≤ 5 TB).</b>`,
      words: ['bucket', 'object', 'key', 'metadata', 'ETag', 'Content-Type', 'tags'],
      flow: { from: 'app', to: 'bucket', label: 'PUT', detail: ['uploads/photo.jpg'], color: 'teal' }, focus: ['app', 'api', 'bucket'],
      cmds: [{ c: 'aws s3 cp photo.jpg s3://raul-files/uploads/photo.jpg', o: 'upload: ./photo.jpg to s3://raul-files/uploads/photo.jpg', k: 'cli' }, { c: 'aws s3api head-object --bucket raul-files --key uploads/photo.jpg', o: '{\n    "LastModified": "2026-11-30T09:12:44+00:00",\n    "ContentLength": 482113,\n    "ETag": "\\"9b2cf535f27731c974343645a3985328\\"",\n    "ContentType": "image/jpeg",\n    "ServerSideEncryption": "AES256"\n}', k: 'cli' }] },
    { t: 'Keys and prefixes', sub: 'Folders are an illusion',
      body: `<p>The key <code>reports/2026/q3.pdf</code> is one flat string. <code>aws s3 ls s3://raul-files/reports/</code> asks S3 for keys that <b>start with</b> <code>reports/</code>, and the <code>/</code> delimiter makes them look like folders. Prefixes matter for permissions (<code>reports/*</code> in a policy), lifecycle rules and performance: each prefix supports at least 3,500 writes and 5,500 reads per second.</p>`,
      analogy: `Like file names on <b>one long shelf</b> where some labels start with "reports/".`,
      hook: `<b>Prefix = start of the key.</b>`,
      words: ['prefix', 'delimiter', 'ListObjectsV2', 'flat namespace', 'request rate'],
      flow: { from: 'bucket', to: 'obj', label: 'LIST', detail: ['prefix=reports/'], color: 'purple' }, focus: ['bucket', 'obj'],
      cmds: [{ c: 'aws s3 ls s3://raul-files/reports/', o: '                           PRE 2025/\n2026-10-02 08:11:05     912311 q3.pdf\n2026-11-28 17:40:51     877204 q4.pdf', k: 'cli' }, { c: 'aws s3 sync ./site s3://raul-files/site/ --delete', o: 'upload: site/index.html to s3://raul-files/site/index.html\nupload: site/assets/app.3f9c2e1.js to s3://raul-files/site/assets/app.3f9c2e1.js\ndelete: s3://raul-files/site/assets/app.1a2b3c4.js', k: 'cli' }] },
    { t: 'Durability and consistency', sub: 'Eleven nines, read-after-write',
      body: `<p>S3 Standard is designed for <b>99.999999999% durability</b> (store 10 million objects, expect to lose one every 10,000 years) and 99.99% availability. Since 2020, S3 is <b>strongly consistent</b>: after a successful PUT, every GET and LIST sees the new data. Durability is not a backup, though: a delete or overwrite by you is also durable. That's what versioning is for.</p>`,
      analogy: `S3 never <b>loses</b> your box; it will faithfully <b>shred</b> it if you tell it to.`,
      hook: `<b>Durable ≠ protected from you.</b>`,
      words: ['durability', 'availability', '11 nines', 'strong consistency', 'read-after-write'],
      flow: { from: 'bucket', to: 'az', label: 'REPLICATE', detail: ['≥ 3 AZs'], color: 'green' }, focus: ['bucket', 'az'],
      cmds: [{ c: 'aws s3 cp s3://raul-files/uploads/photo.jpg - | wc -c', o: '482113', k: 'cli' }] },
    { t: 'Storage classes', sub: 'Pay for how often you read',
      body: `<p><b>Standard</b> for hot data. <b>Intelligent-Tiering</b> moves objects between tiers automatically for a small monitoring fee. <b>Standard-IA</b> and <b>One Zone-IA</b> are cheaper to store but charge per GB retrieved and bill at least 30 days. <b>Glacier Instant Retrieval</b>, <b>Glacier Flexible Retrieval</b> (minutes to hours) and <b>Glacier Deep Archive</b> (hours, cheapest) are for archives.</p>`,
      analogy: `<b>Desk drawer, filing cabinet, basement, off-site vault</b>: cheaper the further away, slower to fetch.`,
      hook: `<b>Hot → Standard. Cold → IA. Archive → Glacier.</b>`,
      words: ['S3 Standard', 'Intelligent-Tiering', 'Standard-IA', 'One Zone-IA', 'Glacier Instant Retrieval', 'Deep Archive', 'retrieval fee'],
      flow: { from: 'bucket', to: 'cls', label: 'CLASS', detail: ['per object'], color: 'amber' }, focus: ['bucket', 'cls'],
      cmds: [{ c: 'aws s3 cp backup.tar.gz s3://raul-files/backups/ --storage-class DEEP_ARCHIVE', o: 'upload: ./backup.tar.gz to s3://raul-files/backups/backup.tar.gz', k: 'cli' }] },
    { t: 'Who can do what', sub: 'Each app gets its own role',
      body: `<p>A file-serving app rarely needs all of S3. Give each component a role with exactly the actions and prefixes it uses: the web app <b>uploads</b> to <code>uploads/</code> and <b>reads</b> the site files, a backup job only <b>reads</b>. <code>s3:*</code> means the app could also delete everything or change the bucket policy, a common finding in security reviews.</p>`,
      analogy: `Cleaners get the <b>supply room key</b>, not the safe.`,
      hook: `<b>One role per job, one prefix per role.</b>`,
      words: ['s3:GetObject', 's3:PutObject', 's3:DeleteObject', 's3:ListBucket', 'least privilege'],
      flow: { from: 'app', to: 'api', label: 'SIGNED', detail: ['SigV4 · role creds'], color: 'red' }, focus: ['app', 'api'],
      cmds: [{ c: 'aws s3 rm s3://raul-files/site/index.html --profile webapp', o: 'delete failed: s3://raul-files/site/index.html An error occurred (AccessDenied) when calling the DeleteObject operation: Access Denied', k: 'err' }] }
  ],
  summary: { title: 'You know how S3 stores things', sub: 'bucket · key · class · role', text: `<p>Buckets hold objects named by flat keys; prefixes group them for listing, permissions and rules. S3 is extremely durable and strongly consistent, but durability doesn't protect you from your own deletes. Pick a storage class by access pattern and give each app a narrowly scoped role.</p>` },
  quiz: [
    { q: 'What is uploads/2026/photo.jpg in S3?', a: ['A file inside two nested folders', 'A single object key; "folders" are just prefixes', 'A bucket name', 'An ARN'], c: 1, why: 'S3 has a flat namespace: the whole string is the key.', w: ['S3 has no real directories.', null, 'Bucket names can\'t contain slashes.', 'An ARN starts with arn:aws:s3:::.'] },
    { q: 'You PUT a new version of index.html and immediately GET it. What do you get?', a: ['Maybe the old one for a few minutes', 'The new one: S3 is strongly consistent', 'An error until replication finishes', '404'], c: 1, why: 'S3 has offered strong read-after-write consistency since December 2020.', w: ['That was the old eventual-consistency behaviour for overwrites.', null, 'No such error.', 'The object exists.'] },
    { q: 'Which class fits logs read once or twice a month that must be available instantly?', a: ['Glacier Deep Archive', 'Standard-IA', 'One Zone-IA for critical data', 'S3 Standard for everything'], c: 1, why: 'Infrequent access with millisecond retrieval: Standard-IA (or Intelligent-Tiering).', w: ['Retrieval takes hours.', null, 'One Zone loses data if that AZ is lost.', 'Works, but costs more.'] },
    { q: 'What is the maximum size of a single S3 object?', a: ['5 GB', '160 GB', '5 TB', 'Unlimited'], c: 2, why: '5 TB per object; a single PUT is limited to 5 GB, so larger files need multipart upload.', w: ['That\'s the single-PUT limit.', 'Not an S3 limit.', null, 'Buckets are unlimited, objects are not.'] }
  ],
  challenge: {
    requests: [
      { who: 'role/webapp', action: 's3:PutObject', key: 'uploads/photo.jpg' },
      { who: 'role/webapp', action: 's3:GetObject', key: 'site/index.html' },
      { who: 'role/webapp', action: 's3:PutObject', key: 'site/index.html' },
      { who: 'role/webapp', action: 's3:DeleteObject', key: 'uploads/photo.jpg' },
      { who: 'role/backup', action: 's3:GetObject', key: 'private/salary.csv' },
      { who: 'role/backup', action: 's3:PutObject', key: 'private/salary.csv' }
    ],
    task: 'Replace the two s3:* policies. webapp may upload to uploads/ and read site/; backup may read every object. Nothing else: no deletes, no writes to site/ or by backup. Requests 1, 2 and 5 allowed; 3, 4 and 6 denied; no MEDIUM+ findings.',
    starter: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY}
    ]
  },
  "iam": {
    "role/webapp": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": "s3:*", "Resource": "arn:aws:s3:::raul-files/*" }
      ]
    },
    "role/backup": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": "s3:*", "Resource": "arn:aws:s3:::raul-files/*" }
      ]
    }
  }
}
`,
    hint: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY}
    ]
  },
  "iam": {
    "role/webapp": {
      "Version": "2012-10-17",
      "Statement": [
        { "Sid": "Upload", "Effect": "Allow", "Action": "s3:PutObject", "Resource": "arn:aws:s3:::raul-files/uploads/*" },
        { "Sid": "ReadSite", "Effect": "Allow", "Action": "s3:GetObject", "Resource": "arn:aws:s3:::raul-files/site/*" }
      ]
    },
    "role/backup": {
      "Version": "2012-10-17",
      "Statement": [
        { "Sid": "ReadAll", "Effect": "Allow", "Action": ["s3:GetObject", "s3:ListBucket"], "Resource": ["arn:aws:s3:::raul-files", "arn:aws:s3:::raul-files/*"] }
      ]
    }
  }
}
`,
    check: r => { const e = S.expect(r, [1, 1, 0, 0, 1, 0]); if (e !== true) return e; const m = S.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `Your app can write to S3, but should every upload go through your server? Next: <b>presigned URLs</b>, multipart uploads and CORS.`,
  cheat: [['aws s3 cp f s3://b/k', 'upload'], ['aws s3 ls s3://b/prefix/', 'list'], ['aws s3 sync ./dir s3://b/p/ --delete', 'mirror a folder'], ['aws s3api head-object --bucket b --key k', 'metadata'], ['--storage-class STANDARD_IA', 'pick a class'], ['5 TB / object · 5 GB / PUT', 'limits']]
});

/* ============ 04 UPLOADS ============ */
LESSONS.push({
  id: 'uploads', num: 4, cat: 's3', layer: 3, mins: 16, lab: 's3',
  title: 'Uploads: Presigned URLs, Multipart & CORS', short: 'Let browsers talk to S3 directly',
  overview: `<p>Streaming every upload through your server wastes bandwidth and money. Instead your API checks the user and hands back a <b>presigned URL</b>: a normal S3 URL with a signature, made with your role's credentials, that allows <b>one action on one key until it expires</b>. The browser PUTs the file straight to S3. Large files use <b>multipart upload</b>, and the bucket needs a <b>CORS</b> rule so the browser is allowed to call it from your site.</p>`,
  hook: `<b>"Your API signs; the browser uploads; S3 checks."</b>`,
  why: `This is how real file servers, profile-photo uploads and document portals work at scale. Interviewers love asking how you'd let users upload 2 GB videos without overloading the backend.`,
  scene: UPLOAD_SCENE,
  steps: [
    { t: 'Presigned URLs', sub: 'A permission slip in a URL',
      body: `<p>The SDK builds a URL with <code>X-Amz-Credential</code>, <code>X-Amz-Expires</code> and <code>X-Amz-Signature</code>. Whoever holds it can do exactly what it was signed for, <b>with the signer's permissions</b>, until it expires (max 7 days with an IAM user key, and never longer than the session when signed with role credentials). Keep expiry short: minutes, not days.</p>`,
      analogy: `A <b>valet ticket</b>: anyone holding it gets that one car, today only.`,
      hook: `<b>Signer's permissions × one key × short expiry.</b>`,
      words: ['presigned URL', 'SigV4', 'X-Amz-Expires', 'X-Amz-Signature', 'generate_presigned_url'],
      flow: { from: 'role', to: 'url', label: 'SIGN', detail: ['PUT uploads/photo.jpg · 300s'], color: 'purple' }, focus: ['api', 'role', 'url'],
      cmds: [{ c: 'import boto3\ns3 = boto3.client("s3", region_name="ap-southeast-1")\nurl = s3.generate_presigned_url(\n    "put_object",\n    Params={"Bucket": "raul-files", "Key": "uploads/photo.jpg", "ContentType": "image/jpeg"},\n    ExpiresIn=300,\n)\nprint(url[:90] + "…")', o: 'https://raul-files.s3.ap-southeast-1.amazonaws.com/uploads/photo.jpg?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz…', k: 'code', f: 'presign.py' }] },
    { t: 'Uploading with the URL', sub: 'Straight from the browser',
      body: `<p>The browser sends <code>PUT</code> with the file as the body to the presigned URL. Headers you signed (like <code>Content-Type</code>) must match exactly or S3 replies <code>SignatureDoesNotMatch</code>. After expiry: <code>AccessDenied: Request has expired</code>. For downloads, presign <code>get_object</code> the same way.</p>`,
      analogy: `The ticket only works for the <b>car described on it</b>.`,
      hook: `<b>Signed headers must match.</b>`,
      words: ['PUT', 'SignatureDoesNotMatch', 'Request has expired', 'get_object', 'Content-Type'],
      flow: { from: 'browser', to: 'url', label: 'PUT', detail: ['482 KB → S3'], color: 'teal' }, focus: ['browser', 'url', 'bucket'],
      cmds: [{ c: 'curl -s -X PUT -H "Content-Type: image/jpeg" --upload-file photo.jpg "$URL" -w "%{http_code}\\n"', o: '200', k: 'http' }, { c: 'sleep 400; curl -s -X PUT --upload-file photo.jpg "$URL"', o: '<Error><Code>AccessDenied</Code><Message>Request has expired</Message><X-Amz-Expires>300</X-Amz-Expires></Error>', k: 'err' }] },
    { t: 'Multipart upload', sub: 'Big files in parallel pieces',
      body: `<p>A single PUT is limited to 5 GB; AWS recommends multipart above ~100 MB. You <b>create</b> an upload, send <b>parts</b> (5 MB–5 GB each, up to 10,000) in parallel and retry only failed parts, then <b>complete</b> it. The CLI and SDKs do this automatically. Unfinished uploads still cost money, so add a lifecycle rule to <b>abort incomplete multipart uploads</b> after a few days.</p>`,
      analogy: `Moving house with <b>many small vans</b> instead of one giant truck: if one van breaks down, resend just that load.`,
      hook: `<b>> 100 MB → multipart. Abort leftovers.</b>`,
      words: ['CreateMultipartUpload', 'UploadPart', 'CompleteMultipartUpload', 'part size', 'AbortIncompleteMultipartUpload'],
      flow: { from: 'browser', to: 'bucket', label: 'PARTS', detail: ['1…400 in parallel'], color: 'amber' }, focus: ['browser', 'bucket'],
      cmds: [{ c: 'aws s3 cp video-2gb.mp4 s3://raul-files/uploads/ --debug 2>&1 | grep -o "UploadPart\\|CompleteMultipartUpload" | sort | uniq -c', o: '    1 CompleteMultipartUpload\n  256 UploadPart', k: 'cli' }] },
    { t: 'CORS', sub: 'Let your site call the bucket',
      body: `<p>Browsers block JavaScript on <code>https://files.example.com</code> from calling another origin (the S3 endpoint) unless that origin says yes. S3's <b>CORS configuration</b> lists allowed <b>origins</b>, <b>methods</b> and headers; the browser sends a preflight <code>OPTIONS</code> request first. CORS is not authorization: it only controls browsers. Never use <code>"*"</code> for write methods.</p>`,
      analogy: `CORS is the <b>building receptionist</b> checking which company's visitors may come up; the room key is still separate.`,
      hook: `<b>CORS = which websites, not which users.</b>`,
      words: ['CORS', 'origin', 'preflight', 'OPTIONS', 'AllowedOrigins', 'AllowedMethods'],
      flow: { from: 'url', to: 'cors', label: 'PREFLIGHT', detail: ['Origin: files.example.com'], color: 'green' }, focus: ['url', 'cors'],
      cmds: [{ c: 'aws s3api put-bucket-cors --bucket raul-files --cors-configuration \'{"CORSRules":[{"AllowedOrigins":["https://files.example.com"],"AllowedMethods":["PUT","GET"],"AllowedHeaders":["*"],"MaxAgeSeconds":3000}]}\'', o: '', k: 'cli' }, { c: '# browser console, before the CORS rule existed', o: 'Access to fetch at \'https://raul-files.s3.ap-southeast-1.amazonaws.com/uploads/photo.jpg?X-Amz…\' from origin \'https://files.example.com\' has been blocked by CORS policy: Response to preflight request doesn\'t pass access control check', k: 'err' }] },
    { t: 'Scope the signer', sub: 'The URL can never do more than its role',
      body: `<p>Because a presigned URL carries the signer's permissions, sign with a dedicated <b>uploader</b> role that may only <code>PutObject</code> (and maybe <code>GetObject</code>) under <code>uploads/</code>. Even if a user edits the key in the URL, the signature breaks; and even if your API has a bug that signs the wrong key, the role still can't touch <code>private/</code>.</p>`,
      analogy: `Even a forged ticket can't open a car the <b>valet himself has no key for</b>.`,
      hook: `<b>Least-privilege signer = blast-radius limit.</b>`,
      words: ['uploader role', 'blast radius', 'defence in depth', 'key prefix'],
      flow: { from: 'url', to: 'bucket', label: 'ONLY', detail: ['uploads/*'], color: 'red' }, focus: ['role', 'url', 'bucket'],
      cmds: [{ c: 'curl -s -X PUT --upload-file x.csv "$URL_SIGNED_FOR_private_salary"', o: '<Error><Code>AccessDenied</Code><Message>Access Denied</Message></Error>', k: 'err' }] }
  ],
  summary: { title: 'Browsers upload straight to S3', sub: 'presign · PUT · multipart · CORS', text: `<p>Your API authenticates the user and returns a short-lived presigned URL made by a narrowly scoped role. The browser uploads directly, in parts for big files, and the bucket's CORS rule allows only your site's origin. Clean up incomplete multipart uploads with a lifecycle rule.</p>` },
  quiz: [
    { q: 'Whose permissions does a presigned URL use?', a: ['The person holding the URL', 'The IAM identity that signed it', 'Anonymous', 'The bucket owner\'s root user'], c: 1, why: 'The URL acts as the signer for that one request, until it expires.', w: ['The holder needs no AWS identity at all.', null, 'It is signed, not anonymous.', 'Root is never involved.'] },
    { q: 'When should you use multipart upload?', a: ['Only for files over 5 TB', 'For files over about 100 MB, and always over 5 GB', 'Never from browsers', 'Only with Glacier'], c: 1, why: 'Single PUT tops out at 5 GB; multipart is recommended from ~100 MB for speed and resilience.', w: ['Objects can\'t exceed 5 TB.', null, 'Browsers can do multipart with presigned part URLs.', 'Unrelated to storage class.'] },
    { q: 'An upload works with curl but fails in the browser with "blocked by CORS policy". Fix?', a: ['Make the bucket public', 'Add a CORS rule allowing your site\'s origin and PUT', 'Increase the URL expiry', 'Use HTTP instead of HTTPS'], c: 1, why: 'Browsers need the bucket to allow the page\'s origin; curl doesn\'t enforce CORS.', w: ['Public access has nothing to do with CORS and is dangerous.', null, 'Expiry isn\'t the problem.', 'Never downgrade to HTTP.'] },
    { q: 'What does AllowedOrigins: ["*"] with PUT allow?', a: ['Anyone to upload without a signature', 'Any website\'s JavaScript to send PUTs to the bucket (still needing valid auth)', 'Only your website', 'Nothing'], c: 1, why: 'CORS only controls browsers; it\'s still bad practice for write methods because it widens what pages can do with leaked URLs.', w: ['Authorization still applies.', null, 'That\'s what listing your origin does.', 'It relaxes the browser check.'] }
  ],
  challenge: {
    requests: [
      { presignedBy: 'role/uploader', action: 's3:PutObject', key: 'uploads/photo.jpg', expiresIn: 300, age: 30, origin: 'https://files.example.com' },
      { presignedBy: 'role/uploader', action: 's3:PutObject', key: 'uploads/photo.jpg', expiresIn: 300, age: 900, origin: 'https://files.example.com' },
      { presignedBy: 'role/uploader', action: 's3:PutObject', key: 'private/salary.csv', expiresIn: 300, age: 10, origin: 'https://files.example.com' },
      { presignedBy: 'role/uploader', action: 's3:GetObject', key: 'uploads/photo.jpg', expiresIn: 300, age: 10, origin: 'https://files.example.com' },
      { presignedBy: 'role/uploader', action: 's3:GetObject', key: 'uploads/photo.jpg', expiresIn: 300, age: 10, origin: 'https://evil.example' },
      { who: 'anonymous', action: 's3:PutObject', key: 'uploads/hack.jpg' }
    ],
    task: 'Browser uploads from https://files.example.com fail. Add a CORS rule for exactly that origin with PUT and GET, and scope role/uploader to PutObject and GetObject under uploads/ only. Requests 1 and 4 allowed; 2 (expired), 3 (wrong prefix), 5 (other site) and 6 (anonymous) denied; no MEDIUM+ findings.',
    starter: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY}
    ]
  },
  "iam": {
    "role/uploader": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": ["s3:PutObject", "s3:GetObject"], "Resource": "arn:aws:s3:::raul-files/*" }
      ]
    }
  }
}
`,
    hint: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "cors": [
    { "origins": ["https://files.example.com"], "methods": ["PUT", "GET"], "headers": ["*"], "maxAgeSeconds": 3000 }
  ],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY}
    ]
  },
  "iam": {
    "role/uploader": {
      "Version": "2012-10-17",
      "Statement": [
        { "Sid": "UploadsOnly", "Effect": "Allow", "Action": ["s3:PutObject", "s3:GetObject"], "Resource": "arn:aws:s3:::raul-files/uploads/*" }
      ]
    }
  }
}
`,
    check: r => { const e = S.expect(r, [1, 0, 0, 1, 0, 0]); if (e !== true) return e; const m = S.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `Uploads work. Now harden the bucket itself: <b>Block Public Access, bucket policies, encryption and versioning</b>.`,
  cheat: [['s3.generate_presigned_url("put_object", Params=…, ExpiresIn=300)', 'presign (boto3)'], ['aws s3 presign s3://b/k --expires-in 300', 'presign GET (CLI)'], ['curl -X PUT --upload-file f "$URL"', 'use it'], ['aws s3api put-bucket-cors', 'CORS'], ['AbortIncompleteMultipartUpload: 7 days', 'lifecycle cleanup'], ['5 MB–5 GB parts · 10,000 max', 'multipart limits']]
});

/* ============ 05 S3 SECURITY ============ */
LESSONS.push({
  id: 's3-security', num: 5, cat: 's3', layer: 4, mins: 18, lab: 's3',
  title: 'Locking Down a Bucket', short: 'Block Public Access, policies, encryption, versioning',
  overview: `<p>Public S3 buckets have leaked voter rolls, medical records and source code. AWS now makes new buckets private, but you still need layers: <b>Block Public Access</b> as the guardrail, a <b>bucket policy</b> that denies plain HTTP and unencrypted uploads, <b>encryption</b> with SSE-S3 or a KMS key, <b>ACLs disabled</b>, <b>versioning</b> so mistakes can be undone, and <b>logging</b> so you know who did what.</p>`,
  hook: `<b>"Private by default, encrypted always, auditable forever."</b>`,
  why: `Bucket hardening is a classic Cloud Security interview topic and a CIS AWS Foundations Benchmark section. Security Hub and IAM Access Analyzer flag exactly these settings.`,
  scene: SEC_SCENE,
  steps: [
    { t: 'Block Public Access', sub: 'Four switches that overrule everything',
      body: `<p><code>BlockPublicAcls</code> and <code>IgnorePublicAcls</code> neutralise public ACLs; <code>BlockPublicPolicy</code> refuses to save a bucket policy that grants public access; <code>RestrictPublicBuckets</code> ignores public policies that already exist. Set them at the <b>account</b> level too, so a new bucket can't slip through. A statement is "public" if it allows <code>Principal: "*"</code> without a narrowing condition like <code>aws:SourceArn</code> or <code>aws:PrincipalOrgID</code>.</p>`,
      analogy: `A <b>child lock</b> on the whole house: even if someone opens a window, it won't swing open.`,
      hook: `<b>BPA on at account + bucket level.</b>`,
      words: ['Block Public Access', 'BlockPublicPolicy', 'RestrictPublicBuckets', 'account-level BPA', 'public principal'],
      flow: { from: 'net', to: 'bpa', label: 'BLOCKED', detail: ['Principal "*" refused'], color: 'red' }, focus: ['net', 'bpa'],
      cmds: [{ c: 'aws s3control put-public-access-block --account-id 123456789012 --public-access-block-configuration \\\n  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true', o: '', k: 'cli' }, { c: 'aws s3api put-bucket-policy --bucket raul-files --policy file://public-read.json', o: 'An error occurred (AccessDenied) when calling the PutBucketPolicy operation: User: arn:aws:iam::123456789012:user/raul is not authorized to perform: s3:PutBucketPolicy on resource: "arn:aws:s3:::raul-files" because public policies are blocked by the BlockPublicPolicy block public access setting.', k: 'err' }] },
    { t: 'Deny the insecure', sub: 'Bucket policies as guardrails',
      body: `<p>Explicit Deny statements in the bucket policy apply to <b>everyone</b>, admins included. Two classics: deny any request where <code>aws:SecureTransport</code> is <code>false</code> (forces HTTPS), and deny <code>s3:PutObject</code> when <code>s3:x-amz-server-side-encryption</code> is not <code>aws:kms</code> (forces your KMS key). Since Deny wins, no identity policy can override them.</p>`,
      analogy: `House rules on the <b>front door</b> that apply to every resident and guest.`,
      hook: `<b>Deny http · Deny non-KMS PUT.</b>`,
      words: ['aws:SecureTransport', 's3:x-amz-server-side-encryption', 'StringNotEquals', 'guardrail', 'explicit deny'],
      flow: { from: 'pol', to: 'bucket', label: 'DENY', detail: ['http · no KMS'], color: 'purple' }, focus: ['pol', 'bucket'],
      cmds: [{ c: '{\n  "Sid": "RequireKMS",\n  "Effect": "Deny",\n  "Principal": "*",\n  "Action": "s3:PutObject",\n  "Resource": "arn:aws:s3:::raul-files/*",\n  "Condition": {\n    "StringNotEquals": { "s3:x-amz-server-side-encryption": "aws:kms" }\n  }\n}', f: 'statement', k: 'json' }] },
    { t: 'Encryption at rest', sub: 'SSE-S3, SSE-KMS, DSSE-KMS',
      body: `<p>Every new object is encrypted with <b>SSE-S3</b> (AES-256, keys managed by S3) at no cost. <b>SSE-KMS</b> uses a KMS key you control: access to the data then also needs <code>kms:Decrypt</code> on that key, and every use is logged in CloudTrail. Turn on <b>S3 Bucket Keys</b> to cut KMS request costs. Client-side encryption is for when even AWS must never see plaintext.</p>`,
      analogy: `SSE-S3 is the <b>hotel safe</b>; SSE-KMS is a safe whose <b>key you keep and whose every opening is logged</b>.`,
      hook: `<b>KMS = second permission + audit trail.</b>`,
      words: ['SSE-S3', 'SSE-KMS', 'DSSE-KMS', 'KMS key', 'Bucket Key', 'kms:Decrypt', 'client-side encryption'],
      flow: { from: 'bucket', to: 'kms', label: 'ENCRYPT', detail: ['GenerateDataKey'], color: 'amber' }, focus: ['bucket', 'kms'],
      cmds: [{ c: 'aws s3api put-bucket-encryption --bucket raul-files --server-side-encryption-configuration \'{"Rules":[{"ApplyServerSideEncryptionByDefault":{"SSEAlgorithm":"aws:kms","KMSMasterKeyID":"alias/raul-files"},"BucketKeyEnabled":true}]}\'', o: '', k: 'cli' }] },
    { t: 'Ownership, versioning, Object Lock', sub: 'Undo and immutability',
      body: `<p>Set <b>Object Ownership</b> to <i>bucket owner enforced</i> so ACLs are disabled and only policies matter. <b>Versioning</b> keeps every version: a delete just adds a delete marker you can remove. For ransomware protection or compliance, <b>Object Lock</b> (WORM) prevents deletes for a retention period, even by root in compliance mode.</p>`,
      analogy: `Versioning is <b>track changes</b>; Object Lock is <b>writing in permanent ink</b>.`,
      hook: `<b>ACLs off · versioning on · lock what must not change.</b>`,
      words: ['Object Ownership', 'BucketOwnerEnforced', 'versioning', 'delete marker', 'Object Lock', 'MFA delete'],
      flow: { from: 'bucket', to: 'ver', label: 'VERSIONS', detail: ['v1 · v2 · delete marker'], color: 'green' }, focus: ['bucket', 'ver'],
      cmds: [{ c: 'aws s3api list-object-versions --bucket raul-files --prefix uploads/report.pdf --query "[Versions[].{Id:VersionId,Latest:IsLatest},DeleteMarkers[].VersionId]"', o: '[\n    [\n        { "Id": "3HL4kqtJvjVBH40Nrjfkd", "Latest": false },\n        { "Id": "Ttgc.KgJx2rh6jQmCqqb.", "Latest": false }\n    ],\n    [ "UIORUnfnd89493jJFJ" ]\n]', k: 'cli' }] },
    { t: 'See who did what', sub: 'Logs and analyzers',
      body: `<p><b>CloudTrail</b> records bucket-level API calls by default; enable <b>data events</b> to log GetObject/PutObject. <b>Server access logs</b> are a cheaper alternative. <b>IAM Access Analyzer for S3</b> lists buckets shared publicly or with other accounts, and <b>Amazon Macie</b> scans for personal data. <b>Security Hub</b> checks all of these against CIS and AWS best practices.</p>`,
      analogy: `CCTV at the <b>warehouse door</b> plus an inspector who walks the aisles.`,
      hook: `<b>CloudTrail data events + Access Analyzer.</b>`,
      words: ['CloudTrail data events', 'server access logs', 'IAM Access Analyzer', 'Macie', 'Security Hub'],
      flow: { from: 'bucket', to: 'log', label: 'AUDIT', detail: ['who · what · when'], color: 'teal' }, focus: ['bucket', 'log'],
      cmds: [{ c: 'aws accessanalyzer list-findings --analyzer-arn arn:aws:access-analyzer:ap-southeast-1:123456789012:analyzer/org --filter \'{"resourceType":{"eq":["AWS::S3::Bucket"]},"status":{"eq":["ACTIVE"]}}\' --query "findings[].[resource,isPublic]" --output text', o: 'arn:aws:s3:::old-marketing-site\tTrue', k: 'cli' }] }
  ],
  summary: { title: 'Your bucket has layers', sub: 'BPA · deny rules · KMS · versions · logs', text: `<p>Block Public Access stops accidental exposure; Deny statements force HTTPS and your KMS key for everyone; KMS adds a second permission and an audit trail; ACLs are off; versioning (and Object Lock where needed) makes mistakes recoverable; CloudTrail and Access Analyzer tell you what is happening.</p>` },
  quiz: [
    { q: 'BlockPublicPolicy is on and you save a policy with "Principal": "*" allowing s3:GetObject. What happens?', a: ['It is saved but ignored', 'The PutBucketPolicy call is rejected', 'Objects become public', 'Only HTTPS requests are allowed'], c: 1, why: 'BlockPublicPolicy rejects new public policies; RestrictPublicBuckets ignores existing ones.', w: ['That\'s RestrictPublicBuckets for existing policies.', null, 'BPA prevents it.', 'Unrelated.'] },
    { q: 'How do you force every upload to use your KMS key?', a: ['Allow s3:PutObject only for admins', 'Deny s3:PutObject when s3:x-amz-server-side-encryption is not aws:kms', 'Turn on versioning', 'Use CORS'], c: 1, why: 'A Deny with StringNotEquals rejects uploads that don\'t request SSE-KMS (default encryption can also set it).', w: ['Doesn\'t control encryption.', null, 'Versioning is unrelated.', 'CORS is for browsers.'] },
    { q: 'What extra protection does SSE-KMS give over SSE-S3?', a: ['Stronger AES', 'Readers also need kms:Decrypt on your key, and key use is logged', 'Free requests', 'It makes the bucket public-proof'], c: 1, why: 'Both use AES-256; KMS adds separate key permissions and CloudTrail records.', w: ['Same algorithm.', null, 'KMS requests cost money (Bucket Keys reduce it).', 'BPA does that.'] },
    { q: 'Someone deleted reports/q3.pdf in a versioned bucket. How do you recover it?', a: ['You can\'t', 'Delete the delete marker (or copy the previous version back)', 'Restore from Glacier', 'Open a support ticket'], c: 1, why: 'A delete in a versioned bucket only adds a delete marker; older versions remain.', w: ['Versioning keeps it.', null, 'Not involved.', 'You can do it yourself.'] }
  ],
  challenge: {
    requests: [
      { who: 'anonymous', action: 's3:GetObject', key: 'images/logo.png' },
      { who: 'role/app', action: 's3:PutObject', key: 'uploads/a.pdf', sse: 'aws:kms' },
      { who: 'role/app', action: 's3:PutObject', key: 'uploads/b.pdf', sse: 'AES256' },
      { who: 'role/app', action: 's3:PutObject', key: 'uploads/c.pdf' },
      { who: 'role/app', action: 's3:GetObject', key: 'uploads/report.pdf', tls: false },
      { who: 'role/app', action: 's3:GetObject', key: 'uploads/report.pdf' }
    ],
    task: 'This bucket was made public "for a quick demo". Remove the public read, turn Block Public Access on, use SSE-KMS, enable versioning (with a noncurrent-version expiry), deny plain HTTP, and deny any PutObject that does not request aws:kms. Requests 2 and 6 allowed; 1, 3, 4 and 5 denied; zero MEDIUM+ findings.',
    starter: `{
  "bucket": "raul-files",
  "blockPublicAccess": false,
  "encryption": "SSE-S3",
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      {
        "Sid": "PublicReadForDemo",
        "Effect": "Allow",
        "Principal": "*",
        "Action": "s3:GetObject",
        "Resource": "arn:aws:s3:::raul-files/*"
      }
    ]
  },
  "iam": {
    "role/app": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": ["s3:GetObject", "s3:PutObject"], "Resource": "arn:aws:s3:::raul-files/uploads/*" }
      ]
    }
  }
}
`,
    hint: `{
  "bucket": "raul-files",
  "blockPublicAccess": true,
  "encryption": "SSE-KMS",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY},
      {
        "Sid": "RequireKMS",
        "Effect": "Deny",
        "Principal": "*",
        "Action": "s3:PutObject",
        "Resource": "arn:aws:s3:::raul-files/*",
        "Condition": { "StringNotEquals": { "s3:x-amz-server-side-encryption": "aws:kms" } }
      }
    ]
  },
  "iam": {
    "role/app": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": ["s3:GetObject", "s3:PutObject"], "Resource": "arn:aws:s3:::raul-files/uploads/*" }
      ]
    }
  }
}
`,
    check: r => { const e = S.expect(r, [0, 1, 0, 0, 0, 1]); if (e !== true) return e; if (r.encryption !== 'SSE-KMS' && r.encryption !== 'DSSE-KMS') return 'set "encryption": "SSE-KMS"';
      const m = S.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `Locked down. But every version and every old log file costs money. Next: <b>lifecycle rules, storage classes and replication</b>.`,
  cheat: [['aws s3control put-public-access-block --account-id …', 'account-wide BPA'], ['"Bool": {"aws:SecureTransport": "false"} → Deny', 'HTTPS only'], ['"StringNotEquals": {"s3:x-amz-server-side-encryption": "aws:kms"} → Deny', 'force KMS'], ['aws s3api put-bucket-versioning --versioning-configuration Status=Enabled', 'versioning'], ['ObjectOwnership=BucketOwnerEnforced', 'ACLs off'], ['IAM Access Analyzer · Macie · Security Hub', 'detect exposure']]
});

/* ============ 06 LIFECYCLE ============ */
LESSONS.push({
  id: 'lifecycle', num: 6, cat: 's3', layer: 4, mins: 15, lab: 's3',
  title: 'Lifecycle, Replication & Cost', short: 'Old data gets cheaper, then disappears',
  overview: `<p>Data cools over time: today's logs are read often, last quarter's almost never. <b>Lifecycle rules</b> move objects to cheaper storage classes after N days and <b>expire</b> them when you no longer need them. With versioning on, they also clean up <b>noncurrent versions</b>. <b>Replication</b> copies new objects to another bucket, in the same or another Region, for disaster recovery or compliance.</p>`,
  hook: `<b>"Hot, then cold, then gone, automatically."</b>`,
  why: `Storage cost optimisation is a FinOps and Solutions Architect staple. A good lifecycle policy can cut an S3 bill by 70–80% without anyone touching a file.`,
  scene: LIFE_SCENE,
  steps: [
    { t: 'Transitions', sub: 'Move objects down the price ladder',
      body: `<p>A rule targets a <b>prefix</b> (or tags) and lists transitions: e.g. to <code>STANDARD_IA</code> after 30 days, to <code>GLACIER</code> after 90. S3 enforces minimums: objects must be at least <b>30 days old</b> before moving to Standard-IA or One Zone-IA, and IA/Glacier classes bill a minimum storage duration (30, 90 or 180 days), so transitioning short-lived data costs more, not less.</p>`,
      analogy: `Moving boxes from the <b>office</b> to the <b>basement</b> to the <b>off-site archive</b> on a schedule.`,
      hook: `<b>IA ≥ 30 days. Mind minimum durations.</b>`,
      words: ['lifecycle rule', 'transition', 'prefix filter', 'minimum storage duration', 'STANDARD_IA', 'GLACIER'],
      flow: { from: 'new', to: 'ia', label: 'DAY 30', detail: ['→ Standard-IA'], color: 'teal' }, focus: ['new', 'ia', 'gl'],
      cmds: [{ c: 'aws s3api put-bucket-lifecycle-configuration --bucket raul-files --lifecycle-configuration file://lifecycle.json', o: 'An error occurred (InvalidArgument) when calling the PutBucketLifecycleConfiguration operation: \'Days\' in Transition action must be greater than or equal to 30 for storageClass \'STANDARD_IA\'', k: 'err' }] },
    { t: 'Expiration', sub: 'Deleting on schedule',
      body: `<p><code>Expiration</code> deletes current objects after N days (in a versioned bucket it adds a delete marker). <code>NoncurrentVersionExpiration</code> permanently removes old versions N days after they were replaced, and <code>AbortIncompleteMultipartUpload</code> cleans abandoned uploads. Expiry must come after any transition in the same rule.</p>`,
      analogy: `A <b>shredding schedule</b> for files past their retention date.`,
      hook: `<b>Expire current, noncurrent and incomplete.</b>`,
      words: ['Expiration', 'NoncurrentVersionExpiration', 'AbortIncompleteMultipartUpload', 'retention', 'delete marker'],
      flow: { from: 'gl', to: 'exp', label: 'DAY 365', detail: ['deleted'], color: 'red' }, focus: ['gl', 'exp', 'ver'],
      cmds: [{ c: '{\n  "Rules": [{\n    "ID": "logs",\n    "Filter": { "Prefix": "logs/" },\n    "Status": "Enabled",\n    "Transitions": [\n      { "Days": 30, "StorageClass": "STANDARD_IA" },\n      { "Days": 90, "StorageClass": "GLACIER" }\n    ],\n    "Expiration": { "Days": 365 },\n    "NoncurrentVersionExpiration": { "NoncurrentDays": 30 },\n    "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 7 }\n  }]\n}', f: 'lifecycle.json', k: 'json' }] },
    { t: 'Intelligent-Tiering', sub: 'When you can\'t predict access',
      body: `<p>For data with unknown or changing access patterns (user uploads), <b>S3 Intelligent-Tiering</b> moves each object between frequent, infrequent (after 30 days) and archive-instant (after 90 days) tiers based on actual access, with no retrieval fees. You pay a small per-object monitoring fee, so it suits objects larger than 128 KB.</p>`,
      analogy: `A <b>self-organising cupboard</b> that moves things you stop using to the back shelf.`,
      hook: `<b>Unknown pattern → Intelligent-Tiering.</b>`,
      words: ['Intelligent-Tiering', 'access tiers', 'monitoring fee', 'no retrieval fee'],
      flow: { from: 'new', to: 'rule', label: 'AUTO', detail: ['per-object tiering'], color: 'purple' }, focus: ['new', 'rule'],
      cmds: [{ c: 'aws s3 cp big-video.mp4 s3://raul-files/uploads/ --storage-class INTELLIGENT_TIERING', o: 'upload: ./big-video.mp4 to s3://raul-files/uploads/big-video.mp4', k: 'cli' }] },
    { t: 'Replication', sub: 'A second copy somewhere else',
      body: `<p><b>Cross-Region Replication (CRR)</b> and <b>Same-Region Replication (SRR)</b> copy new objects asynchronously to a destination bucket. Both buckets need <b>versioning</b>, and S3 needs an <b>IAM role</b> to read the source and write the destination. Existing objects need <b>Batch Replication</b>. Use it for disaster recovery, lower latency in another Region, or keeping a copy in a separate "log archive" account.</p>`,
      analogy: `A <b>photocopy sent to a branch office</b> every time a new document is filed.`,
      hook: `<b>Replication needs versioning + a role.</b>`,
      words: ['CRR', 'SRR', 'replication role', 'Batch Replication', 'RTC', 'disaster recovery'],
      flow: { from: 'rule', to: 'dr', label: 'CRR', detail: ['→ ap-southeast-2'], color: 'amber' }, focus: ['rule', 'dr'],
      cmds: [{ c: 'aws s3api put-bucket-replication --bucket raul-files --replication-configuration file://crr.json', o: 'An error occurred (InvalidRequest) when calling the PutBucketReplication operation: Versioning must be \'Enabled\' on the bucket to apply a replication configuration', k: 'err' }] },
    { t: 'Measure the bill', sub: 'Storage Lens and Cost Explorer',
      body: `<p><b>S3 Storage Lens</b> shows bytes per bucket, prefix and class, noncurrent version bytes and incomplete multipart bytes: the usual hidden costs. <b>Storage Class Analysis</b> recommends when to transition. Remember the other line items too: requests, retrievals from IA/Glacier, and data transfer out to the internet (which CloudFront reduces).</p>`,
      analogy: `Before decluttering, <b>open every cupboard and count</b>.`,
      hook: `<b>Find noncurrent + incomplete bytes first.</b>`,
      words: ['S3 Storage Lens', 'Storage Class Analysis', 'Cost Explorer', 'noncurrent bytes', 'data transfer out'],
      flow: { from: 'ver', to: 'rule', label: 'CLEAN', detail: ['900 GB old versions'], color: 'green' }, focus: ['ver', 'rule'],
      cmds: [{ c: 'aws s3api list-object-versions --bucket raul-files --query "sum(Versions[?IsLatest==`false`].Size)"', o: '966367641600', k: 'cli' }] }
  ],
  summary: { title: 'Storage that manages itself', sub: 'transition · expire · tier · replicate', text: `<p>Lifecycle rules move objects to cheaper classes on a schedule (respecting minimum ages and durations) and delete what you no longer need, including old versions and incomplete uploads. Intelligent-Tiering handles unpredictable data. Replication keeps a versioned copy in another bucket or Region via an IAM role.</p>` },
  quiz: [
    { q: 'Why is "transition to Standard-IA after 7 days" rejected?', a: ['IA requires KMS', 'Objects must be at least 30 days old to move to Standard-IA', 'Lifecycle rules run monthly', 'IA only works with versioning'], c: 1, why: 'S3 enforces a 30-day minimum before transitioning to the IA classes.', w: ['Unrelated.', null, 'Rules are evaluated daily.', 'Unrelated.'] },
    { q: 'Versioning is on and storage keeps growing though users delete files. Why?', a: ['Deletes fail silently', 'Deleted and overwritten versions are kept as noncurrent versions', 'S3 charges for delete markers by size', 'CloudTrail logs are stored in the bucket'], c: 1, why: 'Add NoncurrentVersionExpiration to remove old versions after N days.', w: ['They succeed by adding a delete marker.', null, 'Delete markers are tiny.', 'Not by default.'] },
    { q: 'What must be true before you can configure Cross-Region Replication?', a: ['Both buckets are public', 'Versioning is enabled and S3 has a replication IAM role', 'The buckets have the same name', 'Objects use Glacier'], c: 1, why: 'Replication relies on versions and assumes a role to copy objects.', w: ['Never.', null, 'Names are globally unique, so they can\'t match.', 'Any class can be replicated.'] },
    { q: 'User uploads have unpredictable access. Best class?', a: ['Glacier Deep Archive', 'One Zone-IA', 'S3 Intelligent-Tiering', 'Always Standard'], c: 2, why: 'Intelligent-Tiering adapts per object with no retrieval fees.', w: ['Hours to retrieve.', 'Single-AZ risk and retrieval fees.', null, 'Works but often overpays.'] }
  ],
  challenge: {
    requests: [{ who: 'role/app', action: 's3:GetObject', key: 'uploads/report.pdf' }],
    dataset: [
      { key: 'logs/2026-11/', gb: 200, ageDays: 10 },
      { key: 'logs/2026-09/', gb: 300, ageDays: 70 },
      { key: 'logs/2026-03/', gb: 600, ageDays: 250 },
      { key: 'logs/2025/', gb: 1500, ageDays: 400 },
      { key: 'uploads/', gb: 400, ageDays: 120 },
      { key: 'uploads/', gb: 900, ageDays: 60, noncurrent: true }
    ],
    task: 'The bill is ≈ $89.70/month. Add lifecycle rules so logs/ move to STANDARD_IA at 30 days and GLACIER at 90, expire at 365 days, and old (noncurrent) versions expire after 30 days. Keep versioning and current uploads, and add replication to raul-files-dr in ap-southeast-2 (with a role). Get the bill under $25/month.',
    starter: `{
  "bucket": "raul-files",
  "versioning": true,
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY}
    ]
  },
  "iam": {
    "role/app": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": ["s3:GetObject", "s3:PutObject"], "Resource": "arn:aws:s3:::raul-files/uploads/*" }
      ]
    }
  }
}
`,
    hint: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [
    {
      "id": "logs",
      "prefix": "logs/",
      "transitions": [
        { "days": 30, "class": "STANDARD_IA" },
        { "days": 90, "class": "GLACIER" }
      ],
      "expireDays": 365,
      "noncurrentExpireDays": 30
    },
    { "id": "old-versions", "prefix": "", "noncurrentExpireDays": 30 }
  ],
  "replication": {
    "role": "arn:aws:iam::123456789012:role/s3-replication",
    "destBucket": "raul-files-dr",
    "region": "ap-southeast-2"
  },
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY}
    ]
  },
  "iam": {
    "role/app": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": ["s3:GetObject", "s3:PutObject"], "Resource": "arn:aws:s3:::raul-files/uploads/*" }
      ]
    }
  }
}
`,
    check: r => { if (S.why(r)) return S.why(r); const e = S.expect(r, [1]); if (e !== true) return e; if (!r.costRows) return 'no cost data';
      const row = (k, nc) => r.costRows.find(x => x.key === k && !!x.noncurrent === !!nc);
      if (row('logs/2026-11/').cls !== 'STANDARD') return 'logs younger than 30 days must stay in STANDARD';
      if (row('logs/2026-09/').cls !== 'STANDARD_IA') return 'logs between 30 and 90 days old should be in STANDARD_IA (now ' + row('logs/2026-09/').cls + ')';
      if (row('logs/2026-03/').cls !== 'GLACIER') return 'logs older than 90 days should be in GLACIER (now ' + row('logs/2026-03/').cls + ')';
      if (row('logs/2025/').cls !== 'EXPIRED') return 'logs older than 365 days should expire';
      if (row('uploads/').cls === 'EXPIRED') return 'current uploads must be kept';
      if (row('uploads/', true).cls !== 'EXPIRED') return 'old versions of uploads should expire after 30 days (noncurrentExpireDays)';
      if (!r.replication || !/raul-files-dr/.test(r.replication) || !/ap-southeast-2/.test(r.replication)) return 'add replication to raul-files-dr in ap-southeast-2';
      if (r.monthly >= 25) return `the bill is still $${r.monthly}/month`; return true; } },
  next: `S3 can also serve a website. Next: <b>static website hosting</b>, and why you should put CloudFront in front of it.`,
  cheat: [['Transitions: Days ≥ 30 for STANDARD_IA', 'lifecycle rule'], ['Expiration / NoncurrentVersionExpiration', 'delete on schedule'], ['AbortIncompleteMultipartUpload', 'hidden cost'], ['--storage-class INTELLIGENT_TIERING', 'auto tiering'], ['put-bucket-replication (versioning + role)', 'CRR / SRR'], ['S3 Storage Lens', 'find waste']]
});

/* ============ 07 STATIC WEBSITES ============ */
LESSONS.push({
  id: 'static-site', num: 7, cat: 's3', layer: 5, mins: 14, lab: 'cdn',
  title: 'Static Websites on S3', short: 'Website endpoint vs CloudFront + private bucket',
  overview: `<p>HTML, CSS, JavaScript and images need no server: S3 can host them. The old way enables <b>static website hosting</b> on a public bucket and serves it over <b>HTTP only</b>. The modern way keeps the bucket <b>private</b> and puts <b>CloudFront</b> in front with <b>Origin Access Control</b>: HTTPS, caching, a custom domain and no public bucket. This lab is your first CloudFront distribution.</p>`,
  hook: `<b>"Private bucket, public CDN."</b>`,
  why: `Portfolio sites, documentation, React/Vue single-page apps and landing pages are all hosted this way, for a few cents a month. It's also the pattern behind your GitHub Pages learning hub, done the AWS way.`,
  scene: SITE_SCENE,
  steps: [
    { t: 'The S3 website endpoint', sub: 'Simple, but public and HTTP-only',
      body: `<p>Turn on website hosting, set an <b>index document</b> (<code>index.html</code>) and an <b>error document</b>, and visit <code>http://bucket.s3-website-ap-southeast-1.amazonaws.com</code>. It needs a <b>public</b> bucket policy (so Block Public Access off) and does <b>not support HTTPS</b>. Fine for a throwaway demo; not for anything real.</p>`,
      analogy: `Putting your shop window <b>directly on the street with no door</b>.`,
      hook: `<b>Website endpoint = public + http://</b>`,
      words: ['static website hosting', 'website endpoint', 'index document', 'error document', 'public bucket'],
      flow: { from: 'user', to: 'web', label: 'HTTP', detail: ['no TLS'], color: 'red' }, focus: ['user', 'web', 'bucket'],
      cmds: [{ c: 'aws s3 website s3://raul-demo-site/ --index-document index.html --error-document error.html\ncurl -sI http://raul-demo-site.s3-website-ap-southeast-1.amazonaws.com | head -1', o: 'HTTP/1.1 200 OK', k: 'cli' }, { c: 'curl -sI https://raul-demo-site.s3-website-ap-southeast-1.amazonaws.com', o: 'curl: (7) Failed to connect to raul-demo-site.s3-website-ap-southeast-1.amazonaws.com port 443: Connection refused', k: 'err' }] },
    { t: 'CloudFront in front', sub: 'HTTPS, caching, private origin',
      body: `<p>Create a distribution with the bucket's <b>REST endpoint</b> (<code>raul-site.s3.ap-southeast-1.amazonaws.com</code>) as the origin and enable <b>OAC</b>. CloudFront signs its requests to S3; the bucket policy allows only that distribution. Visitors get HTTPS on <code>dxxxx.cloudfront.net</code> (or your domain) and files are cached at edge locations near them.</p>`,
      analogy: `A <b>shop front with staff</b> who fetch items from the locked stock room.`,
      hook: `<b>REST endpoint + OAC, never the website endpoint.</b>`,
      words: ['distribution', 'origin', 'REST endpoint', 'OAC', 'cloudfront.net'],
      flow: { from: 'cf', to: 'oac', label: 'SIGNED', detail: ['SigV4 to S3'], color: 'green' }, focus: ['user', 'cf', 'oac', 'bucket'],
      cmds: [{ c: 'curl -sI https://d1a2b3c4d5e6f7.cloudfront.net/ | grep -i "^HTTP\\|x-cache"', o: 'HTTP/2 200\nx-cache: Miss from cloudfront', k: 'http' }] },
    { t: 'Default root object', sub: 'What "/" means',
      body: `<p>With the REST endpoint, a request for <code>/</code> asks S3 for an empty key and fails with 403. Set the distribution's <b>default root object</b> to <code>index.html</code>. Note it only applies to the root: <code>/blog/</code> won't become <code>/blog/index.html</code> (use a CloudFront Function for that).</p>`,
      analogy: `Telling the receptionist: <b>"if someone just walks in, give them the brochure"</b>.`,
      hook: `<b>defaultRootObject: index.html</b>`,
      words: ['default root object', 'index.html', 'CloudFront Functions', 'URL rewrite'],
      flow: { from: 'user', to: 'cf', label: 'GET /', detail: ['→ /index.html'], color: 'teal' }, focus: ['user', 'cf'],
      cmds: [{ c: 'curl -s https://d1a2b3c4d5e6f7.cloudfront.net/ | head -3', o: '<?xml version="1.0" encoding="UTF-8"?>\n<Error><Code>AccessDenied</Code><Message>Access Denied</Message></Error>', k: 'err' }] },
    { t: 'Single-page apps', sub: 'Every route serves index.html',
      body: `<p>React or Vue routes like <code>/dashboard</code> exist only in JavaScript, so S3 has no such object and (without ListBucket) returns <b>403</b>. Add a <b>custom error response</b>: for 403 (and 404), serve <code>/index.html</code> with status <b>200</b>, and the app's router takes over. Keep its cache TTL short.</p>`,
      analogy: `Any unknown room number sends you to the <b>front desk</b>, which then walks you to the right place.`,
      hook: `<b>403/404 → /index.html (200).</b>`,
      words: ['SPA', 'client-side routing', 'custom error response', 'ErrorCachingMinTTL'],
      flow: { from: 'cf', to: 'bucket', label: '403→200', detail: ['/dashboard → index.html'], color: 'purple' }, focus: ['cf', 'bucket'],
      cmds: [{ c: 'aws cloudfront get-distribution-config --id E2QWRUHAPOMQZL --query "DistributionConfig.CustomErrorResponses.Items"', o: '[\n    {\n        "ErrorCode": 403,\n        "ResponsePagePath": "/index.html",\n        "ResponseCode": "200",\n        "ErrorCachingMinTTL": 10\n    }\n]', k: 'cli' }] },
    { t: 'Deploying', sub: 'sync, then refresh the cache',
      body: `<p>Build, then <code>aws s3 sync dist/ s3://raul-site/ --delete</code>. Give hashed assets (<code>app.3f9c2e1.js</code>) a long <code>Cache-Control</code> and <code>index.html</code> <code>no-cache</code>, so new deploys appear immediately without invalidations. HTTP visitors should be redirected: <b>viewer protocol policy</b> <code>redirect-to-https</code>.</p>`,
      analogy: `Stock the shelves, then <b>change only the sign on the door</b>.`,
      hook: `<b>Hashed assets cache forever; index.html never.</b>`,
      words: ['aws s3 sync', 'Cache-Control', 'content hash', 'redirect-to-https', 'viewer protocol policy'],
      flow: { from: 'user', to: 'cf', label: '301', detail: ['http → https'], color: 'amber' }, focus: ['user', 'cf'],
      cmds: [{ c: 'aws s3 sync dist/ s3://raul-site/ --delete --exclude index.html --cache-control "public,max-age=31536000,immutable"\naws s3 cp dist/index.html s3://raul-site/index.html --cache-control "no-cache"', o: 'upload: dist/assets/app.3f9c2e1.js to s3://raul-site/assets/app.3f9c2e1.js\nupload: dist/index.html to s3://raul-site/index.html', k: 'cli' }] }
  ],
  summary: { title: 'Your site is served properly', sub: 'private bucket · OAC · root object · SPA errors · HTTPS', text: `<p>Skip the public, HTTP-only website endpoint. A private bucket behind CloudFront with OAC gives HTTPS, caching and a custom domain. Set the default root object, map 403/404 to <code>/index.html</code> for single-page apps, redirect HTTP to HTTPS, and use hashed file names so deploys need no invalidations.</p>` },
  quiz: [
    { q: 'Why not use the S3 website endpoint for a production site?', a: ['It is slower than EC2', 'It requires a public bucket and supports only HTTP', 'It can\'t serve HTML', 'It costs more than CloudFront'], c: 1, why: 'No HTTPS and a public bucket; CloudFront + OAC fixes both.', w: ['Speed isn\'t the main issue.', null, 'It serves HTML fine.', 'Not the reason.'] },
    { q: 'https://site.example.com/ returns AccessDenied but /index.html works. Fix?', a: ['Make the bucket public', 'Set the default root object to index.html', 'Disable OAC', 'Invalidate /*'], c: 1, why: 'Without a default root object CloudFront asks S3 for the empty key.', w: ['Never needed.', null, 'That would break access completely.', 'Caching isn\'t the cause.'] },
    { q: 'Refreshing https://app.example.com/dashboard returns 403. What is the usual SPA fix?', a: ['Upload a dashboard file', 'Custom error response: 403 → /index.html with 200', 'Turn off caching', 'Use the website endpoint'], c: 1, why: 'The route exists only in the browser; serve the app shell and let the router handle it.', w: ['You\'d need one per route.', null, 'Unrelated.', 'HTTP only and public.'] },
    { q: 'Which caching setup avoids invalidations on every deploy?', a: ['Cache everything for 1 year', 'Hashed asset names with long TTLs, index.html with no-cache', 'Disable caching', 'Invalidate /* each time'], c: 1, why: 'New deploys reference new file names; only the tiny index.html is re-fetched.', w: ['Users would see an old index.html.', null, 'Loses all CDN benefit.', 'Works but slow and can cost money.'] }
  ],
  challenge: {
    requests: [{ t: 0, path: '/' }, { t: 5, path: '/dashboard' }, { t: 10, path: '/assets/app.3f9c2e1.js' }, { t: 20, path: '/assets/app.3f9c2e1.js' }, { t: 30, path: '/', scheme: 'http' }],
    task: 'This first distribution returns errors everywhere. Turn on OAC for the S3 origin, set the default root object, map 403 to /index.html with 200 for the SPA, and redirect HTTP to HTTPS. Expected: 200, 200, 200 (Miss), 200 (Hit), 301; no MEDIUM+ findings.',
    starter: `{
  "origins": {
    "site": { "domain": "raul-site.s3.ap-southeast-1.amazonaws.com" }
  },
  "defaultBehavior": {
    "origin": "site",
    "viewerProtocol": "allow-all",
    "cachePolicy": "CachingOptimized"
  }
}
`,
    hint: `{
  "origins": {
    "site": { "domain": "raul-site.s3.ap-southeast-1.amazonaws.com", "oac": true }
  },
  "defaultRootObject": "index.html",
  "errorResponses": [
    { "code": 403, "page": "/index.html", "responseCode": 200 },
    { "code": 404, "page": "/index.html", "responseCode": 200 }
  ],
  "defaultBehavior": {
    "origin": "site",
    "viewerProtocol": "redirect-to-https",
    "cachePolicy": "CachingOptimized",
    "compress": true
  }
}
`,
    check: r => { const e = CF.expect(r, [200, 200, [200, 'Miss'], [200, 'Hit'], 301]); if (e !== true) return e; const m = CF.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `Before going deeper into CloudFront, let's design a complete <b>file-server application</b>: uploads, processing, metadata and downloads.`,
  cheat: [['aws s3 website s3://b --index-document index.html', 'website endpoint (demo only)'], ['Origin: bucket.s3.<region>.amazonaws.com + OAC', 'REST origin'], ['DefaultRootObject: index.html', 'root path'], ['CustomErrorResponses 403 → /index.html 200', 'SPA'], ['ViewerProtocolPolicy: redirect-to-https', 'HTTPS'], ['--cache-control "public,max-age=31536000,immutable"', 'hashed assets']]
});

/* ============ 08 FILE SERVER ARCHITECTURE ============ */
LESSONS.push({
  id: 'file-server', num: 8, cat: 's3', layer: 4, mins: 16, lab: 's3',
  title: 'Designing a File Server on AWS', short: 'Uploads, events, metadata and per-component roles',
  overview: `<p>A real file server is more than a bucket: a user signs in (<b>Cognito</b>), an <b>API</b> (Lambda behind API Gateway) presigns uploads into <code>users/{id}/</code> and stores metadata in <b>DynamoDB</b>; an <b>S3 event</b> triggers a <b>thumbnailer</b> Lambda; downloads go through <b>CloudFront</b>. Each component gets its own IAM role with exactly the prefixes and actions it needs.</p>`,
  hook: `<b>"Each box in the diagram gets its own key."</b>`,
  why: `This is a classic system-design interview question ("design Dropbox / an image upload service") and a great portfolio project: it touches IAM, S3, Lambda, events, DynamoDB and CloudFront.`,
  scene: FS_SCENE,
  steps: [
    { t: 'The flow', sub: 'Request → presign → upload → event',
      body: `<p>1) The client asks the API for an upload URL. 2) The API checks the user's token, picks the key <code>users/{userId}/{uuid}.jpg</code>, writes a "pending" record to DynamoDB and returns a presigned PUT. 3) The browser uploads directly. 4) S3 emits <code>ObjectCreated</code> to Lambda (or EventBridge) to process the file. 5) Downloads are served via CloudFront (signed URLs for private files).</p>`,
      analogy: `A <b>post office</b>: the counter issues a prepaid label, you drop the parcel in the chute, the sorting machine takes over.`,
      hook: `<b>Control plane (API) ≠ data plane (S3).</b>`,
      words: ['presigned PUT', 'ObjectCreated', 'EventBridge', 'DynamoDB', 'Cognito', 'API Gateway'],
      flow: { from: 'user', to: 'api', label: 'ASK', detail: ['POST /uploads'], color: 'purple' }, focus: ['user', 'api', 'bucket'],
      cmds: [{ c: 'curl -s -X POST https://api.example.com/uploads -H "Authorization: Bearer $TOKEN" -d \'{"name":"photo.jpg","type":"image/jpeg"}\'', o: '{\n  "fileId": "7f3c9a2e",\n  "key": "users/u123/7f3c9a2e.jpg",\n  "uploadUrl": "https://raul-files.s3.ap-southeast-1.amazonaws.com/users/u123/7f3c9a2e.jpg?X-Amz-…",\n  "expiresIn": 300\n}', k: 'http' }] },
    { t: 'Key design', sub: 'Prefixes that match permissions',
      body: `<p>Put each tenant's files under <code>users/{userId}/</code>, generated outputs under <code>thumbnails/</code>, and never let the client choose the full key (prevents overwriting someone else's file or path tricks). Use random IDs, not original file names. With Cognito identity pools you can even scope credentials to <code>users/${'$'}{cognito-identity.amazonaws.com:sub}/*</code>.</p>`,
      analogy: `Each tenant gets their <b>own mailbox number</b>; the post office, not the sender, writes it.`,
      hook: `<b>Server picks the key. Prefix = tenant.</b>`,
      words: ['key naming', 'multi-tenant', 'policy variables', 'UUID', 'path traversal'],
      flow: { from: 'api', to: 'bucket', label: 'KEY', detail: ['users/u123/7f3c9a2e.jpg'], color: 'teal' }, focus: ['api', 'bucket'],
      cmds: [{ c: 'aws s3 ls s3://raul-files/ --recursive | head -4', o: '2026-11-30 09:12:44     482113 thumbnails/u123/7f3c9a2e.jpg\n2026-11-30 09:12:41    3812224 users/u123/7f3c9a2e.jpg\n2026-11-29 18:02:10     911022 users/u456/0b1d44c1.pdf\n2026-11-29 18:02:13      22140 thumbnails/u456/0b1d44c1.png', k: 'cli' }] },
    { t: 'Events and processing', sub: 'Lambda reacts to new objects',
      body: `<p>Configure an <b>event notification</b> on <code>users/</code> for <code>s3:ObjectCreated:*</code> to a Lambda function (or to EventBridge for fan-out). The thumbnailer reads the original and writes to <code>thumbnails/</code>; it must <b>never write to the prefix that triggers it</b>, or it will loop forever. Scan uploads for malware (e.g. GuardDuty Malware Protection for S3) before marking them "ready".</p>`,
      analogy: `A <b>motion sensor</b> on the inbox shelf that wakes up the clerk.`,
      hook: `<b>Trigger prefix ≠ output prefix.</b>`,
      words: ['event notification', 's3:ObjectCreated', 'Lambda', 'EventBridge', 'recursive loop', 'GuardDuty Malware Protection'],
      flow: { from: 'evt', to: 'thumb', label: 'INVOKE', detail: ['ObjectCreated:Put'], color: 'amber' }, focus: ['bucket', 'evt', 'thumb'],
      cmds: [{ c: 'aws logs tail /aws/lambda/thumbnailer --since 5m', o: '2026-11-30T09:12:42 START RequestId: 1c2f…\n2026-11-30T09:12:43 resized users/u123/7f3c9a2e.jpg 3812224 → 482113 bytes\n2026-11-30T09:12:43 wrote thumbnails/u123/7f3c9a2e.jpg\n2026-11-30T09:12:43 END RequestId: 1c2f…', k: 'cli' }] },
    { t: 'One role per component', sub: 'Blast radius by design',
      body: `<p><b>api</b>: <code>PutObject</code> and <code>GetObject</code> on <code>users/*</code> (to presign), DynamoDB on its table. <b>thumbnailer</b>: <code>GetObject</code> on <code>users/*</code>, <code>PutObject</code> on <code>thumbnails/*</code>, nothing else: a bug in an image library can't delete originals. No component needs <code>s3:*</code> or <code>DeleteObject</code> unless deletion is a feature.</p>`,
      analogy: `The <b>sorting machine</b> can read parcels and print labels, but it has no shredder.`,
      hook: `<b>Map every arrow in the diagram to one permission.</b>`,
      words: ['execution role', 'least privilege', 'blast radius', 'resource scoping'],
      flow: { from: 'thumb', to: 'bucket', label: 'WRITE', detail: ['thumbnails/* only'], color: 'green' }, focus: ['thumb', 'bucket'],
      cmds: [{ c: '{\n  "Statement": [\n    { "Effect": "Allow", "Action": "s3:GetObject", "Resource": "arn:aws:s3:::raul-files/users/*" },\n    { "Effect": "Allow", "Action": "s3:PutObject", "Resource": "arn:aws:s3:::raul-files/thumbnails/*" }\n  ]\n}', f: 'thumbnailer-role.json', k: 'json' }] },
    { t: 'Partners and sharing', sub: 'Avoid wide cross-account grants',
      body: `<p>Granting another account read access in the bucket policy (<code>arn:aws:iam::999988887777:root</code>) shares <i>everything</i> under that resource with every role in that account. Prefer short-lived presigned or CloudFront signed URLs per file, or <b>S3 Access Points</b> with their own narrow policies. Access Analyzer will flag the cross-account grant.</p>`,
      analogy: `Give a courier <b>one parcel</b>, not a copy of the warehouse key.`,
      hook: `<b>Share files, not buckets.</b>`,
      words: ['cross-account', 'Access Points', 'signed URL', 'external access finding'],
      flow: { from: 'cf', to: 'bucket', label: 'READ', detail: ['OAC + signed URL'], color: 'red' }, focus: ['cf', 'bucket', 'user'],
      cmds: [{ c: 'aws accessanalyzer list-findings --analyzer-arn arn:aws:access-analyzer:ap-southeast-1:123456789012:analyzer/acct --query "findings[?resourceType==\'AWS::S3::Bucket\'].[resource,principal.AWS]" --output text', o: 'arn:aws:s3:::raul-files\t999988887777', k: 'cli' }] }
  ],
  summary: { title: 'You can design a file service', sub: 'API · presign · events · roles', text: `<p>The API authenticates and presigns; the browser uploads straight to a server-chosen key under the user's prefix; events trigger processing that writes to a different prefix; metadata lives in DynamoDB; downloads go through CloudFront. Every component has a role that matches exactly its arrows in the diagram, and sharing happens per file, not per account.</p>` },
  quiz: [
    { q: 'Why must the thumbnailer write to thumbnails/ instead of users/?', a: ['Thumbnails are smaller', 'Writing to the trigger prefix would fire the event again: an infinite loop', 'S3 forbids it', 'For CloudFront caching'], c: 1, why: 'Output into the watched prefix re-triggers the function endlessly (and expensively).', w: ['Size isn\'t the reason.', null, 'S3 allows it; that\'s the danger.', 'Unrelated.'] },
    { q: 'Who should choose the S3 key for an upload?', a: ['The browser, from the file name', 'The server, e.g. users/{userId}/{uuid}', 'S3 automatically', 'The CDN'], c: 1, why: 'Server-chosen keys stop users overwriting others\' files and avoid unsafe names.', w: ['Lets users pick any path.', null, 'S3 uses whatever key you send.', 'The CDN only serves files.'] },
    { q: 'A partner needs one report. Best way to share it?', a: ['Bucket policy allowing their whole account', 'A short-lived presigned or CloudFront signed URL', 'Make the object public', 'Email them your access key'], c: 1, why: 'Per-file, time-limited access with no standing permissions.', w: ['Shares far more than needed.', null, 'Anyone could read it.', 'Never share keys.'] },
    { q: 'Which permissions does the thumbnailer need?', a: ['s3:* on the bucket', 'GetObject on users/* and PutObject on thumbnails/*', 'DeleteObject on users/*', 'PutBucketPolicy'], c: 1, why: 'Exactly what its job requires.', w: ['Far too broad.', null, 'It never deletes.', 'Never for an app.'] }
  ],
  challenge: {
    requests: [
      { who: 'role/api', action: 's3:PutObject', key: 'users/u123/photo.jpg' },
      { who: 'role/api', action: 's3:GetObject', key: 'users/u123/photo.jpg' },
      { who: 'role/thumbnailer', action: 's3:GetObject', key: 'users/u123/photo.jpg' },
      { who: 'role/thumbnailer', action: 's3:PutObject', key: 'thumbnails/u123/photo.jpg' },
      { who: 'role/thumbnailer', action: 's3:PutObject', key: 'users/u123/photo.jpg' },
      { who: 'role/thumbnailer', action: 's3:DeleteObject', key: 'users/u123/photo.jpg' },
      { who: 'arn:aws:iam::999988887777:role/partner', account: '999988887777', action: 's3:GetObject', key: 'users/u123/photo.jpg' },
      { who: 'role/api', action: 's3:GetObject', key: 'users/u123/photo.jpg', tls: false }
    ],
    task: 'Both Lambda roles have s3:* and a partner account can read every file. Scope role/api to Get/Put on users/*, role/thumbnailer to Get users/* and Put thumbnails/*, and remove the partner grant (keep DenyPlainHTTP). Requests 1–4 allowed, 5–8 denied; zero MEDIUM+ findings.',
    starter: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "objects": ["users/u123/photo.jpg"],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY},
      {
        "Sid": "PartnerRead",
        "Effect": "Allow",
        "Principal": { "AWS": "arn:aws:iam::999988887777:root" },
        "Action": "s3:GetObject",
        "Resource": "arn:aws:s3:::raul-files/*"
      }
    ]
  },
  "iam": {
    "role/api": {
      "Version": "2012-10-17",
      "Statement": [{ "Effect": "Allow", "Action": "s3:*", "Resource": "arn:aws:s3:::raul-files/*" }]
    },
    "role/thumbnailer": {
      "Version": "2012-10-17",
      "Statement": [{ "Effect": "Allow", "Action": "s3:*", "Resource": "arn:aws:s3:::raul-files/*" }]
    }
  }
}
`,
    hint: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
  "objects": ["users/u123/photo.jpg"],
  "policy": {
    "Version": "2012-10-17",
    "Statement": [
      ${HTTPS_ONLY}
    ]
  },
  "iam": {
    "role/api": {
      "Version": "2012-10-17",
      "Statement": [
        { "Sid": "UserFiles", "Effect": "Allow", "Action": ["s3:PutObject", "s3:GetObject"], "Resource": "arn:aws:s3:::raul-files/users/*" }
      ]
    },
    "role/thumbnailer": {
      "Version": "2012-10-17",
      "Statement": [
        { "Sid": "ReadOriginals", "Effect": "Allow", "Action": "s3:GetObject", "Resource": "arn:aws:s3:::raul-files/users/*" },
        { "Sid": "WriteThumbnails", "Effect": "Allow", "Action": "s3:PutObject", "Resource": "arn:aws:s3:::raul-files/thumbnails/*" }
      ]
    }
  }
}
`,
    check: r => { const e = S.expect(r, [1, 1, 1, 1, 0, 0, 0, 0]); if (e !== true) return e; const m = S.sev(r, ['MEDIUM', 'HIGH', 'CRITICAL']); if (m.length) return m[0].msg; return true; } },
  next: `The S3 side is solid. Time for the edge: <b>how a CDN works</b> and why CloudFront makes files faster and cheaper.`,
  cheat: [['users/{userId}/{uuid}.ext', 'server-chosen keys'], ['s3:ObjectCreated:* → Lambda', 'event notification'], ['trigger prefix ≠ output prefix', 'avoid loops'], ['GetObject users/* + PutObject thumbnails/*', 'thumbnailer role'], ['S3 Access Points', 'per-app access'], ['presigned / signed URLs', 'share one file']]
});

window.LESSONS = window.LESSONS || [];
/* challenge helpers (shared by every lesson file) */
window.S = {
  why: r => r.error ? 'the configuration is rejected: ' + r.error.split('\n')[0] : null,
  sev: (r, lv) => (r.findings || []).filter(f => lv.includes(f.sev)),
  // want: array of 1/0 per request → allowed / denied
  expect: (r, want) => {
    if (r.error) return 'the configuration is rejected: ' + r.error.split('\n')[0];
    for (let i = 0; i < want.length; i++) { const x = r.results[i]; if (!x) return 'missing request ' + (i + 1); const ok = x.ok && x.status > 0 && x.status < 400;
      if (!!want[i] !== ok) return `request ${i + 1} (${x.who} · ${x.action || ''} ${x.key != null ? x.key : '(bucket)'}${x.tls === false ? ' over http' : ''}${x.origin ? ' from ' + x.origin : ''}) should be ${want[i] ? 'ALLOWED' : 'DENIED'}, but: ${x.why}`; }
    return true;
  }
};
window.CF = {
  why: r => r.error ? 'the distribution is rejected: ' + r.error.split('\n')[0] : null,
  sev: (r, lv) => (r.findings || []).filter(f => lv.includes(f.sev)),
  reqs: r => r.results.filter(x => !x.invalidation),
  // want: array of expected status codes (or [status, 'Hit'|'Miss']) per viewer request
  expect: (r, want) => {
    if (r.error) return 'the distribution is rejected: ' + r.error.split('\n')[0];
    const rs = CF.reqs(r);
    for (let i = 0; i < want.length; i++) { const x = rs[i]; if (!x) return 'missing request ' + (i + 1); const [st, xc] = Array.isArray(want[i]) ? want[i] : [want[i]];
      const label = `request ${i + 1} (t=${x.t}s ${x.scheme === 'http' ? 'http://' : ''}${x.path}${x.query ? '?' + x.query : ''})`;
      if (x.status !== st) return `${label} should return ${st} but returned ${x.status}: ${x.why}`;
      if (xc && !new RegExp(xc).test(x.xcache)) return `${label} should be a cache ${xc.toUpperCase()} but was "${x.xcache}" (${x.why})`; }
    return true;
  }
};
window.ACCT = '123456789012';
window.AWS_SCENE = { type: 'graph', nodes: [
  { id: 'you', x: 80, y: 250, icon: 'laptop', label: 'You', sub: 'aws CLI / console' },
  { id: 'iam', x: 300, y: 110, icon: 'key', label: 'IAM Identity Center', sub: 'SSO · roles' },
  { id: 'acct', x: 300, y: 390, icon: 'shield', label: 'AWS account', sub: '123456789012' },
  { id: 'region', x: 530, y: 250, icon: 'globe', label: 'Region', sub: 'ap-southeast-1' },
  { id: 'aza', x: 760, y: 110, icon: 'server', label: 'AZ 1a', sub: 'data centres' },
  { id: 'azb', x: 760, y: 250, icon: 'server', label: 'AZ 1b', sub: 'data centres' },
  { id: 's3', x: 760, y: 390, icon: 'bucket', label: 'S3', sub: 'regional service' }
], edges: [{ a: 'you', b: 'iam' }, { a: 'you', b: 'acct' }, { a: 'iam', b: 'region' }, { a: 'acct', b: 'region' }, { a: 'region', b: 'aza' }, { a: 'region', b: 'azb' }, { a: 'region', b: 's3' }] };
window.IAM_SCENE = { type: 'graph', nodes: [
  { id: 'who', x: 80, y: 250, icon: 'user', label: 'Principal', sub: 'role/analyst' },
  { id: 'idp', x: 300, y: 110, icon: 'file', label: 'Identity policy', sub: 'attached to the role' },
  { id: 'scp', x: 300, y: 390, icon: 'shield', label: 'SCP / boundary', sub: 'guardrails' },
  { id: 'eval', x: 530, y: 250, icon: 'gear', label: 'Policy evaluation', sub: 'deny > allow > implicit deny' },
  { id: 'rp', x: 760, y: 110, icon: 'file', label: 'Bucket policy', sub: 'resource policy' },
  { id: 'bucket', x: 760, y: 390, icon: 'bucket', label: 'raul-files', sub: 'S3 bucket' }
], edges: [{ a: 'who', b: 'idp' }, { a: 'who', b: 'scp' }, { a: 'idp', b: 'eval' }, { a: 'scp', b: 'eval' }, { a: 'rp', b: 'eval' }, { a: 'eval', b: 'bucket' }, { a: 'rp', b: 'bucket' }] };

/* ============ 01 AWS FOUNDATIONS ============ */
LESSONS.push({
  id: 'aws-foundations', num: 1, cat: 'aws', layer: 1, mins: 12, lab: 's3',
  title: 'AWS Foundations', short: 'Regions, accounts, CLI and your first bucket',
  overview: `<p>AWS is a set of <b>services</b> (S3, EC2, CloudFront …) running in <b>Regions</b> around the world. Each Region has several <b>Availability Zones</b>: separate data centres with their own power and networking. You use the services through an <b>account</b>, with an <b>identity</b> that has permissions, from the <b>console</b>, the <b>CLI</b> or an SDK. By the end of this lesson you'll create a correctly named, private, encrypted S3 bucket.</p>`,
  hook: `<b>"Pick a Region, sign in as a role, never as root."</b>`,
  why: `Every cloud task starts here: knowing which Region you are in, which account and identity you are using, and how to name resources. The CCP exam tests Regions, AZs, edge locations and the shared responsibility model directly.`,
  scene: AWS_SCENE,
  steps: [
    { t: 'Regions and Availability Zones', sub: 'Where your resources actually live',
      body: `<p>A <b>Region</b> (e.g. <code>ap-southeast-1</code>, Singapore) is a geographic area with <b>at least three AZs</b>. An <b>Availability Zone</b> is one or more data centres, physically separate from the others but linked by fast private fibre. Most services are <b>regional</b>: an S3 bucket lives in one Region and S3 stores its objects across several AZs automatically. A few are <b>global</b> (IAM, CloudFront, Route 53).</p><p>Pick a Region by latency to your users, data-residency rules, service availability and price.</p>`,
      analogy: `A Region is a <b>city</b>; AZs are <b>separate neighbourhoods with their own power plants</b>; a flood in one doesn't stop the others.`,
      hook: `<b>Region = place. AZ = failure boundary.</b>`,
      words: ['Region', 'Availability Zone', 'ap-southeast-1', 'regional service', 'global service', 'edge location'],
      flow: { from: 'region', to: 'aza', label: 'AZs', detail: ['1a · 1b · 1c'], color: 'teal' }, focus: ['region', 'aza', 'azb'],
      cmds: [{ c: 'aws ec2 describe-availability-zones --region ap-southeast-1 --query "AvailabilityZones[].ZoneName"', o: '[\n    "ap-southeast-1a",\n    "ap-southeast-1b",\n    "ap-southeast-1c"\n]', k: 'cli' }] },
    { t: 'Accounts and the root user', sub: 'Lock it away',
      body: `<p>An <b>AWS account</b> is a billing and security boundary with a 12-digit ID. The email you signed up with is the <b>root user</b>: it can do everything, including closing the account, and IAM policies cannot restrict it. Turn on <b>MFA</b> for root, delete any root access keys, and use it only for the handful of tasks that need it. Organisations use <b>AWS Organizations</b> to run many accounts (prod, dev, security) under one bill.</p>`,
      analogy: `Root is the <b>master key to the building</b>: keep it in the safe and work with a staff badge.`,
      hook: `<b>Root: MFA on, keys off, use rarely.</b>`,
      words: ['account ID', 'root user', 'MFA', 'AWS Organizations', 'billing alarm'],
      flow: { from: 'you', to: 'acct', label: 'ROOT', detail: ['MFA · no keys'], color: 'red' }, focus: ['you', 'acct'],
      cmds: [{ c: 'aws iam get-account-summary --query "SummaryMap.{RootMFA:AccountMFAEnabled,RootKeys:AccountAccessKeysPresent}"', o: '{\n    "RootMFA": 1,\n    "RootKeys": 0\n}', k: 'cli' }] },
    { t: 'Identities: users, roles and SSO', sub: 'Short-lived credentials win',
      body: `<p>An <b>IAM user</b> has long-term credentials (a password and maybe access keys). An <b>IAM role</b> has no password: someone or something <i>assumes</i> it and gets <b>temporary credentials</b> that expire. The modern setup is <b>IAM Identity Center</b> (SSO): you sign in once and pick a role in an account. Apps on AWS (Lambda, EC2, ECS, EKS) get roles too, so there are no keys to leak.</p>`,
      analogy: `A user's access key is a <b>house key you copied</b>; a role is a <b>hotel key card</b> that stops working at checkout.`,
      hook: `<b>Prefer roles + SSO over access keys.</b>`,
      words: ['IAM user', 'IAM role', 'AssumeRole', 'temporary credentials', 'IAM Identity Center', 'access key'],
      flow: { from: 'you', to: 'iam', label: 'SSO', detail: ['role: CloudEngineer'], color: 'green' }, focus: ['you', 'iam'],
      cmds: [{ c: 'aws configure sso --profile dev\naws sso login --profile dev\naws sts get-caller-identity --profile dev', o: '{\n    "UserId": "AROAEXAMPLEID:raul",\n    "Account": "123456789012",\n    "Arn": "arn:aws:sts::123456789012:assumed-role/AWSReservedSSO_CloudEngineer_4f1e/raul"\n}', k: 'cli' }] },
    { t: 'The CLI and ARNs', sub: 'Every resource has a name tag',
      body: `<p>The <b>AWS CLI</b> calls the same APIs as the console: <code>aws &lt;service&gt; &lt;operation&gt;</code>. <code>--region</code>, <code>--profile</code>, <code>--query</code> (JMESPath) and <code>--output table</code> are the flags you'll use daily. Every resource has an <b>ARN</b>: <code>arn:partition:service:region:account:resource</code>. S3 bucket ARNs leave Region and account empty because bucket names are globally unique: <code>arn:aws:s3:::raul-files</code>.</p>`,
      analogy: `An ARN is a <b>full postal address</b>: country, city, street, house number.`,
      hook: `<b>arn:aws:s3:::bucket/key</b>`,
      words: ['AWS CLI', 'profile', '--query', 'JMESPath', 'ARN', 'globally unique'],
      flow: { from: 'you', to: 's3', label: 'API', detail: ['s3api create-bucket'], color: 'amber' }, focus: ['you', 'region', 's3'],
      cmds: [{ c: 'aws s3api create-bucket --bucket raul-files-2026 --region ap-southeast-1 \\\n  --create-bucket-configuration LocationConstraint=ap-southeast-1', o: '{\n    "Location": "http://raul-files-2026.s3.amazonaws.com/"\n}', k: 'cli' }, { c: 'aws s3api create-bucket --bucket Raul_Files --region ap-southeast-1', o: 'An error occurred (InvalidBucketName) when calling the CreateBucket operation: The specified bucket is not valid.', k: 'err' }] },
    { t: 'Shared responsibility', sub: 'AWS secures the cloud; you secure what you put in it',
      body: `<p>AWS is responsible for the hardware, data centres and the services themselves (<i>security <b>of</b> the cloud</i>). You are responsible for configuration (<i>security <b>in</b> the cloud</i>): who has access, whether a bucket is public, encryption choices, and your data. New buckets are private, encrypted with <b>SSE-S3</b> and have <b>Block Public Access</b> on by default. Most S3 data leaks are configuration mistakes, not AWS failures.</p>`,
      analogy: `The landlord fixes the <b>roof and the wiring</b>; you decide <b>who gets a key</b> to your flat.`,
      hook: `<b>Most leaks = customer misconfiguration.</b>`,
      words: ['shared responsibility', 'security of the cloud', 'security in the cloud', 'Block Public Access', 'SSE-S3'],
      flow: { from: 'acct', to: 's3', label: 'YOURS', detail: ['config · access · data'], color: 'purple' }, focus: ['acct', 's3'],
      cmds: [{ c: 'aws s3api get-public-access-block --bucket raul-files-2026', o: '{\n    "PublicAccessBlockConfiguration": {\n        "BlockPublicAcls": true,\n        "IgnorePublicAcls": true,\n        "BlockPublicPolicy": true,\n        "RestrictPublicBuckets": true\n    }\n}', k: 'cli' }] }
  ],
  summary: { title: 'You know where and as whom you are', sub: 'Region · account · role · ARN', text: `<p>Resources live in Regions made of isolated AZs. An account is a security and billing boundary whose root user stays locked away. You work through roles with temporary credentials, call APIs with the CLI, and identify resources by ARN. Security <i>in</i> the cloud, starting with bucket settings, is your job.</p>` },
  quiz: [
    { q: 'What is an Availability Zone?', a: ['A country where AWS operates', 'One or more isolated data centres inside a Region', 'A CloudFront edge location', 'An AWS account'], c: 1, why: 'AZs are isolated failure domains inside a Region, linked with low-latency networking.', w: ['That is closer to a Region.', null, 'Edge locations are separate, for CloudFront and Route 53.', 'Accounts are billing and security boundaries.'] },
    { q: 'Why does an S3 bucket ARN have no Region or account ID?', a: ['S3 is a global service', 'Bucket names are globally unique, so they need no qualifier', 'It is a mistake in the docs', 'Buckets belong to Organizations'], c: 1, why: 'arn:aws:s3:::name is enough because no two buckets share a name. The bucket itself still lives in one Region.', w: ['S3 is regional: buckets live in a Region.', null, 'It is intentional.', 'Buckets belong to an account.'] },
    { q: 'Which is the recommended way for an engineer to get AWS CLI credentials?', a: ['Root access keys', 'An IAM user access key in ~/.aws/credentials', 'IAM Identity Center (aws sso login) with a role', 'Share a team access key'], c: 2, why: 'SSO gives temporary role credentials; nothing long-lived to leak.', w: ['Never create root keys.', 'Works, but long-lived keys leak.', null, 'Shared keys destroy accountability.'] },
    { q: 'Under the shared responsibility model, who must stop a bucket from being made public by mistake?', a: ['AWS', 'The customer', 'The Region', 'Nobody, S3 is private by design'], c: 1, why: 'Configuration is the customer\'s side: keep Block Public Access on and review policies.', w: ['AWS secures the infrastructure, not your settings.', null, 'Regions don\'t make decisions.', 'Private by default, but you can change it.'] }
  ],
  challenge: {
    task: 'Your first bucket fails to create. Fix it: a valid name starting with raul-files (lowercase, digits and hyphens only), all four Block Public Access settings on (or simply true), and server-side encryption SSE-S3 or SSE-KMS. Leave no HIGH or CRITICAL findings.',
    starter: `{
  "bucket": "Raul_Files_2026",
  "blockPublicAccess": false,
  "encryption": "none"
}
`,
    hint: `{
  "bucket": "raul-files-2026",
  "blockPublicAccess": true,
  "encryption": "SSE-S3",
  "versioning": true
}
`,
    check: r => { if (S.why(r)) return S.why(r); if (!/^raul-files/.test(r.bucket)) return 'name the bucket raul-files-… (for example raul-files-2026)';
      if (Object.values(r.bpa).filter(Boolean).length < 4) return 'turn on all four Block Public Access settings ("blockPublicAccess": true)';
      const h = S.sev(r, ['HIGH', 'CRITICAL']); if (h.length) return h[0].msg; return true; } },
  next: `Before you put files in the bucket you need to know <b>who is allowed to do what</b>. Next: how IAM decides Allow or Deny.`,
  cheat: [['aws sso login --profile dev', 'temporary creds'], ['aws sts get-caller-identity', 'who am I?'], ['aws s3api create-bucket --bucket x --create-bucket-configuration LocationConstraint=ap-southeast-1', 'new bucket'], ['arn:aws:s3:::bucket/key', 'S3 ARN'], ['--query / --output table', 'filter output'], ['Root: MFA, no keys', 'account hygiene']]
});

/* ============ 02 IAM POLICY EVALUATION ============ */
LESSONS.push({
  id: 'iam-policies', num: 2, cat: 'aws', layer: 2, mins: 16, lab: 's3',
  title: 'IAM Policy Evaluation', short: 'Explicit deny > allow > implicit deny',
  overview: `<p>Every AWS API call is checked against <b>policies</b>: JSON documents that say which <b>principal</b> may perform which <b>actions</b> on which <b>resources</b>, under which <b>conditions</b>. Identity policies attach to users and roles; resource policies (like an S3 bucket policy) attach to the thing being accessed. IAM evaluates all of them together with one simple rule: an <b>explicit Deny</b> always wins, then an <b>Allow</b>, and if nothing matches the answer is <b>Deny</b>.</p>`,
  hook: `<b>"Denied unless allowed. Denied if denied anywhere."</b>`,
  why: `IAM is the heart of AWS security and the topic you said you want to specialise in. Reading a policy and predicting its result is a daily skill for Cloud, IAM and Cloud Security engineers, and the foundation for every S3 and CloudFront lesson that follows.`,
  scene: IAM_SCENE,
  steps: [
    { t: 'Anatomy of a policy', sub: 'Effect · Action · Resource · Condition',
      body: `<p>A policy has <code>"Version": "2012-10-17"</code> and a list of <b>statements</b>. Each statement has an <code>Effect</code> (Allow or Deny), one or more <code>Action</code>s like <code>s3:GetObject</code> (wildcards allowed), the <code>Resource</code> ARNs it applies to, and optional <code>Condition</code>s. Resource policies also name a <code>Principal</code>: who the statement is about.</p>`,
      analogy: `A policy line reads like a sentence: <b>"Allow (who) to (do what) on (which thing) if (condition)."</b>`,
      hook: `<b>Effect + Action + Resource (+ Principal, Condition).</b>`,
      words: ['statement', 'Effect', 'Action', 'Resource', 'Principal', 'Condition', 'Sid'],
      flow: { from: 'who', to: 'idp', label: 'ATTACHED', detail: ['s3:GetObject reports/*'], color: 'purple' }, focus: ['who', 'idp'],
      cmds: [{ c: '{\n  "Version": "2012-10-17",\n  "Statement": [{\n    "Sid": "ReadReports",\n    "Effect": "Allow",\n    "Action": "s3:GetObject",\n    "Resource": "arn:aws:s3:::raul-files/reports/*"\n  }]\n}', f: 'analyst-policy.json', k: 'json' }] },
    { t: 'Identity vs resource policies', sub: 'Two places a permission can come from',
      body: `<p><b>Identity-based</b> policies attach to a user, group or role: "what can this identity do?". <b>Resource-based</b> policies attach to a resource (S3 bucket, KMS key, SQS queue): "who can touch me?". Inside one account, an Allow in <i>either</i> is enough. For <b>cross-account</b> access you need an Allow on <i>both</i> sides: the other account's identity policy and your bucket policy.</p>`,
      analogy: `An identity policy is your <b>staff badge</b>; a resource policy is the <b>guest list at a door</b>. Visitors from another company need both.`,
      hook: `<b>Same account: either. Cross-account: both.</b>`,
      words: ['identity-based policy', 'resource-based policy', 'bucket policy', 'cross-account', 'Principal'],
      flow: { from: 'rp', to: 'eval', label: 'RESOURCE', detail: ['who can touch me'], color: 'teal' }, focus: ['idp', 'rp', 'eval'],
      cmds: [{ c: 'aws iam list-attached-role-policies --role-name analyst', o: '{\n    "AttachedPolicies": [\n        { "PolicyName": "ReadReports", "PolicyArn": "arn:aws:iam::123456789012:policy/ReadReports" }\n    ]\n}', k: 'cli' }, { c: 'aws s3api get-bucket-policy --bucket raul-files --query Policy --output text | jq .Statement[].Sid', o: '"DenyPlainHTTP"\n"AllowCloudFrontOAC"', k: 'cli' }] },
    { t: 'The evaluation order', sub: 'Deny > Allow > implicit deny',
      body: `<p>IAM gathers every applicable policy (SCPs, permission boundaries, identity policies, resource policies, session policies) and asks: is there an <b>explicit Deny</b> that matches? If yes → denied, full stop. Otherwise, is there an <b>Allow</b> (and do the guardrails like SCPs also allow it)? If yes → allowed. Otherwise → <b>implicit deny</b>. You can never "Allow" your way past a Deny.</p>`,
      analogy: `One <b>veto</b> beats any number of yes votes; silence means no.`,
      hook: `<b>Default deny. Explicit deny is final.</b>`,
      words: ['explicit deny', 'implicit deny', 'SCP', 'permission boundary', 'session policy'],
      flow: { from: 'eval', to: 'bucket', label: 'DECISION', detail: ['Deny wins'], color: 'red' }, focus: ['scp', 'eval', 'bucket'],
      cmds: [{ c: 'aws s3 rm s3://raul-files/reports/q3.pdf --profile analyst', o: 'delete failed: s3://raul-files/reports/q3.pdf An error occurred (AccessDenied) when calling the DeleteObject operation: User: arn:aws:sts::123456789012:assumed-role/analyst/raul is not authorized to perform: s3:DeleteObject on resource: "arn:aws:s3:::raul-files/reports/q3.pdf" because no identity-based policy allows the s3:DeleteObject action', k: 'err' }] },
    { t: 'Conditions', sub: 'Allow only when the context is right',
      body: `<p>Conditions compare <b>request context keys</b> to values. Common ones: <code>aws:SecureTransport</code> (was HTTPS used?), <code>aws:SourceIp</code>, <code>aws:PrincipalOrgID</code> (caller is in your Organization), <code>aws:SourceArn</code> (which AWS resource sent it), and S3 keys like <code>s3:prefix</code> (which folder a ListBucket asks for). Operators include <code>StringEquals</code>, <code>StringLike</code> (wildcards), <code>Bool</code>, <code>IpAddress</code>, <code>ArnLike</code>.</p>`,
      analogy: `The guest list says <b>"only if wearing a badge and arriving by the front door"</b>.`,
      hook: `<b>Condition = context check.</b>`,
      words: ['aws:SecureTransport', 'aws:SourceIp', 'aws:PrincipalOrgID', 's3:prefix', 'StringLike', 'Bool'],
      flow: { from: 'who', to: 'eval', label: 'CONTEXT', detail: ['TLS · IP · prefix'], color: 'amber' }, focus: ['who', 'eval'],
      cmds: [{ c: '{\n  "Sid": "ListOnlyReports",\n  "Effect": "Allow",\n  "Action": "s3:ListBucket",\n  "Resource": "arn:aws:s3:::raul-files",\n  "Condition": { "StringLike": { "s3:prefix": "reports/*" } }\n}', f: 'statement', k: 'json' }] },
    { t: 'Least privilege, verified', sub: 'Tools that check your work',
      body: `<p>Start narrow and add permissions as needed. Note that <code>s3:ListBucket</code> applies to the <b>bucket</b> ARN while object actions apply to <code>bucket/*</code>: mixing them up is the most common S3 policy bug. Use the <b>IAM policy simulator</b> to test, <b>IAM Access Analyzer</b> to find resources shared outside your account and to generate policies from CloudTrail activity, and <b>last-accessed</b> data to remove unused permissions.</p>`,
      analogy: `Give a contractor the <b>key to one room</b>, not the master key, and check later which rooms they actually used.`,
      hook: `<b>ListBucket → bucket ARN. Get/Put → bucket/*.</b>`,
      words: ['least privilege', 'policy simulator', 'IAM Access Analyzer', 'last accessed', 'bucket ARN vs object ARN'],
      flow: { from: 'eval', to: 'rp', label: 'ANALYZE', detail: ['Access Analyzer'], color: 'green' }, focus: ['eval', 'rp', 'idp'],
      cmds: [{ c: 'aws iam simulate-principal-policy --policy-source-arn arn:aws:iam::123456789012:role/analyst \\\n  --action-names s3:GetObject s3:DeleteObject \\\n  --resource-arns arn:aws:s3:::raul-files/reports/q3.pdf \\\n  --query "EvaluationResults[].[EvalActionName,EvalDecision]" --output table', o: '-------------------------------------\n|      SimulatePrincipalPolicy      |\n+-----------------+-----------------+\n|  s3:GetObject   |  allowed        |\n|  s3:DeleteObject|  implicitDeny   |\n+-----------------+-----------------+', k: 'cli' }] }
  ],
  summary: { title: 'You can predict IAM', sub: 'policies · sources · order · conditions', text: `<p>A request is allowed only if some policy allows it and no policy denies it. Identity policies describe what a principal can do; resource policies describe who can touch a resource; cross-account needs both. Conditions add context checks. Keep it least-privilege and verify with the simulator and Access Analyzer.</p>` },
  quiz: [
    { q: 'An identity policy allows s3:* on the bucket, and the bucket policy has a Deny for s3:DeleteObject. Can the role delete objects?', a: ['Yes, the Allow is broader', 'No, an explicit Deny always wins', 'Only in the same Region', 'Only via the console'], c: 1, why: 'Explicit deny overrides any allow, wherever it comes from.', w: ['Breadth doesn\'t matter.', null, 'Regions are irrelevant here.', 'Console and CLI use the same APIs.'] },
    { q: 'No policy mentions s3:PutObject for a role. What happens when it tries to upload?', a: ['Allowed by default', 'Implicitly denied', 'Allowed for 1 hour', 'It depends on the object size'], c: 1, why: 'Everything is denied unless something allows it.', w: ['AWS is default-deny.', null, 'There is no such grace period.', 'Size is irrelevant.'] },
    { q: 'A policy allows s3:ListBucket on arn:aws:s3:::raul-files/*. Why does listing still fail?', a: ['ListBucket applies to the bucket ARN, not object ARNs', 'ListBucket needs MFA', 'Bucket policies can\'t list', 'The policy version is wrong'], c: 0, why: 'List actions target the bucket itself: arn:aws:s3:::raul-files.', w: [null, 'MFA isn\'t required by default.', 'Unrelated.', 'Version doesn\'t cause this.'] },
    { q: 'Account B\'s role needs to read your bucket. What must be true?', a: ['Only your bucket policy allows it', 'Only B\'s identity policy allows it', 'Both B\'s identity policy and your bucket policy allow it', 'B must use your root user'], c: 2, why: 'Cross-account access requires an Allow on both sides.', w: ['B\'s side must also allow it.', 'Your side must also allow it.', null, 'Never share root.'] }
  ],
  challenge: {
    requests: [
      { who: 'role/analyst', action: 's3:GetObject', key: 'reports/q3.pdf' },
      { who: 'role/analyst', action: 's3:ListBucket', prefix: 'reports/' },
      { who: 'role/analyst', action: 's3:ListBucket', prefix: '' },
      { who: 'role/analyst', action: 's3:GetObject', key: 'private/salary.csv' },
      { who: 'role/analyst', action: 's3:DeleteObject', key: 'reports/q3.pdf' },
      { who: 'role/analyst', action: 's3:GetObject', key: 'reports/q3.pdf', tls: false }
    ],
    task: 'The analyst role has s3:* on everything. Rewrite its identity policy for least privilege: read objects under reports/ and list only the reports/ prefix (s3:prefix condition). Everything else must be denied, including plain-HTTP requests (keep the bucket policy). Requests 1–2 allowed, 3–6 denied, no HIGH findings.',
    starter: `{
  "bucket": "raul-files",
  "versioning": true,
  "lifecycle": [{ "prefix": "", "noncurrentExpireDays": 30 }],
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
    "role/analyst": {
      "Version": "2012-10-17",
      "Statement": [
        { "Effect": "Allow", "Action": "s3:*", "Resource": "*" }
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
    "role/analyst": {
      "Version": "2012-10-17",
      "Statement": [
        {
          "Sid": "ReadReports",
          "Effect": "Allow",
          "Action": "s3:GetObject",
          "Resource": "arn:aws:s3:::raul-files/reports/*"
        },
        {
          "Sid": "ListReportsOnly",
          "Effect": "Allow",
          "Action": "s3:ListBucket",
          "Resource": "arn:aws:s3:::raul-files",
          "Condition": { "StringLike": { "s3:prefix": "reports/*" } }
        }
      ]
    }
  }
}
`,
    check: r => { const e = S.expect(r, [1, 1, 0, 0, 0, 0]); if (e !== true) return e; const h = S.sev(r, ['HIGH', 'CRITICAL']); if (h.length) return h[0].msg; return true; } },
  next: `You can read policies. Now let's look at the service they protect most often: <b>Amazon S3</b>, AWS's object store.`,
  cheat: [['"Effect" "Action" "Resource" "Condition"', 'statement'], ['explicit Deny > Allow > implicit deny', 'evaluation'], ['arn:aws:s3:::bucket (List) vs bucket/* (Get/Put)', 'S3 ARNs'], ['"StringLike": {"s3:prefix": "reports/*"}', 'folder-only listing'], ['"Bool": {"aws:SecureTransport": "false"}', 'HTTPS only'], ['aws iam simulate-principal-policy', 'test a policy']]
});

# AWS, S3 & CloudFront Cheat Sheet

_Auto-generated from the AWS, S3 & CloudFront Explorer lessons. One master memory hook + the key commands per lesson._

## 01 · AWS Foundations

> ★ "Pick a Region, sign in as a role, never as root."

| Command | What it does |
|---|---|
| `aws sso login --profile dev` | temporary creds |
| `aws sts get-caller-identity` | who am I? |
| `aws s3api create-bucket --bucket x --create-bucket-configuration LocationConstraint=ap-southeast-1` | new bucket |
| `arn:aws:s3:::bucket/key` | S3 ARN |
| `--query / --output table` | filter output |
| `Root: MFA, no keys` | account hygiene |

**Memory hooks:**

- **Regions and Availability Zones**: Region = place. AZ = failure boundary.
- **Accounts and the root user**: Root: MFA on, keys off, use rarely.
- **Identities: users, roles and SSO**: Prefer roles + SSO over access keys.
- **The CLI and ARNs**: arn:aws:s3:::bucket/key
- **Shared responsibility**: Most leaks = customer misconfiguration.

## 02 · IAM Policy Evaluation

> ★ "Denied unless allowed. Denied if denied anywhere."

| Command | What it does |
|---|---|
| `"Effect" "Action" "Resource" "Condition"` | statement |
| `explicit Deny > Allow > implicit deny` | evaluation |
| `arn:aws:s3:::bucket (List) vs bucket/* (Get/Put)` | S3 ARNs |
| `"StringLike": {"s3:prefix": "reports/*"}` | folder-only listing |
| `"Bool": {"aws:SecureTransport": "false"}` | HTTPS only |
| `aws iam simulate-principal-policy` | test a policy |

**Memory hooks:**

- **Anatomy of a policy**: Effect + Action + Resource (+ Principal, Condition).
- **Identity vs resource policies**: Same account: either. Cross-account: both.
- **The evaluation order**: Default deny. Explicit deny is final.
- **Conditions**: Condition = context check.
- **Least privilege, verified**: ListBucket → bucket ARN. Get/Put → bucket/*.

## 03 · S3 Fundamentals

> ★ "A bucket of keys, not a tree of folders."

| Command | What it does |
|---|---|
| `aws s3 cp f s3://b/k` | upload |
| `aws s3 ls s3://b/prefix/` | list |
| `aws s3 sync ./dir s3://b/p/ --delete` | mirror a folder |
| `aws s3api head-object --bucket b --key k` | metadata |
| `--storage-class STANDARD_IA` | pick a class |
| `5 TB / object · 5 GB / PUT` | limits |

**Memory hooks:**

- **Buckets and objects**: bucket + key = one object (≤ 5 TB).
- **Keys and prefixes**: Prefix = start of the key.
- **Durability and consistency**: Durable ≠ protected from you.
- **Storage classes**: Hot → Standard. Cold → IA. Archive → Glacier.
- **Who can do what**: One role per job, one prefix per role.

## 04 · Uploads: Presigned URLs, Multipart & CORS

> ★ "Your API signs; the browser uploads; S3 checks."

| Command | What it does |
|---|---|
| `s3.generate_presigned_url("put_object", Params=…, ExpiresIn=300)` | presign (boto3) |
| `aws s3 presign s3://b/k --expires-in 300` | presign GET (CLI) |
| `curl -X PUT --upload-file f "$URL"` | use it |
| `aws s3api put-bucket-cors` | CORS |
| `AbortIncompleteMultipartUpload: 7 days` | lifecycle cleanup |
| `5 MB–5 GB parts · 10,000 max` | multipart limits |

**Memory hooks:**

- **Presigned URLs**: Signer's permissions × one key × short expiry.
- **Uploading with the URL**: Signed headers must match.
- **Multipart upload**: > 100 MB → multipart. Abort leftovers.
- **CORS**: CORS = which websites, not which users.
- **Scope the signer**: Least-privilege signer = blast-radius limit.

## 05 · Locking Down a Bucket

> ★ "Private by default, encrypted always, auditable forever."

| Command | What it does |
|---|---|
| `aws s3control put-public-access-block --account-id …` | account-wide BPA |
| `"Bool": {"aws:SecureTransport": "false"} → Deny` | HTTPS only |
| `"StringNotEquals": {"s3:x-amz-server-side-encryption": "aws:kms"} → Deny` | force KMS |
| `aws s3api put-bucket-versioning --versioning-configuration Status=Enabled` | versioning |
| `ObjectOwnership=BucketOwnerEnforced` | ACLs off |
| `IAM Access Analyzer · Macie · Security Hub` | detect exposure |

**Memory hooks:**

- **Block Public Access**: BPA on at account + bucket level.
- **Deny the insecure**: Deny http · Deny non-KMS PUT.
- **Encryption at rest**: KMS = second permission + audit trail.
- **Ownership, versioning, Object Lock**: ACLs off · versioning on · lock what must not change.
- **See who did what**: CloudTrail data events + Access Analyzer.

## 06 · Lifecycle, Replication & Cost

> ★ "Hot, then cold, then gone, automatically."

| Command | What it does |
|---|---|
| `Transitions: Days ≥ 30 for STANDARD_IA` | lifecycle rule |
| `Expiration / NoncurrentVersionExpiration` | delete on schedule |
| `AbortIncompleteMultipartUpload` | hidden cost |
| `--storage-class INTELLIGENT_TIERING` | auto tiering |
| `put-bucket-replication (versioning + role)` | CRR / SRR |
| `S3 Storage Lens` | find waste |

**Memory hooks:**

- **Transitions**: IA ≥ 30 days. Mind minimum durations.
- **Expiration**: Expire current, noncurrent and incomplete.
- **Intelligent-Tiering**: Unknown pattern → Intelligent-Tiering.
- **Replication**: Replication needs versioning + a role.
- **Measure the bill**: Find noncurrent + incomplete bytes first.

## 07 · Static Websites on S3

> ★ "Private bucket, public CDN."

| Command | What it does |
|---|---|
| `aws s3 website s3://b --index-document index.html` | website endpoint (demo only) |
| `Origin: bucket.s3.<region>.amazonaws.com + OAC` | REST origin |
| `DefaultRootObject: index.html` | root path |
| `CustomErrorResponses 403 → /index.html 200` | SPA |
| `ViewerProtocolPolicy: redirect-to-https` | HTTPS |
| `--cache-control "public,max-age=31536000,immutable"` | hashed assets |

**Memory hooks:**

- **The S3 website endpoint**: Website endpoint = public + http://
- **CloudFront in front**: REST endpoint + OAC, never the website endpoint.
- **Default root object**: defaultRootObject: index.html
- **Single-page apps**: 403/404 → /index.html (200).
- **Deploying**: Hashed assets cache forever; index.html never.

## 08 · Designing a File Server on AWS

> ★ "Each box in the diagram gets its own key."

| Command | What it does |
|---|---|
| `users/{userId}/{uuid}.ext` | server-chosen keys |
| `s3:ObjectCreated:* → Lambda` | event notification |
| `trigger prefix ≠ output prefix` | avoid loops |
| `GetObject users/* + PutObject thumbnails/*` | thumbnailer role |
| `S3 Access Points` | per-app access |
| `presigned / signed URLs` | share one file |

**Memory hooks:**

- **The flow**: Control plane (API) ≠ data plane (S3).
- **Key design**: Server picks the key. Prefix = tenant.
- **Events and processing**: Trigger prefix ≠ output prefix.
- **One role per component**: Map every arrow in the diagram to one permission.
- **Partners and sharing**: Share files, not buckets.

## 09 · How a CDN Works

> ★ "Fetch once, serve thousands, close to the user."

| Command | What it does |
|---|---|
| `x-cache / age / x-amz-cf-pop` | debug headers |
| `CacheHitRate (us-east-1 metrics)` | report card |
| `Managed-CachingOptimized` | static files |
| `Managed-CachingDisabled` | dynamic APIs |
| `"compress": true` | gzip / Brotli |
| `S3 → CloudFront transfer: $0` | cost |

**Memory hooks:**

- **Latency is distance**: Closer = fewer slow round trips.
- **Miss, then hit**: x-cache: Miss → Hit.
- **Cache hit ratio**: Static content → aim for 90%+.
- **Cache policies**: Static → CachingOptimized.
- **More than speed**: Faster · cheaper · shielded.

## 10 · Origins & Behaviors

> ★ "Path decides the origin and the caching."

| Command | What it does |
|---|---|
| `Origins: S3 (OAC) + custom (https-only)` | backends |
| `CacheBehaviors: ordered PathPattern list` | routing |
| `/api/* → CachingDisabled + AllViewerExceptHostHeader` | APIs |
| `AllowedMethods GET,HEAD for static` | read-only |
| `Origin groups` | failover |
| `same domain → no CORS` | bonus |

**Memory hooks:**

- **Origins**: S3 origin + custom origin, https-only.
- **Behaviors and precedence**: Ordered list · first match · default last.
- **Never cache private API responses**: API → CachingDisabled + origin request policy.
- **Allowed methods**: Static: GET/HEAD. API: all methods.
- **One domain, no CORS**: Same origin → no CORS.

## 11 · Cache Keys, TTLs & Invalidation

> ★ "Key decides sameness. TTL decides freshness."

| Command | What it does |
|---|---|
| `QueryStringBehavior: whitelist ["v"]` | small cache key |
| `TTL = clamp(max-age, MinTTL, MaxTTL)` | freshness |
| `aws s3 cp --cache-control "max-age=31536000,immutable"` | set headers |
| `app.<hash>.js + index.html no-cache` | deploy pattern |
| `aws cloudfront create-invalidation --paths "/index.html"` | emergency purge |
| `curl -sI … \| grep -i "age\\|cache"` | debug |

**Memory hooks:**

- **The cache key**: Allow-list query strings; never "all" for static.
- **TTL from Cache-Control**: TTL = clamp(max-age, MinTTL, MaxTTL).
- **Versioned file names**: New content → new URL.
- **Invalidations**: Invalidate for emergencies; version for deploys.
- **Debugging staleness**: curl -sI · read age + cache-control.

## 12 · Origin Access Control

> ★ "The CDN is the only door."

| Command | What it does |
|---|---|
| `create-origin-access-control … SigningBehavior=always` | OAC |
| `Principal {"Service": "cloudfront.amazonaws.com"}` | who |
| `"StringEquals": {"AWS:SourceArn": "arn:aws:cloudfront::acct:distribution/ID"}` | pin it |
| `BPA stays on` | not public |
| `KMS key policy: kms:Decrypt for CloudFront` | SSE-KMS |
| `REST endpoint, not s3-website` | origin type |

**Memory hooks:**

- **The bypass problem**: Public origin defeats edge security.
- **How OAC works**: OAC = SigV4 from cloudfront.amazonaws.com.
- **The bucket policy**: Always pin AWS:SourceArn.
- **OAC vs OAI**: OAI → OAC. REST endpoint, not website endpoint.
- **KMS-encrypted buckets**: SSE-KMS → key policy allows CloudFront too.

## 13 · HTTPS, Custom Domains & ACM

> ★ "Alias + ACM in us-east-1 + Route 53."

| Command | What it does |
|---|---|
| `aws acm request-certificate --region us-east-1 --validation-method DNS` | cert |
| `Aliases: ["files.example.com"]` | CNAME |
| `Route 53 A/AAAA alias → Z2FDTNDATAQYW2` | DNS |
| `ViewerProtocolPolicy: redirect-to-https` | HTTP → HTTPS |
| `MinimumProtocolVersion: TLSv1.2_2021` | modern TLS |
| `Managed-SecurityHeadersPolicy` | HSTS & co |

**Memory hooks:**

- **ACM certificates**: CloudFront certs live in us-east-1.
- **Alternate domain names**: Alias must be covered by the cert.
- **Route 53 alias records**: A + AAAA alias → distribution.
- **Redirects and TLS policy**: redirect-to-https · TLSv1.2_2021.
- **Security headers**: HSTS + nosniff + frame-options + CSP.

## 14 · Signed URLs, Geo Blocking & WAF

> ★ "Stop it at the edge, not at the origin."

| Command | What it does |
|---|---|
| `aws cloudfront create-public-key / create-key-group` | signers |
| `TrustedKeyGroups on /premium/*` | restrict a path |
| `aws cloudfront sign --url … --date-less-than …` | sign a URL |
| `GeoRestriction whitelist PH SG AU` | licensing |
| `wafv2 web ACL (scope CLOUDFRONT, us-east-1)` | WAF |
| `rate-based rule 2000 / 5 min` | flood control |

**Memory hooks:**

- **Signed URLs and cookies**: Key group + private key in Secrets Manager.
- **What failure looks like**: Short expiry. Bearer token.
- **Geo restriction**: Licensing → geo allow list.
- **AWS WAF**: Managed rules + rate rule, Count before Block.
- **Layers together**: WAF → protocol → signature → cache → origin.

## 15 · Performance & Cost

> ★ "Every miss and every byte is on the bill."

| Command | What it does |
|---|---|
| `"compress": true + CachingOptimized` | fewer bytes, more hits |
| `PriceClass_100 / 200 / All` | edge coverage vs cost |
| `OriginShield: ap-southeast-1` | protect the origin |
| `CloudFront metrics live in us-east-1` | CloudWatch |
| `standard logs → S3 → Athena` | analysis |
| `aws ce get-cost-and-usage` | what it cost |

**Memory hooks:**

- **What you pay for**: GB out + requests (+ extras).
- **Compression**: Text → br/gzip. Media → optimise first.
- **Price classes**: Asia users → at least PriceClass_200.
- **Origin Shield**: Many edges → one origin fetch.
- **Observe it**: Alarm on 5xx + hit-ratio drops.

## 16 · Capstone: Secure File-Sharing Platform

> ★ "Private origin · smart cache · signed files · encrypted · filtered · logged."

| Command | What it does |
|---|---|
| `OAC + SourceArn-pinned bucket policy` | private origin |
| `/api/* → https-only · CachingDisabled` | API |
| `defaultRootObject + 403→/index.html` | SPA |
| `signedUrls /files/* · keyGroup` | private files |
| `ACM us-east-1 · TLSv1.2_2021 · HSTS` | transport |
| `WAF managed + rate · geo allow` | edge filtering |
| `PriceClass_200 · logs · alarms` | operations |

**Memory hooks:**

- **The storage layer**: Private · KMS · versioned · OAC-only.
- **The routing layer**: Static cached · API never cached.
- **The access layer**: TLS · signatures · WAF · geo.
- **The operations layer**: Logs · alarms · budgets · IaC.
- **Ship it**: All requests as expected, zero findings.


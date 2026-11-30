# ☁️ AWS, S3 & CloudFront Explorer — File Servers & CDNs on AWS

An interactive, step-by-step course on **serving files from AWS like a Cloud Engineer**: Regions, accounts and the CLI, **IAM policy evaluation**, Amazon **S3** (keys, storage classes, presigned uploads, multipart, CORS, Block Public Access, bucket policies, KMS encryption, versioning, lifecycle, replication, static websites, file-server architecture) and **Amazon CloudFront** (edges and cache hits, origins and behaviors, cache keys and TTLs, invalidations, Origin Access Control, ACM certificates in us-east-1, signed URLs, geo restriction, AWS WAF, price classes). Every lesson animates what is happening, with analogies, memory hooks, trigger words, quizzes and a **Cloud Lab** that evaluates your bucket policies and replays traffic through your CloudFront distributions.

> Created by **Raul** ([@rmctech-ai](https://github.com/rmctech-ai)) · Freelance AI Automation Specialist on the path to Cloud Security.
> 🏠 Part of **[Raul's Cloud Learning Hub](https://rmctech-ai.github.io/)** · Live course: https://rmctech-ai.github.io/AWS-Explorer/
> The Explorer course format is inspired by [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/) by Dilum Sanjaya. All lessons, labs and study tools are my own work.

![AWS, S3 & CloudFront Explorer](docs/screenshots/hero.png)

---

## 📘 HOW IT WORKS

**Where it fits:** Cloud Engineer lane, step 7 of the [post-CCP study roadmap](https://rmctech-ai.github.io/roadmap.html).

| | |
|---|---|
| **The lab** | Two modes. **S3** evaluates a bucket config with IAM-style logic, Block Public Access, presigned URLs, CORS, lifecycle and replication. **CloudFront** replays requests through a CDN: behaviors, cache keys, TTLs, invalidations, OAC, signed URLs, geo restriction, WAF. |
| **What you type** | A JSON config for the bucket or distribution, plus the requests to test. |
| **Course tip** | Watch the cache HIT/MISS column in CloudFront mode; most interview questions live there. |
| **Then do it for real** | Host your portfolio on S3 + CloudFront with OAC (a few cents a month). |

Everything runs in your browser. Nothing touches a real AWS account, so break things freely.

**The study loop (60–90 min per lesson)**

1. Read the overview and the "why" (5 min). Say where you'd use it at work.
2. Walk the 5 steps with the **Diagram** tab open (20 min). Write down each Memory Hook.
3. Retype the commands or code in the lab. Don't copy-paste (15 min).
4. Take the quiz (5 min). Reread the step behind every wrong answer.
5. Do the ⚑ challenge **without the hint** (15–30 min). Hint only after 15 minutes stuck.
6. Log it (5 min): one line in your learning log with what you built and what surprised you.

Progress and XP live in this browser's local storage, so study on one browser profile. Sunday: reread the Cheat Sheet and redo one old challenge with no hints.

---

## ▶ Run it

No build step. Plain HTML/CSS/JS.

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

### Publish on GitHub Pages
GitHub → **Settings → Pages → Deploy from a branch → `main` / root → Save** → `https://rmctech-ai.github.io/AWS-Explorer/`

---

## 🧭 How to use it

| Area | What it does |
|---|---|
| **Lessons** (left) | 16 lessons in four tracks. Click to expand steps. Dots show progress. |
| **◈ DIAGRAM** tab | Animated scene for every step: Regions and AZs, IAM evaluation, upload flows, bucket guardrails, edge caches, OAC, WAF. |
| **$_ COMMANDS** tab | Types out real `aws` CLI, `curl`, boto3 and policy JSON with realistic output. |
| **▶ CLOUD LAB** tab | Two simulators in one tab (see below). Every lesson has a challenge that tells you exactly what is still missing. |
| **Step Details** (right) | Explanation, **Analogy**, **Memory Hook**, **Trigger Words**. |
| **Command Flow** (bottom) | Log of every command so far with type, output and status. |
| **XP, review & flashcards** | Earn XP for steps, quizzes and challenges; spaced-repetition review of quiz questions. Saved in your browser. |
| **Cheat Sheet** | Key syntax for every lesson (also [`CHEATSHEET.md`](CHEATSHEET.md)). |

**Keyboard:** `→` / `←` steps · `Space` play · `Ctrl+K` search · `Ctrl+Enter` run the lab · `Esc` close. Dark theme by default, light theme one click away.

### The Cloud Lab

Nothing talks to a real AWS account: everything is simulated in your browser, modelled on how S3, IAM and CloudFront behave and on their real error messages.

| Mode | What happens when you press ▶ |
|---|---|
| **S3** (`bucket.json`) | Validates the bucket (name rules, policy grammar, resource ARNs, lifecycle limits like "IA needs ≥ 30 days", replication needs versioning + a role) and refuses public policies when **Block Public Access** is on. Then it sends test requests as different callers (anonymous, IAM roles, other accounts, CloudFront via OAC, presigned URLs, browsers from other origins) and evaluates them like IAM: **explicit Deny > Allow > implicit deny**, with conditions (`aws:SecureTransport`, `s3:prefix`, `s3:x-amz-server-side-encryption`, `AWS:SourceArn`, `aws:SourceIp` …), cross-account rules, presigned-URL expiry and CORS preflights. Shows ALLOW/DENY per request with the deciding statement, what the CLI would print, a monthly **storage cost** table for lifecycle lessons, and security findings. |
| **CloudFront** (`distribution.json`) | Validates the distribution (origins, behaviors, ACM certificate **must be in us-east-1**, key groups, price classes) and replays a sequence of viewer requests: path-pattern behaviors, cache keys (query-string allow-lists), TTLs clamped from the origin's `Cache-Control`, **HIT/MISS** and `Age`, invalidations, HTTP→HTTPS redirects, default root object, SPA error responses, OAC vs a private bucket, signed URLs (missing / expired), geo restriction, WAF managed and rate-based rules, Brotli compression, hit ratio and bytes served, plus findings for missing HSTS, WAF, logging, old TLS and more. |

![S3 lab](docs/screenshots/lab-s3.png)
![CloudFront lab](docs/screenshots/lab-cdn.png)

---

## 📚 Curriculum (16 lessons · 80 steps · 64 quiz questions · 16 hands-on challenges)

| # | Lesson | Track | Lab challenge |
|---|---|---|---|
| 01 | AWS Foundations | AWS BASICS | Create a valid, private, encrypted bucket |
| 02 | IAM Policy Evaluation | AWS BASICS | Least-privilege analyst role with an `s3:prefix` condition |
| 03 | S3 Fundamentals | S3 FILE SERVERS | Replace two `s3:*` roles with exact permissions |
| 04 | Uploads: Presigned URLs, Multipart & CORS | S3 FILE SERVERS | Browser uploads with CORS and a scoped signer role |
| 05 | Locking Down a Bucket | S3 FILE SERVERS | Public demo bucket → BPA, deny HTTP, require SSE-KMS |
| 06 | Lifecycle, Replication & Cost | S3 FILE SERVERS | Cut an $89.70/month bill under $25 + cross-Region replication |
| 07 | Static Websites on S3 | S3 FILE SERVERS | OAC, default root object, SPA error page, HTTPS redirect |
| 08 | Designing a File Server on AWS | S3 FILE SERVERS | Per-component Lambda roles, remove a cross-account grant |
| 09 | How a CDN Works | CLOUDFRONT CDN | 0% → 60%+ cache hit ratio with compression |
| 10 | Origins & Behaviors | CLOUDFRONT CDN | Route `/api/*` to an API origin that is never cached |
| 11 | Cache Keys, TTLs & Invalidation | CLOUDFRONT CDN | Query-string allow-list so `?v=` busts and `utm_*` doesn't |
| 12 | Origin Access Control | CLOUDFRONT CDN | Public bucket → OAC pinned with `AWS:SourceArn` |
| 13 | HTTPS, Custom Domains & ACM | CLOUDFRONT CDN | us-east-1 certificate, TLSv1.2_2021, HSTS |
| 14 | Signed URLs, Geo Blocking & WAF | CLOUDFRONT CDN | Signed `/premium/*`, geo allow list, WAF + rate limit |
| 15 | Performance & Cost | PRODUCTION | Hit ratio, compression, PriceClass_200, logging |
| 16 | Capstone: Secure File-Sharing Platform | PRODUCTION | One distribution, 11 behaviour tests, zero findings |

## 🎯 Study plan (about 25 hours/week)

- **Week 1:** Lessons 1–8. IAM evaluation, S3 permissions, uploads, bucket hardening, lifecycle and file-server design.
- **Week 2:** Lessons 9–16. CloudFront caching, OAC, HTTPS, signed URLs, WAF, cost, then the capstone. Rebuild the capstone for real in a free-tier account with Terraform or CDK.

Maps to the **AWS Certified Cloud Practitioner** (S3, CloudFront, IAM, shared responsibility, pricing) and much of the **Solutions Architect – Associate** storage and content-delivery domains.

---

## 🗂 Project structure

```
index.html              app shell
css/style.css           theme (dark default + light)
js/course.js            course constants (tracks, levels, command types)
js/lessons/*.js         16 lessons: steps, diagrams, commands, quizzes, challenges
js/aws.js               Cloud Lab engines: S3/IAM evaluation + CloudFront replay
js/lab.js               Cloud Lab UI
js/app.js, diagram.js, explain.js, study.js, icons.js   Explorer framework
tools/check-challenges.js   every hint must pass and every starter must fail
tools/validate.js           lesson data checks
tools/build-cheatsheet.js   regenerates CHEATSHEET.md
```

```bash
node tools/validate.js js/lessons   # 16 lessons 80 steps 64 quiz Qs 16 challenges; errors 0
node tools/check-challenges.js      # 16 challenges, problems 0
```

## ⚠️ Accuracy notes

The lab is a teaching simulator, not AWS. It models the decisions that matter for these lessons and uses AWS's real error texts, but it simplifies some things: one lifecycle rule applies per object (the longest matching prefix), prices are us-east-1 list prices for storage only, CloudFront's request/transfer pricing isn't computed, and the pretend bucket and origin contents are fixed. Always confirm details in the AWS documentation before relying on them in production.

## License

MIT © Raul (rmctech-ai)

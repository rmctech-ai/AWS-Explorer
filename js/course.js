window.COURSE = {
 "short": "AWS, S3 & CloudFront",
 "key": "aws-explorer-v1",
 "prompt": "$",
 "termTitle": "terminal",
 "where": "shell",
 "lab": "aws",
 "handsOn": "Cloud Lab challenge",
 "errRe": "^An error occurred|AccessDenied|Access Denied|NoSuchKey|NoSuchBucket|InvalidViewerCertificate|SignatureDoesNotMatch|Request has expired|403 Forbidden|Error from cloudfront|MalformedPolicy|InvalidBucketName|CRITICAL|HIGH",
 "cats": [["all", "ALL"], ["aws", "AWS BASICS"], ["s3", "S3 FILE SERVERS"], ["cdn", "CLOUDFRONT CDN"], ["prod", "PRODUCTION"]],
 "catTitle": { "aws": "AWS FOUNDATIONS", "s3": "S3 FILE SERVERS", "cdn": "CDNS WITH CLOUDFRONT", "prod": "PERFORMANCE, COST & CAPSTONE" },
 "kinds": {
  "cli": ["AWS CLI", "#d97706"],
  "json": ["POLICY / CONFIG", "#7c3aed"],
  "http": ["HTTP", "#0d9488"],
  "code": ["CODE", "#1d63ed"],
  "tool": ["TOOLING", "#475569"],
  "err": ["FAILURE", "#e11d48"]
 },
 "layers": ["CLOUD BASICS", "IDENTITY & POLICY", "OBJECT STORAGE", "STORAGE SECURITY", "EDGE DELIVERY", "PRODUCTION ARCHITECTURE"],
 "levels": [[0, "LOCALHOST LIFER"], [150, "CONSOLE CLICKER"], [400, "BUCKET BUILDER"], [800, "POLICY READER"], [1300, "EDGE CACHER"], [2000, "CLOUD ENGINEER"], [2900, "SOLUTIONS ARCHITECT"]]
};
COURSE.errRe = new RegExp(COURSE.errRe);

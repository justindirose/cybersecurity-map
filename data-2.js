// Cybersecurity Domain Map — data part 2: Endpoint, Cloud, Application, Data & Privacy
(window.CYBER = window.CYBER || []).push(
{
  n: "Endpoint & Device Security", a: "END", f: ["Protect", "Detect"],
  d: "Hardening, patching, and watching the laptops, servers, and phones where most attacks first land.",
  r: ["Endpoint Security Engineer", "Systems Administrator", "Vulnerability Management Analyst", "EDR Engineer"],
  c: ["CompTIA Security+", "Microsoft MD-102", "GIAC GCWN", "GIAC GCUX"],
  s: ["CIS Benchmarks: free hardening guides for every major OS", "https://www.cisecurity.org/cis-benchmarks"],
  k: [
    { n: "Operating System Hardening", d: "Reducing what an attacker can do on a machine by configuring it securely.",
      k: [
        ["Windows hardening", "Group Policy and Intune security baselines, credential protections, and attack surface reduction rules."],
        ["Linux hardening", "SELinux/AppArmor, sudo and SSH configuration, kernel parameters, and minimal installs."],
        ["macOS hardening", "Gatekeeper, TCC privacy controls, FileVault, and managed configuration profiles."],
        ["CIS Benchmarks & DISA STIGs", "The two standard sources of hardening settings, and tools that check them."]
      ]},
    { n: "Endpoint Protection & EDR", d: "Software on each device that blocks and records malicious activity.",
      r: ["EDR Engineer", "SOC Analyst"],
      k: [
        ["Antivirus & EPP", "Signature and reputation-based blocking of known malware."],
        ["Endpoint detection & response", "Recording process, file, and network telemetry for detection and investigation."],
        ["XDR", "Correlating endpoint data with identity, email, and cloud signals."],
        ["Application allowlisting", "Only approved software can run (WDAC, AppLocker, Santa)."],
        ["EDR tuning & exclusions", "Balancing noise, performance, and coverage; exclusions are a favorite attacker hiding spot."]
      ]},
    { n: "Vulnerability Management", d: "Finding, prioritizing, and fixing weaknesses across the estate, continuously.",
      r: ["Vulnerability Management Analyst"],
      k: [
        ["Vulnerability scanning", "Authenticated and unauthenticated scanning with tools like Nessus, Qualys, or Rapid7."],
        ["Prioritization", "Deciding what to fix first when there are thousands of findings.", [
          ["CVSS", "Standard severity scores; necessary but a poor guide to real-world risk on its own."],
          ["EPSS", "A model estimating the probability a vulnerability will be exploited soon."],
          ["CISA KEV catalog", "The list of vulnerabilities known to be exploited in the wild."]
        ]],
        ["Patch management", "Testing and deploying updates on a defined cadence, with tracked exceptions."],
        ["External attack surface management", "Discovering internet-facing assets you did not know you had."],
        ["Remediation SLAs & reporting", "Agreed fix times by severity and the metrics that hold teams to them."]
      ]},
    { n: "Mobile Device Security", d: "Securing phones and tablets that carry corporate data.",
      k: [
        ["MDM & UEM", "Centrally enrolling, configuring, and wiping devices."],
        ["BYOD models", "Work profiles and app-level controls on personally owned devices."],
        ["Mobile threats", "Smishing, malicious apps, and commercial spyware."],
        ["iOS vs Android security models", "Sandboxing, app review, and update cadence differences."]
      ]},
    { n: "Asset & Configuration Management", d: "Knowing what you own and keeping it in a known state. CIS Controls 1 and 2 for a reason.",
      k: [
        ["Hardware asset inventory", "Every device that touches the network, with an owner."],
        ["Software inventory", "What is installed where, including unauthorized software."],
        ["Configuration management & drift", "Defining a baseline and detecting when machines wander from it."],
        ["CMDB", "The configuration database that ties assets to owners and services."]
      ]},
    { n: "Malware Defense", d: "Understanding malicious software well enough to stop it.",
      k: [
        ["Malware families & types", "Ransomware, trojans, worms, loaders, RATs, and infostealers."],
        ["Infostealers", "Malware that harvests saved passwords and session cookies; a leading source of breaches."],
        ["Script & macro control", "Restricting PowerShell, Office macros, and other script hosts."],
        ["Living off the land", "Attacks using built-in tools (LOLBins) that look like admin activity."]
      ]},
    { n: "Server & Virtualization Security", d: "Protecting hypervisors, virtual machines, and the servers behind services.",
      k: [
        ["Hypervisor security", "Securing ESXi, Hyper-V, and KVM; ransomware crews now target hypervisors directly."],
        ["VDI security", "Virtual desktops as a control point and as an attack surface."],
        ["Server hardening & baselines", "Minimal services, privileged access paths, and logging for servers."]
      ]}
  ]
},
{
  n: "Cloud Security", a: "CLD", f: ["Protect", "Detect"],
  d: "Securing workloads, identities, and data on AWS, Azure, GCP, and SaaS, where most failures are misconfigurations rather than exploits.",
  r: ["Cloud Security Engineer", "Cloud Security Architect", "DevSecOps Engineer", "Kubernetes Security Engineer"],
  c: ["CCSP", "CCSK", "AWS Certified Security – Specialty", "Microsoft AZ-500", "Google Professional Cloud Security Engineer", "CKS"],
  s: ["flAWS.cloud and flAWS2.cloud: free hands-on AWS misconfiguration challenges", "http://flaws.cloud"],
  k: [
    { n: "Cloud Foundations", d: "How cloud changes the security model.",
      k: [
        ["Shared responsibility model", "What the provider secures versus what you must secure, by service type."],
        ["IaaS, PaaS & SaaS", "How responsibility shifts as you move up the stack."],
        ["Landing zones", "A pre-built, governed account structure for new cloud workloads."],
        ["Multi-account strategy", "Using accounts, subscriptions, and projects as blast-radius boundaries."]
      ]},
    { n: "Cloud Identity & Permissions", d: "Cloud IAM is the real perimeter in the cloud.",
      k: [
        ["IAM policies & roles", "Writing least-privilege policies for AWS, Azure, and GCP."],
        ["Cloud privilege escalation", "Permission combinations that let a low-privileged identity become admin."],
        ["Cross-account access", "Trust relationships between accounts and third parties."],
        ["CIEM", "Tools that find excessive and unused cloud entitlements."]
      ]},
    { n: "Cloud Posture Management", d: "Continuously checking cloud configuration against good practice.",
      k: [
        ["CSPM", "Scanning cloud accounts for misconfigurations and compliance gaps."],
        ["Common misconfigurations", "Public storage buckets, open security groups, and unencrypted resources."],
        ["CNAPP", "Platforms that combine posture, workload protection, and identity analysis."],
        ["Cloud benchmarks", "CIS Foundations Benchmarks for each provider."]
      ]},
    { n: "Container & Kubernetes Security", d: "Securing the images, orchestrators, and runtime of containerized workloads.",
      r: ["Kubernetes Security Engineer"], c: ["CKS"],
      k: [
        ["Image security", "Minimal base images, vulnerability scanning, and signing."],
        ["Kubernetes RBAC", "Controlling who can do what against the cluster API."],
        ["Pod security", "Pod Security Standards, admission controllers, and avoiding privileged containers."],
        ["Kubernetes network policies", "Restricting pod-to-pod traffic."],
        ["Container runtime security", "Detecting malicious behavior in running containers (e.g. Falco, eBPF tools)."],
        ["Service mesh & mTLS", "Encrypting and authenticating service-to-service traffic."]
      ]},
    { n: "Serverless Security", d: "Security for functions-as-a-service, where there is no host to harden.",
      k: [
        ["Function permissions", "Giving each function only the cloud permissions it needs."],
        ["Event injection", "Malicious input arriving through queues, storage events, or API triggers."],
        ["Dependency risk in functions", "Small functions often carry large, unreviewed dependency trees."]
      ]},
    { n: "Infrastructure as Code Security", d: "Catching problems in Terraform, CloudFormation, and similar code before deployment.",
      k: [
        ["IaC scanning", "Static analysis of templates with tools like Checkov, Trivy, or KICS."],
        ["Guardrails & policy as code", "Organization-level controls (AWS SCPs, Azure Policy, GCP org policies)."],
        ["Drift detection", "Noticing when live infrastructure no longer matches its code."]
      ]},
    { n: "Cloud Detection & Response", d: "Logging and investigating attacks in cloud control planes and workloads.",
      k: [
        ["Cloud audit logs", "CloudTrail, Azure Activity and Entra logs, GCP Cloud Audit Logs."],
        ["Native threat detection", "GuardDuty, Defender for Cloud, and Security Command Center."],
        ["Cloud incident response", "Isolating resources, preserving evidence, and rotating credentials in the cloud."],
        ["Cloud attack techniques", "Credential theft from metadata services, resource hijacking, and cryptomining."]
      ]},
    { n: "SaaS Security", d: "Securing the dozens to hundreds of SaaS apps a company runs on.",
      k: [
        ["SaaS security posture management", "Checking settings across apps like Salesforce, Slack, and GitHub."],
        ["Microsoft 365 & Google Workspace security", "Hardening the collaboration suites most companies live in."],
        ["OAuth app sprawl", "Third-party apps granted broad access to mail, files, and data."],
        ["Shadow IT & CASB", "Discovering unsanctioned apps and controlling data flows into them."]
      ]}
  ]
},
{
  n: "Application & Product Security", a: "APP", f: ["Protect"],
  d: "Building software that holds up against attack, from design and code to dependencies, pipelines, and deployment.",
  r: ["Application Security Engineer", "Product Security Engineer", "DevSecOps Engineer", "Security Champion"],
  c: ["Burp Suite Certified Practitioner", "OSWE", "GIAC GWEB", "GIAC GWAPT", "CSSLP"],
  s: ["PortSwigger Web Security Academy: free, hands-on, the standard starting point", "https://portswigger.net/web-security"],
  k: [
    { n: "Secure Software Development Lifecycle", d: "Building security into how software is planned, written, and shipped.",
      k: [
        ["Security requirements", "Turning threats and regulations into testable requirements."],
        ["Design reviews", "Security review of new features before implementation."],
        ["Security champions programs", "Embedding trained developers in each team as the first line of security."],
        ["SDLC maturity models", "OWASP SAMM and BSIMM for measuring an AppSec program."],
        ["NIST SSDF", "The Secure Software Development Framework (SP 800-218)."]
      ]},
    { n: "Web Application Vulnerabilities", d: "The classic bug classes, organized loosely around the OWASP Top 10.",
      s: ["OWASP Top 10", "https://owasp.org/www-project-top-ten/"],
      k: [
        ["Injection", "Untrusted input interpreted as code.", [
          ["SQL injection", "Manipulating database queries through input."],
          ["Command injection", "Running operating system commands through an application."],
          ["Template injection", "Code execution through server-side template engines."]
        ]],
        ["Cross-site scripting (XSS)", "Injecting script that runs in other users' browsers: reflected, stored, DOM-based."],
        ["Broken access control & IDOR", "Users reaching data or actions they should not, often by changing an ID."],
        ["Server-side request forgery (SSRF)", "Tricking a server into making requests on the attacker's behalf, often to cloud metadata."],
        ["Cross-site request forgery (CSRF)", "Making a logged-in user's browser send unwanted requests."],
        ["Authentication & session flaws", "Weak login, reset, and session handling."],
        ["Insecure deserialization", "Turning crafted serialized data into code execution."],
        ["Business logic flaws", "Abusing legitimate features in unintended orders or amounts."]
      ]},
    { n: "API Security", d: "Securing the APIs that most modern applications are built on.",
      s: ["OWASP API Security Top 10", "https://owasp.org/www-project-api-security/"],
      k: [
        ["Broken object-level authorization", "The top API flaw: fetching other users' objects by ID."],
        ["API authentication patterns", "API keys, OAuth tokens, and mTLS for service APIs."],
        ["Rate limiting & abuse prevention", "Stopping scraping, enumeration, and resource exhaustion."],
        ["GraphQL security", "Introspection, query depth, batching, and authorization in GraphQL."],
        ["API discovery & inventory", "Finding shadow and zombie APIs nobody is maintaining."]
      ]},
    { n: "Application Security Testing", d: "Automated and manual ways of finding flaws in code and running apps.",
      k: [
        ["SAST", "Static analysis of source code (e.g. Semgrep, CodeQL)."],
        ["DAST", "Testing a running application from the outside (e.g. ZAP, Burp)."],
        ["IAST & RASP", "Instrumenting the running app to detect or block attacks from inside."],
        ["Software composition analysis", "Finding known-vulnerable open-source dependencies."],
        ["Secret scanning", "Catching keys and passwords committed to code."],
        ["Fuzzing", "Feeding generated inputs to find crashes and edge cases."],
        ["Manual code review", "Human review focused on auth, data handling, and risky sinks."]
      ]},
    { n: "Software Supply Chain Security", d: "Protecting everything that goes into a build: dependencies, tools, pipelines, and artifacts.",
      k: [
        ["Dependency attacks", "Typosquatting, dependency confusion, and hijacked maintainer accounts."],
        ["SBOM", "Software bills of materials in SPDX or CycloneDX format."],
        ["SLSA & build provenance", "A framework for verifiable, tamper-resistant builds."],
        ["Artifact signing", "Signing and verifying builds and images (e.g. Sigstore/cosign)."],
        ["CI/CD pipeline security", "Protecting runners, secrets, and workflow permissions in build systems."]
      ]},
    { n: "Secure Coding", d: "Writing code that avoids vulnerabilities in the first place.",
      k: [
        ["Input validation & output encoding", "Validating what comes in and encoding for the context it goes out to."],
        ["Memory safety", "Why C/C++ produce memory-corruption bugs and why memory-safe languages like Rust help."],
        ["Secure error handling & logging", "Failing safely without leaking internals, and logging what investigators need."],
        ["Cryptography in code", "Using vetted libraries correctly instead of inventing schemes."],
        ["Secure frameworks & defaults", "Choosing frameworks that make the safe path the easy one."]
      ]},
    { n: "Mobile Application Security", d: "Security of iOS and Android apps themselves.",
      s: ["OWASP MASVS and the Mobile Application Security Testing Guide", "https://mas.owasp.org"],
      k: [
        ["Insecure local storage", "Sensitive data left in files, logs, or caches on the device."],
        ["Mobile app reverse engineering", "Decompiling apps to find secrets and logic flaws."],
        ["Certificate pinning", "Binding an app to its server's certificate, and how testers bypass it."]
      ]},
    { n: "Fraud, Abuse & Trust and Safety", d: "Stopping people from misusing a product's legitimate features: fake accounts, payment fraud, spam, and scams.",
      r: ["Fraud Analyst", "Trust & Safety Analyst", "Anti-Abuse Engineer"], c: ["CFE"],
      k: [
        ["Fake account & bot detection", "Spotting automated and fraudulent signups at scale."],
        ["Payment fraud", "Card testing, chargebacks, and account-funded fraud schemes."],
        ["Spam & platform abuse", "Abuse of messaging, reviews, referrals, and free tiers."],
        ["Scam & impersonation prevention", "Protecting users from scammers operating on the platform."],
        ["Risk signals & device fingerprinting", "Behavioral and device signals that score how risky an action is."]
      ]},
    { n: "Vulnerability Disclosure & Bug Bounty", d: "How outside researchers report flaws and how organizations handle them.",
      k: [
        ["Vulnerability disclosure programs", "A published way and a legal safe harbor for reporting bugs."],
        ["Bug bounty programs", "Paying researchers for findings through platforms like HackerOne or Bugcrowd."],
        ["CVE process & coordinated disclosure", "Assigning identifiers and timing public release with a fix."],
        ["Product security incident response", "PSIRT: handling vulnerabilities in products you ship."]
      ]}
  ]
},
{
  n: "Data Security & Privacy", a: "DAT", f: ["Identify", "Protect"],
  d: "Knowing where sensitive data lives and who touches it, protecting it, and meeting the legal duties that come with personal information.",
  r: ["Data Security Analyst", "Privacy Engineer", "Privacy Program Manager", "Data Protection Officer", "DLP Engineer"],
  c: ["CIPP/US", "CIPP/E", "CIPT", "CIPM", "CDPSE"],
  s: ["IAPP: the professional body for privacy, with free articles and the CIPP study path", "https://iapp.org"],
  k: [
    { n: "Data Discovery & Classification", d: "You cannot protect data you cannot find.",
      k: [
        ["Data inventory & mapping", "Where each kind of data lives, how it flows, and who owns it."],
        ["Classification schemes", "Labels like Public, Internal, Confidential, Restricted, and what each requires."],
        ["Data security posture management", "Automated discovery of sensitive data across cloud and SaaS stores."],
        ["Labeling & tagging", "Applying classification so tools can enforce it (e.g. Microsoft Purview labels)."]
      ]},
    { n: "Data Loss Prevention", d: "Detecting and blocking sensitive data leaving where it should stay.",
      r: ["DLP Engineer"],
      k: [
        ["Endpoint DLP", "Controlling copies to USB, uploads, and printing on devices."],
        ["Email & network DLP", "Inspecting outbound mail and web traffic for sensitive content."],
        ["Cloud & SaaS DLP", "Policies on sharing links and data inside cloud apps."],
        ["Data exfiltration detection", "Spotting unusual volumes or destinations of data movement."]
      ]},
    { n: "Data Protection Controls", d: "Technical controls applied directly to data.",
      k: [
        ["Encryption at rest & in transit", "Protecting stored data and data on the wire."],
        ["Tokenization & masking", "Replacing sensitive values with surrogates for use outside production."],
        ["Information rights management", "Protection that travels with a document wherever it goes."],
        ["Data access governance", "Reviewing who can read sensitive file shares and data stores."]
      ]},
    { n: "Database Security", d: "Protecting the systems that hold structured data.",
      k: [
        ["Database access control", "Accounts, roles, and row/column-level security."],
        ["Database activity monitoring", "Recording and alerting on queries against sensitive tables."],
        ["Data warehouse & lakehouse security", "Controls for Snowflake, Databricks, BigQuery, and similar platforms."]
      ]},
    { n: "Privacy Law & Regulation", d: "The legal framework for handling personal information.",
      k: [
        ["GDPR", "The EU regulation that set the global baseline: lawful basis, rights, and heavy fines."],
        ["US state privacy laws", "CCPA/CPRA in California and the growing patchwork of other state laws."],
        ["Sector privacy laws", "HIPAA for health, GLBA for finance, FERPA for education, COPPA for children."],
        ["Cross-border data transfers", "Moving personal data between jurisdictions legally (e.g. EU-US Data Privacy Framework)."]
      ]},
    { n: "Privacy Engineering", d: "Building privacy into systems and products.",
      r: ["Privacy Engineer"], c: ["CIPT"],
      k: [
        ["Privacy by design", "Making privacy a design requirement from the start."],
        ["Privacy impact assessments", "DPIAs and PIAs that evaluate risk before processing begins."],
        ["Data minimization & retention", "Collecting less and deleting on schedule."],
        ["Anonymization & pseudonymization", "Techniques for de-identifying data, and their limits."],
        ["Privacy-enhancing technologies", "Differential privacy, federated learning, and similar methods."]
      ]},
    { n: "Privacy Operations", d: "Running the day-to-day obligations of a privacy program.",
      r: ["Privacy Program Manager", "Privacy Analyst"], c: ["CIPM"],
      k: [
        ["Data subject requests", "Handling access, deletion, and correction requests on deadline."],
        ["Consent management", "Capturing, storing, and honoring consent and opt-outs."],
        ["Records of processing", "Documenting what personal data is processed, why, and where."],
        ["Privacy incident handling", "Assessing whether an incident is a reportable breach."]
      ]},
    { n: "Data Lifecycle & Disposal", d: "Controls from creation through destruction.",
      k: [
        ["Retention schedules", "How long each record type must and may be kept."],
        ["Media sanitization", "Wiping and destroying storage properly (NIST SP 800-88)."],
        ["Backup data protection", "Encrypting and access-controlling backups, which often hold everything."]
      ]}
  ]
}
);

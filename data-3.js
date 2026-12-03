// Cybersecurity Domain Map — data part 3: Security Operations, Threat Intel, Offensive, Cryptography
(window.CYBER = window.CYBER || []).push(
{
  n: "Security Operations", a: "SOC", f: ["Detect", "Respond", "Recover"],
  d: "Watching the environment around the clock, spotting attacks, and responding when one gets through. The largest employer of entry-level security people.",
  r: ["SOC Analyst (Tier 1–3)", "Detection Engineer", "Incident Responder", "Threat Hunter", "Digital Forensics Analyst", "Malware Analyst"],
  c: ["CompTIA CySA+", "BTL1", "CCD", "GIAC GCIH", "GIAC GCIA", "GIAC GCFA"],
  s: ["Blue Team Labs Online and LetsDefend: hands-on SOC investigations in the browser", "https://blueteamlabs.online"],
  k: [
    { n: "Security Monitoring", d: "Collecting logs and alerts in one place and working through them.",
      r: ["SOC Analyst"],
      k: [
        ["SIEM platforms", "Central log search and correlation (Splunk, Microsoft Sentinel, Elastic, Google SecOps)."],
        ["Log sources & collection", "Which logs matter (identity, endpoint, DNS, proxy, cloud) and how to get them."],
        ["Log parsing & normalization", "Turning raw logs into consistent fields, e.g. via common schemas like OCSF or ECS."],
        ["Alert triage", "Deciding quickly whether an alert is real, benign, or needs escalation."],
        ["SOAR & automation", "Automating enrichment and response steps with playbooks."]
      ]},
    { n: "Detection Engineering", d: "Writing, testing, and maintaining the logic that turns telemetry into alerts. Treated more and more as software engineering.",
      r: ["Detection Engineer"],
      s: ["Sigma rule repository and its documentation", "https://github.com/SigmaHQ/sigma"],
      k: [
        ["Detection-as-code", "Managing detections in version control with review, testing, and deployment.", [
          ["Sigma rules", "A vendor-neutral format for log detections, convertible to many SIEM languages."],
          ["Detection testing & CI", "Unit-testing rules against sample logs before they ship."],
          ["Query languages", "SPL, KQL, EQL, and YARA-L: the languages detections are written in."]
        ]],
        ["ATT&CK coverage mapping", "Mapping detections to MITRE ATT&CK techniques to see gaps."],
        ["Tuning & false positives", "Reducing noise without blinding the SOC."],
        ["Behavioral analytics & UEBA", "Baselining users and hosts and alerting on deviation."],
        ["Detection validation", "Running simulated attacks to prove a detection actually fires."]
      ]},
    { n: "Threat Hunting", d: "Proactively searching for attackers that existing detections missed.",
      r: ["Threat Hunter"],
      k: [
        ["Hypothesis-driven hunting", "Starting from a specific idea of attacker behavior and testing it in data."],
        ["Intelligence-driven hunting", "Hunting for TTPs from recent threat reports."],
        ["Baselining & stacking", "Finding rare outliers by counting what is common."],
        ["Hunt-to-detection pipeline", "Turning successful hunts into permanent detections."]
      ]},
    { n: "Incident Response", d: "Containing, eradicating, and recovering from security incidents, and learning from them.",
      r: ["Incident Responder", "IR Manager"], c: ["GIAC GCIH", "ECIH"],
      s: ["NIST SP 800-61 Rev. 3 (Incident Response Recommendations)", "https://csrc.nist.gov/pubs/sp/800/61/r3/final"],
      k: [
        ["IR lifecycle", "Preparation, detection and analysis, containment, eradication, recovery, lessons learned."],
        ["Playbooks & runbooks", "Pre-written steps for common incident types."],
        ["Containment strategies", "Isolating hosts, disabling accounts, and blocking infrastructure without tipping off the attacker too early."],
        ["Incident-specific response", "Common incident types with their own playbooks.", [
          ["Ransomware response", "Scoping, containment, recovery decisions, and negotiation considerations."],
          ["Business email compromise", "Mailbox takeover, fraudulent payment instructions, and fund recovery."],
          ["Insider incidents", "Investigations that involve HR and legal from the first hour."],
          ["Cloud account compromise", "Revoking sessions and keys and hunting for persistence in the control plane."]
        ]],
        ["Crisis communications & legal", "Working with counsel, regulators, insurers, and customers under privilege."],
        ["Post-incident review", "Blameless retrospectives that produce real improvements."]
      ]},
    { n: "Digital Forensics", d: "Collecting and analyzing evidence to reconstruct what happened.",
      r: ["Digital Forensics Analyst", "DFIR Consultant"], c: ["GIAC GCFA", "GIAC GCFE", "EnCE"],
      k: [
        ["Disk & file system forensics", "Artifacts in NTFS, ext4, and APFS: what ran, when, and by whom."],
        ["Windows forensic artifacts", "Event logs, prefetch, shimcache, registry hives, and jump lists."],
        ["Memory forensics", "Analyzing RAM captures with Volatility to find injected code and secrets."],
        ["Network forensics", "Reconstructing activity from PCAP and flow data."],
        ["Cloud forensics", "Evidence from cloud logs, snapshots, and SaaS audit trails."],
        ["Mobile forensics", "Extracting and analyzing data from phones."],
        ["Timeline analysis", "Merging artifacts into a single super-timeline of events."],
        ["Evidence handling & chain of custody", "Preserving evidence so it holds up legally."]
      ]},
    { n: "Malware Analysis", d: "Taking malicious code apart to understand what it does and how to detect it.",
      r: ["Malware Analyst", "Reverse Engineer"], c: ["GIAC GREM"],
      s: "Practical Malware Analysis (Sikorski & Honig), still the standard primer",
      k: [
        ["Static analysis", "Examining files without running them: strings, imports, structure."],
        ["Dynamic analysis & sandboxing", "Running samples in a controlled environment and watching behavior."],
        ["Reverse engineering", "Disassembling and decompiling binaries with Ghidra, IDA, or Binary Ninja."],
        ["YARA rules", "Pattern-matching rules for classifying and hunting malware."],
        ["Malware configuration extraction", "Pulling C2 addresses and keys out of samples at scale."]
      ]},
    { n: "SOC Management", d: "Running a security operations team as a sustainable operation.",
      r: ["SOC Manager"],
      k: [
        ["SOC models", "In-house, outsourced MSSP, MDR, and hybrid models."],
        ["SOC metrics", "Mean time to detect and respond, alert volumes, and coverage."],
        ["Shift operations & staffing", "Running 24/7 coverage and managing analyst burnout."],
        ["Case management", "Tracking investigations from alert to closure."]
      ]}
  ]
},
{
  n: "Threat Intelligence", a: "CTI", f: ["Identify", "Detect"],
  d: "Understanding who attacks, why, and how, and turning that into decisions defenders and leaders can act on.",
  r: ["Cyber Threat Intelligence Analyst", "Threat Researcher", "OSINT Analyst", "Intelligence Lead"],
  c: ["GIAC GCTI", "CTIA", "GIAC GOSI"],
  s: ["MITRE ATT&CK: browse a few threat groups and the techniques they use", "https://attack.mitre.org"],
  k: [
    { n: "Intelligence Fundamentals", d: "The discipline of intelligence, borrowed from government practice.",
      k: [
        ["Intelligence lifecycle", "Direction, collection, processing, analysis, dissemination, feedback."],
        ["Levels of intelligence", "Strategic for executives, operational for campaigns, tactical for indicators."],
        ["Intelligence requirements", "Stating what stakeholders actually need to know before collecting."],
        ["Analytic tradecraft", "Structured analytic techniques, confidence levels, and avoiding cognitive bias."]
      ]},
    { n: "Threat Actor Analysis", d: "Profiling the groups behind attacks and their motives.",
      k: [
        ["Nation-state actors", "APT groups conducting espionage, sabotage, and prepositioning."],
        ["Cybercrime ecosystems", "Ransomware-as-a-service, affiliates, and the division of criminal labor."],
        ["Hacktivists", "Politically motivated groups, often using DDoS and leaks."],
        ["Attribution", "How analysts link activity to actors, and why it is hard."]
      ]},
    { n: "Analytic Frameworks", d: "Shared models for describing and reasoning about attacks.",
      k: [
        ["MITRE ATT&CK", "A knowledge base of adversary tactics and techniques from real-world observations."],
        ["Cyber Kill Chain", "Lockheed Martin's seven-stage model of an intrusion."],
        ["Diamond Model", "Relating adversary, capability, infrastructure, and victim for each event."],
        ["Pyramid of Pain", "Why hashes are trivial for attackers to change but TTPs are not."]
      ]},
    { n: "Indicators & Intelligence Sharing", d: "Exchanging threat data between organizations and tools.",
      k: [
        ["IOCs vs TTPs", "Atomic indicators versus durable behavioral patterns."],
        ["STIX & TAXII", "Standard formats and transport for threat intelligence."],
        ["Threat intelligence platforms", "Aggregating and managing intel (e.g. MISP, OpenCTI)."],
        ["ISACs & sharing communities", "Sector groups that share threat information among members."]
      ]},
    { n: "OSINT", d: "Open-source intelligence: what can be learned from public information.",
      r: ["OSINT Analyst"], c: ["GIAC GOSI"],
      s: ["Bellingcat's online investigations toolkit", "https://bellingcat.gitbook.io/toolkit"],
      k: [
        ["Search & pivoting techniques", "Advanced search operators and pivoting from one identifier to the next."],
        ["Infrastructure research", "WHOIS, passive DNS, certificate transparency, and IP history."],
        ["People & social media research", "Building a picture of a person or organization from public posts and records."],
        ["Image & geolocation analysis", "Verifying where and when a photo or video was taken."],
        ["OSINT operational security", "Researching without revealing yourself to the target."]
      ]},
    { n: "Dark Web & Underground Monitoring", d: "Watching criminal forums and markets for threats to your organization.",
      k: [
        ["Forum & marketplace monitoring", "Tracking chatter, sales, and recruitment in criminal communities."],
        ["Credential leak monitoring", "Finding exposed employee and customer credentials, including infostealer logs."],
        ["Initial access brokers", "Criminals who sell footholds into networks to ransomware groups."],
        ["Ransomware leak sites", "Sites where groups publish stolen data to pressure victims."]
      ]},
    { n: "Vulnerability Intelligence", d: "Knowing which vulnerabilities are being exploited, by whom, and how fast.",
      k: [
        ["Exploitation tracking", "Following which CVEs are exploited in the wild and by which actors."],
        ["Exploit availability", "Public proof-of-concept code and its effect on urgency."],
        ["Zero-day trends", "Patterns in which products attackers target with unknown vulnerabilities."]
      ]},
    { n: "Digital Risk Protection", d: "Finding and taking down threats to an organization's brand and people outside its own network.",
      k: [
        ["Brand impersonation", "Fake social accounts, apps, and websites using your name."],
        ["Lookalike domain monitoring", "Typosquatted domains registered for phishing."],
        ["Executive exposure monitoring", "Tracking personal information and threats about leaders and their families."],
        ["Takedown operations", "Getting malicious sites and accounts removed."]
      ]}
  ]
},
{
  n: "Offensive Security", a: "OFF", f: ["Identify"],
  d: "Thinking and acting like an attacker, with permission, to find weaknesses before real adversaries do.",
  r: ["Penetration Tester", "Red Team Operator", "Vulnerability Researcher", "Exploit Developer", "Social Engineer"],
  c: ["OSCP", "PNPT", "HTB CPTS", "eJPT", "GIAC GPEN", "OSEP", "CRTO"],
  s: ["TryHackMe for guided beginnings, then Hack The Box Academy for depth", "https://tryhackme.com"],
  k: [
    { n: "Penetration Testing Methodology", d: "The structured process behind a professional test.",
      s: "PTES (Penetration Testing Execution Standard) for the overall shape of an engagement",
      k: [
        ["Scoping & rules of engagement", "Agreeing targets, timing, limits, and legal authorization in writing."],
        ["Reconnaissance", "Passive and active information gathering about the target."],
        ["Scanning & enumeration", "Finding live hosts, open services, and versions (Nmap and friends)."],
        ["Exploitation", "Using vulnerabilities to gain access."],
        ["Post-exploitation", "Privilege escalation, persistence, and finding what matters."],
        ["Reporting", "Writing findings that explain business impact and how to fix them; the actual deliverable."]
      ]},
    { n: "Network & Infrastructure Testing", d: "Attacking internal and external networks and the systems on them.",
      k: [
        ["Service exploitation", "Attacking exposed services like SMB, RDP, SSH, and web servers."],
        ["Active Directory attacks", "The core of most internal tests.", [
          ["Kerberoasting & AS-REP roasting", "Requesting tickets that can be cracked offline for service account passwords."],
          ["NTLM relay", "Relaying captured authentication to other systems."],
          ["Attack path mapping", "Using BloodHound to find chains of privilege toward domain admin."],
          ["Certificate services abuse", "Exploiting misconfigured AD CS templates (ESC1 and successors)."]
        ]],
        ["Privilege escalation", "Moving from user to admin or root on Windows and Linux."],
        ["Pivoting & tunneling", "Using a compromised host to reach networks you could not reach directly."],
        ["Password attacks", "Cracking hashes with Hashcat, password spraying, and credential reuse."]
      ]},
    { n: "Web Application Testing", d: "Manual testing of web apps and APIs, beyond what scanners find.",
      c: ["Burp Suite Certified Practitioner", "OSWE"],
      k: [
        ["Burp Suite workflow", "Proxying, repeating, and fuzzing requests in the standard testing tool."],
        ["Authentication & authorization testing", "Bypassing login, testing roles, and hunting IDORs."],
        ["Business logic testing", "Finding flaws no scanner understands."],
        ["API testing", "Testing REST and GraphQL endpoints for auth and data exposure."]
      ]},
    { n: "Red Teaming & Adversary Emulation", d: "Goal-based operations that test an organization's detection and response, not only its vulnerabilities.",
      r: ["Red Team Operator"], c: ["CRTO", "OSEP"],
      k: [
        ["Command and control (C2)", "Frameworks for operating implants (e.g. Sliver, Mythic, Cobalt Strike)."],
        ["Initial access tradecraft", "Phishing payloads and other ways in that survive modern defenses."],
        ["Defense evasion", "Operating without triggering EDR and SIEM detections."],
        ["Adversary emulation plans", "Replaying a specific threat group's known behavior."],
        ["Assumed-breach exercises", "Starting from an inside foothold to test detection of later stages."]
      ]},
    { n: "Purple Teaming", d: "Red and blue working side by side to test and improve detections in short cycles.",
      k: [
        ["Atomic testing", "Running small, single-technique tests (e.g. Atomic Red Team)."],
        ["Breach and attack simulation", "Automated platforms that continuously run attack scenarios."],
        ["Collaborative exercise design", "Planning exercises so both teams learn and gaps get fixed."]
      ]},
    { n: "Vulnerability Research & Exploit Development", d: "Finding new vulnerabilities and writing working exploits. The deepest technical end of the field.",
      r: ["Vulnerability Researcher", "Exploit Developer"], c: ["OSED", "OSEE"],
      s: ["pwn.college: free, structured binary exploitation curriculum", "https://pwn.college"],
      k: [
        ["Memory corruption", "Classic bug classes in native code.", [
          ["Stack buffer overflows", "Overwriting return addresses; the traditional first exploit."],
          ["Heap exploitation", "Use-after-free, double free, and heap grooming."],
          ["Format string & integer bugs", "Other classic native-code bug classes."]
        ]],
        ["Exploit mitigations & bypasses", "ASLR, DEP, stack canaries, CFI, and the techniques (like ROP) that get around them."],
        ["Binary reverse engineering", "Reading compiled code to find bugs without source."],
        ["Fuzzing for vulnerabilities", "Coverage-guided fuzzers like AFL++ and libFuzzer."],
        ["Kernel & browser exploitation", "High-value, high-difficulty targets."],
        ["Patch diffing & n-day research", "Comparing patched and unpatched code to build exploits for fixed bugs."]
      ]},
    { n: "Social Engineering Assessments", d: "Testing the human layer with permission.",
      r: ["Social Engineer"],
      k: [
        ["Phishing campaigns", "Simulated phishing to test users and email defenses."],
        ["Vishing & pretexting", "Phone-based and in-person deception to obtain access or information."],
        ["Physical intrusion testing", "Getting into buildings to test physical controls."]
      ]},
    { n: "Specialized Testing", d: "Offensive work on particular technologies.",
      k: [
        ["Cloud penetration testing", "Attacking cloud IAM, metadata services, and misconfigurations."],
        ["Mobile app testing", "Dynamic instrumentation with tools like Frida, and traffic interception."],
        ["Wireless testing", "Attacking Wi-Fi authentication and client behavior."],
        ["Hardware & IoT hacking", "Debug ports, firmware extraction, and radio protocols."],
        ["AI & LLM application testing", "Prompt injection and agent abuse testing (see AI & ML Security)."]
      ]},
    { n: "Practice & Skill Building", d: "How offensive skills are actually learned.",
      k: [
        ["Capture the Flag (CTF)", "Jeopardy-style and attack-defense competitions."],
        ["Practice platforms", "Hack The Box, TryHackMe, VulnHub, and PortSwigger labs."],
        ["Home labs", "Building your own AD and cloud environments to attack and defend."]
      ]}
  ]
},
{
  n: "Cryptography & PKI", a: "CRY", f: ["Protect"],
  d: "The math and engineering that keep data confidential, intact, and attributable, and the certificate systems that bind keys to identities.",
  r: ["Cryptography Engineer", "PKI Engineer", "Cryptographer", "Applied Cryptography Researcher"],
  c: ["No mainstream certification; this domain is learned through coursework and hands-on practice"],
  s: ["The Cryptopals challenges, then Dan Boneh's Cryptography I (Coursera)", "https://cryptopals.com"],
  k: [
    { n: "Cryptographic Primitives", d: "The building blocks every protocol is assembled from.",
      k: [
        ["Symmetric encryption", "Shared-key ciphers like AES and ChaCha20."],
        ["Block cipher modes", "How block ciphers are used safely: GCM and other AEAD modes, and why ECB is broken."],
        ["Asymmetric cryptography", "Public-key systems: RSA and elliptic-curve cryptography."],
        ["Hash functions", "SHA-2, SHA-3, and BLAKE; collision and preimage resistance."],
        ["MACs & HMAC", "Proving a message was not altered, using a shared key."],
        ["Digital signatures", "Proving who signed something (RSA, ECDSA, Ed25519)."],
        ["Key exchange", "Agreeing on a shared secret over an open channel (Diffie-Hellman, ECDH)."],
        ["Randomness", "Cryptographically secure random number generation."]
      ]},
    { n: "Applied Protocols", d: "Real protocols built from those primitives.",
      k: [
        ["TLS 1.3", "The protocol securing web traffic: handshake, cipher suites, and forward secrecy."],
        ["SSH", "Secure remote shell and its key-based authentication."],
        ["End-to-end encrypted messaging", "The Signal protocol and the double ratchet."],
        ["Disk & file encryption", "BitLocker, FileVault, LUKS, and how keys are protected."]
      ]},
    { n: "PKI & Certificates", d: "The infrastructure that binds public keys to identities.",
      r: ["PKI Engineer"],
      k: [
        ["X.509 certificates", "The certificate format and its fields."],
        ["Certificate authorities & chains of trust", "Root, intermediate, and leaf certificates."],
        ["Certificate lifecycle management", "Issuing, tracking, and renewing; public TLS certificate lifetimes are shrinking toward 47 days."],
        ["Revocation", "CRLs, OCSP, and why revocation is weak in practice."],
        ["Certificate transparency", "Public logs of issued certificates, useful to defenders and recon alike."],
        ["Internal PKI", "Running your own CA for devices, users, and services."]
      ]},
    { n: "Key Management", d: "Protecting keys, the part of cryptography that usually fails.",
      k: [
        ["Key management services", "Cloud KMS and envelope encryption."],
        ["Hardware security modules", "Tamper-resistant hardware for storing and using keys."],
        ["Key rotation & lifecycle", "Generating, rotating, and retiring keys safely."],
        ["Bring/hold your own key", "Customer-controlled keys for cloud services."]
      ]},
    { n: "Password Storage", d: "Storing passwords so a database breach does not reveal them.",
      k: [
        ["Password hashing functions", "Slow, salted functions: Argon2, scrypt, bcrypt."],
        ["Salting & peppering", "Defeating precomputed tables and adding a secret."],
        ["Hash cracking", "How attackers crack weak hashes, and what that means for policy."]
      ]},
    { n: "Cryptographic Attacks", d: "How real systems break, usually through implementation rather than math.",
      k: [
        ["Padding oracle attacks", "Decrypting data by observing error differences."],
        ["Timing & side-channel attacks", "Leaking keys through time, power, or cache behavior."],
        ["Nonce reuse", "Catastrophic failures from reusing nonces in modes like GCM."],
        ["Downgrade attacks", "Forcing protocols to weaker options."],
        ["Weak randomness", "Predictable keys from bad random number generation."]
      ]},
    { n: "Post-Quantum Cryptography", d: "Preparing for quantum computers that could break today's public-key cryptography.",
      s: ["NIST post-quantum cryptography project", "https://csrc.nist.gov/projects/post-quantum-cryptography"],
      k: [
        ["NIST PQC standards", "ML-KEM for key exchange, ML-DSA and SLH-DSA for signatures."],
        ["Harvest now, decrypt later", "Why data encrypted today is already at risk."],
        ["Crypto agility & inventory", "Knowing where cryptography is used so it can be swapped."],
        ["Hybrid key exchange", "Combining classical and post-quantum algorithms during the transition."]
      ]},
    { n: "Advanced & Emerging Cryptography", d: "Newer techniques that enable computing on protected data.",
      k: [
        ["Zero-knowledge proofs", "Proving a statement is true without revealing why."],
        ["Homomorphic encryption", "Computing on encrypted data without decrypting it."],
        ["Secure multi-party computation", "Parties jointly computing a result without sharing inputs."],
        ["Blockchain & wallet security", "Key custody, smart contract flaws, and wallet attacks."]
      ]}
  ]
}
);

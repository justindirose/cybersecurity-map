// Cybersecurity Domain Map — data part 1: GRC, Architecture, IAM, Network
// Node shape: {n:name, d:desc, a:code (domains only), f:[CSF functions] (domains only),
//   r:[roles], c:[certs], s:"start" | ["start text","url"], k:[children]}
// Compact leaf shape: ["Name", "desc", [children?]]
(window.CYBER = window.CYBER || []).push(
{
  n: "Governance, Risk & Compliance", a: "GRC", f: ["Govern", "Identify"],
  d: "How an organization decides what to protect, how much risk it will accept, and how it proves that to regulators, auditors, customers, and its board.",
  r: ["GRC Analyst", "Risk Manager", "Compliance Manager", "IT Auditor", "Security Program Manager", "CISO"],
  c: ["CISSP", "CISM", "CRISC", "CISA", "CGRC", "ISO 27001 Lead Implementer"],
  s: ["Read NIST Cybersecurity Framework 2.0 end to end; it is short and frames the whole field.", "https://www.nist.gov/cyberframework"],
  k: [
    { n: "Security Governance", d: "The structures that set direction for security: who decides, who is accountable, and how leadership sees progress.",
      r: ["Security Program Manager", "CISO", "Chief of Staff (Security)"], c: ["CISM", "CISSP"],
      k: [
        ["Security strategy & roadmaps", "Tying security investment to business goals and laying out multi-year priorities."],
        ["Policies, standards & procedures", "The document hierarchy that turns intent into required behavior.", [
          ["Information security policy", "The top-level statement of management intent that everything else hangs from."],
          ["Acceptable use policy", "What employees may and may not do with company systems and data."],
          ["Policy exception management", "How deviations are requested, risk-accepted, time-boxed, and tracked."]
        ]],
        ["Roles & accountability", "RACI charts, CISO reporting lines, and security steering committees."],
        ["Security metrics & board reporting", "KPIs and KRIs that show whether the program is working, framed for executives."],
        ["Security budgeting", "Building the case for spend and allocating it across people, tools, and services."]
      ]},
    { n: "Risk Management", d: "Identifying what could go wrong, how likely and how bad it is, and deciding what to do about it.",
      r: ["Risk Analyst", "Risk Manager", "Enterprise Risk Manager"], c: ["CRISC", "Open FAIR"],
      s: ["NIST SP 800-30 (Guide for Conducting Risk Assessments)", "https://csrc.nist.gov/pubs/sp/800/30/r1/final"],
      k: [
        ["Risk assessment methods", "Structured ways to rate and compare risks.", [
          ["Qualitative assessment", "Likelihood-and-impact scales and heat maps; fast, subjective, widely used."],
          ["Quantitative assessment (FAIR)", "Expressing cyber risk in dollars using loss frequency and loss magnitude."],
          ["Scenario analysis", "Walking through specific plausible events to estimate exposure."]
        ]],
        ["Risk treatment", "Choosing to mitigate, transfer, avoid, or formally accept each risk."],
        ["Risk registers", "The living record of identified risks, owners, ratings, and treatment status."],
        ["Risk appetite & tolerance", "Leadership's stated limits on how much risk the organization will carry."],
        ["Cyber insurance", "Transferring part of the financial risk; underwriting questionnaires increasingly drive controls."]
      ]},
    { n: "Third-Party & Supply Chain Risk", d: "Managing the security exposure that comes from vendors, service providers, and partners.",
      r: ["Third-Party Risk Analyst", "Vendor Risk Manager"], c: ["CTPRP", "CRISC"],
      k: [
        ["Vendor due diligence", "Security questionnaires (SIG, CAIQ), SOC 2 reports, and evidence review before signing."],
        ["Vendor tiering", "Sorting vendors by data access and criticality so effort goes where the risk is."],
        ["Security ratings & continuous monitoring", "Outside-in scoring services that track a vendor's exposed posture over time."],
        ["Contractual security requirements", "Breach-notification terms, audit rights, and minimum control clauses."],
        ["Fourth-party & concentration risk", "Risk from your vendors' vendors, and from many suppliers sharing one provider."]
      ]},
    { n: "Compliance & Regulation", d: "The laws and industry rules that mandate specific security controls, by sector and region.",
      r: ["Compliance Analyst", "Compliance Manager", "Regulatory Affairs (Cyber)"],
      k: [
        ["Financial services rules", "Regimes for banks, advisers, and public companies.", [
          ["SEC cybersecurity disclosure rules", "Public companies must disclose material incidents and describe their risk management."],
          ["NYDFS 23 NYCRR 500", "New York's prescriptive cybersecurity regulation for financial firms."],
          ["GLBA Safeguards Rule", "US requirement for financial institutions to protect customer information."],
          ["SOX IT general controls", "Controls over systems that feed financial reporting."]
        ]],
        ["PCI DSS", "Card-industry standard for anyone storing, processing, or transmitting payment card data."],
        ["HIPAA Security Rule", "US safeguards for electronic protected health information."],
        ["US government regimes", "FedRAMP for cloud vendors, CMMC for defense contractors, FISMA for agencies."],
        ["EU regimes", "NIS2, DORA for financial entities, and the Cyber Resilience Act for products with digital elements."],
        ["Breach notification laws", "State, federal, and international rules on who must be told about a breach, and how fast."]
      ]},
    { n: "Frameworks & Standards", d: "Shared catalogs of controls and practices that programs are built and measured against.",
      s: ["CIS Critical Security Controls v8.1, the most practical starting catalog", "https://www.cisecurity.org/controls"],
      k: [
        ["NIST Cybersecurity Framework 2.0", "Six functions (Govern, Identify, Protect, Detect, Respond, Recover) for organizing a program."],
        ["ISO/IEC 27001 & 27002", "The international standard for an information security management system, with its control set."],
        ["CIS Critical Security Controls", "A prioritized list of 18 control groups, with implementation groups by company size."],
        ["NIST SP 800-53", "The large US federal control catalog that many other frameworks map back to."],
        ["SOC 2", "AICPA attestation against the Trust Services Criteria; the common ask in B2B sales."],
        ["COBIT", "ISACA's governance framework for enterprise IT."],
        ["Control mapping & harmonization", "Crosswalking one set of controls to many frameworks so you test once and report many times."]
      ]},
    { n: "Audit & Assurance", d: "Independently testing whether controls are designed well and actually operate.",
      r: ["IT Auditor", "Internal Auditor", "SOC 2 Auditor"], c: ["CISA", "CIA"],
      k: [
        ["Control testing", "Testing design effectiveness and operating effectiveness with sampling."],
        ["Evidence collection", "Gathering screenshots, logs, and configs that prove a control ran."],
        ["Internal vs external audit", "Who audits, who they report to, and how independence is preserved."],
        ["GRC platforms", "Tools that track controls, evidence, and audits (e.g. Vanta, Drata, Archer, ServiceNow IRM)."],
        ["Continuous controls monitoring", "Automating evidence and testing so compliance is checked daily, not annually."]
      ]},
    { n: "Business Continuity & Resilience", d: "Keeping critical operations running through outages, disasters, and attacks, and recovering afterward.",
      r: ["Business Continuity Manager", "Disaster Recovery Analyst", "Resilience Lead"], c: ["CBCP", "DRII ABCP"],
      k: [
        ["Business impact analysis", "Ranking processes by how much harm downtime causes and how fast."],
        ["Continuity planning", "Workarounds and alternate procedures that keep the business going."],
        ["Disaster recovery", "Restoring systems against recovery time (RTO) and recovery point (RPO) objectives.", [
          ["RTO & RPO", "How long you can be down, and how much data you can afford to lose."],
          ["Failover & DR sites", "Hot, warm, and cold standby options and their tradeoffs."]
        ]],
        ["Backup strategy", "3-2-1 copies, immutable and offline backups, and tested restores."],
        ["Crisis management & tabletop exercises", "Rehearsing decisions with leadership before a real event forces them."],
        ["Ransomware resilience", "Designing so encryption of production does not take down recovery as well."]
      ]},
    { n: "Cyber Law & Ethics", d: "The legal limits on what defenders and researchers may do, and the ethical questions the field keeps running into.",
      r: ["Cybersecurity Counsel", "Privacy & Cyber Attorney"],
      k: [
        ["Computer crime law", "Statutes like the US CFAA and UK Computer Misuse Act that define unauthorized access."],
        ["Security research & safe harbor", "When testing and disclosure are legally protected, and when they are not."],
        ["Legal privilege in incidents", "Running investigations through counsel to protect findings."],
        ["Ransom payments & sanctions", "OFAC sanctions exposure and reporting duties when paying a ransom."],
        ["Professional ethics", "Codes of conduct (e.g. ISC2, ISACA) and dilemmas around disclosure, monitoring, and offensive work."]
      ]}
  ]
},
{
  n: "Security Architecture & Engineering", a: "ARC", f: ["Protect"],
  d: "Designing systems so security is part of the structure, not bolted on after. The discipline that decides how the other domains fit together.",
  r: ["Security Architect", "Security Engineer", "Enterprise Security Architect", "Solutions Architect (Security)"],
  c: ["CISSP", "CISSP-ISSAP", "SABSA Foundation", "CCSP"],
  s: ["Ross Anderson, Security Engineering (3rd ed.); several chapters are free online", "https://www.cl.cam.ac.uk/~rja14/book.html"],
  k: [
    { n: "Security Design Principles", d: "The durable ideas behind almost every good control decision.",
      k: [
        ["Defense in depth", "Layering independent controls so one failure is not a breach."],
        ["Least privilege", "Granting only the access needed, only for as long as needed."],
        ["Secure defaults & fail-safe", "Systems start locked down and fail closed rather than open."],
        ["Separation of duties", "No single person or component can complete a sensitive action alone."],
        ["Attack surface reduction", "Removing features, ports, and code paths that are not needed."],
        ["Complete mediation", "Checking authorization on every access, not just the first."]
      ]},
    { n: "Zero Trust Architecture", d: "Dropping the idea of a trusted internal network; every request is verified on identity, device, and context.",
      s: ["NIST SP 800-207 (Zero Trust Architecture)", "https://csrc.nist.gov/pubs/sp/800/207/final"],
      k: [
        ["Policy decision & enforcement points", "The components that decide on and enforce each access request."],
        ["Device trust & posture", "Using device health and management state as an access signal."],
        ["Continuous verification", "Re-evaluating trust during a session, not only at login."],
        ["ZTNA vs VPN", "Per-application access brokering instead of network-level tunnels."],
        ["Zero trust maturity models", "CISA's model for staging adoption across identity, devices, networks, apps, and data."]
      ]},
    { n: "Threat Modeling", d: "Systematically asking what can go wrong with a design before it is built.",
      r: ["Security Architect", "Product Security Engineer"],
      s: ["Adam Shostack, Threat Modeling: Designing for Security; then the Threat Modeling Manifesto", "https://www.threatmodelingmanifesto.org"],
      k: [
        ["Data flow diagrams", "Drawing processes, stores, flows, and trust boundaries as the base for analysis."],
        ["STRIDE", "Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation of privilege: a checklist per element."],
        ["PASTA", "A seven-stage, risk-centric process that ties threats to business impact."],
        ["Attack trees", "Decomposing an attacker goal into the alternative paths that reach it."],
        ["LINDDUN", "A STRIDE-like method focused on privacy threats."],
        ["Threat modeling tools", "OWASP Threat Dragon, Microsoft Threat Modeling Tool, and diagram-as-code approaches."]
      ]},
    { n: "Enterprise Security Architecture", d: "Security architecture at the scale of a whole organization rather than one system.",
      k: [
        ["SABSA", "A business-driven framework that derives security architecture from business attributes."],
        ["Reference architectures", "Reusable blueprints for common patterns (remote access, SaaS, data platforms)."],
        ["Security patterns", "Named, proven solutions such as gateways, brokers, and token exchange."],
        ["Architecture review boards", "Reviewing new designs for security before they ship."],
        ["Technical debt & control rationalization", "Retiring overlapping tools and compensating for legacy systems."]
      ]},
    { n: "Resilient Infrastructure Design", d: "Shaping networks and platforms so they contain damage and recover quickly.",
      k: [
        ["Segmentation design", "Choosing zones and trust boundaries before choosing firewalls."],
        ["High availability", "Redundancy and failover so security controls are not single points of failure."],
        ["Hybrid & multi-cloud architecture", "Consistent controls across on-prem and several cloud providers."],
        ["Secure remote access design", "How staff and vendors reach internal systems without flat network access."]
      ]},
    { n: "Formal Security Models", d: "Mathematical models of access and integrity; mostly theory, but they appear on exams and in high-assurance systems.",
      k: [
        ["Bell-LaPadula", "Confidentiality model: no read up, no write down."],
        ["Biba", "Integrity model: no read down, no write up."],
        ["Clark-Wilson", "Integrity through well-formed transactions and separation of duties."],
        ["Brewer-Nash (Chinese Wall)", "Preventing conflicts of interest by restricting access dynamically."]
      ]},
    { n: "Hardware & Platform Security", d: "Trust rooted in silicon and firmware, below the operating system.",
      r: ["Platform Security Engineer", "Firmware Security Engineer"],
      k: [
        ["TPM & measured boot", "A hardware chip that records boot measurements and protects keys."],
        ["Secure boot", "Only signed bootloaders and kernels are allowed to run."],
        ["Trusted execution environments", "Isolated enclaves such as Intel SGX/TDX, AMD SEV, and Arm TrustZone."],
        ["CPU side-channel attacks", "Spectre, Meltdown, and their successors that leak data through microarchitecture."],
        ["Firmware & UEFI security", "Protecting the code that runs before the OS, a favored spot for persistent implants."]
      ]}
  ]
},
{
  n: "Identity & Access Management", a: "IAM", f: ["Protect"],
  d: "Who and what can reach which resources, how they prove it, and for how long. Most modern breaches run through identity.",
  r: ["IAM Engineer", "IAM Analyst", "Identity Architect", "PAM Engineer", "Identity Governance Analyst"],
  c: ["Microsoft SC-300", "Okta Certified Professional", "CIDPRO", "CISSP"],
  s: ["IDPro Body of Knowledge (free, practitioner-written)", "https://bok.idpro.org"],
  k: [
    { n: "Authentication", d: "Proving that a user or device is who it claims to be.",
      k: [
        ["Passwords & password policy", "Modern guidance (NIST SP 800-63B) favors length and breach checks over forced rotation."],
        ["Multi-factor authentication", "Adding something you have or are.", [
          ["TOTP & push MFA", "Authenticator codes and approve prompts; common but phishable."],
          ["MFA fatigue & bypass", "Push bombing, SIM swapping, and adversary-in-the-middle phishing kits."],
          ["Phishing-resistant MFA", "FIDO2 keys and smart cards that bind login to the real site."]
        ]],
        ["Passkeys & passwordless", "FIDO2/WebAuthn credentials that replace passwords with device-bound keys."],
        ["Adaptive & risk-based authentication", "Stepping up checks based on location, device, and behavior."],
        ["Session management", "Session lifetimes, re-authentication, and protecting session tokens after login."]
      ]},
    { n: "Federation & Single Sign-On", d: "Letting one identity provider vouch for users across many applications.",
      k: [
        ["SAML 2.0", "XML-based federation standard, still dominant in enterprise SSO."],
        ["OAuth 2.0", "Delegated authorization: letting an app act on a user's behalf without their password."],
        ["OpenID Connect", "Identity layer on top of OAuth 2.0; the modern standard for login."],
        ["Identity providers", "Okta, Microsoft Entra ID, Google, Ping, and how they broker trust."],
        ["Token security", "JWT validation pitfalls, token lifetimes, refresh tokens, and token theft."]
      ]},
    { n: "Authorization Models", d: "Deciding what an authenticated identity is allowed to do.",
      k: [
        ["RBAC", "Role-based access control: permissions granted through roles."],
        ["ABAC", "Attribute-based: decisions computed from user, resource, and context attributes."],
        ["ReBAC", "Relationship-based: permissions derived from graphs, as in Google's Zanzibar."],
        ["Policy as code", "Writing authorization rules in engines like OPA/Rego or AWS Cedar."],
        ["Entitlement management", "Tracking fine-grained permissions inside applications."]
      ]},
    { n: "Identity Governance & Administration", d: "Managing the full lifecycle of accounts and access, and proving it is appropriate.",
      r: ["Identity Governance Analyst", "IAM Analyst"],
      k: [
        ["Joiner-mover-leaver", "Provisioning on hire, adjusting on role change, revoking on exit."],
        ["Access reviews & certifications", "Managers periodically confirming who should keep which access."],
        ["SCIM provisioning", "The standard for automatically creating and removing accounts in SaaS apps."],
        ["Segregation-of-duties rules", "Preventing toxic combinations of access, such as create-vendor plus approve-payment."],
        ["Role mining & engineering", "Deriving sensible roles from the access people actually have."]
      ]},
    { n: "Privileged Access Management", d: "Controlling and watching the accounts that can change or destroy systems.",
      r: ["PAM Engineer"], c: ["CyberArk Defender/Sentry"],
      k: [
        ["Credential vaulting", "Storing admin passwords and keys in a vault with check-out and rotation."],
        ["Just-in-time access", "Granting elevated rights for a short window on request, instead of standing admin."],
        ["Session recording & monitoring", "Recording privileged sessions for review and investigation."],
        ["Break-glass accounts", "Emergency access that is tightly controlled and alerted on."],
        ["Endpoint privilege management", "Removing local admin rights while allowing approved elevation."]
      ]},
    { n: "Directory Services", d: "The authoritative stores of users, groups, and machines.",
      k: [
        ["Active Directory fundamentals", "Forests, domains, OUs, Group Policy, and Kerberos authentication."],
        ["Active Directory security", "The most attacked system in most enterprises.", [
          ["Tiered administration model", "Separating admin accounts by the sensitivity of what they manage."],
          ["AD attack paths", "Mapping how ordinary accounts chain into domain admin (e.g. with BloodHound)."],
          ["AD certificate services abuse", "Misconfigured certificate templates that grant domain escalation."]
        ]],
        ["Microsoft Entra ID", "Cloud directory for Microsoft 365 and Azure, with its own attack surface."],
        ["LDAP", "The directory protocol underneath many systems; LDAP injection and signing issues."]
      ]},
    { n: "Non-Human & Workload Identity", d: "Service accounts, API keys, workloads, and now AI agents, which often outnumber human users.",
      k: [
        ["Service accounts", "Inventory, ownership, and least privilege for accounts no person logs into."],
        ["Secrets management", "Storing and rotating credentials with tools like HashiCorp Vault or cloud secret managers."],
        ["Workload identity federation", "Short-lived, attested identities (SPIFFE, cloud workload identity) instead of static keys."],
        ["API keys & machine credentials", "Scoping, rotating, and detecting leaked keys."],
        ["AI agent identity", "Emerging practice for giving autonomous agents scoped, auditable credentials."]
      ]},
    { n: "Customer Identity (CIAM)", d: "Login and account security for an organization's customers rather than its staff.",
      k: [
        ["Account takeover prevention", "Detecting and stopping attackers who log in as customers."],
        ["Credential stuffing defense", "Blocking automated logins with reused breached passwords."],
        ["Identity proofing & KYC", "Verifying real-world identity at signup, required in finance."],
        ["Bot management", "Telling humans from automation on login and signup flows."]
      ]},
    { n: "Identity Threat Detection & Response", d: "Detecting attacks that abuse identity systems themselves.",
      k: [
        ["Kerberos attacks", "Kerberoasting, golden and silver tickets, and their detection."],
        ["Credential theft techniques", "Pass-the-hash, pass-the-ticket, and LSASS dumping."],
        ["Token & session theft", "Stolen cookies and refresh tokens that bypass MFA entirely."],
        ["Identity posture management", "Finding risky configurations and dormant privileged accounts before attackers do."]
      ]}
  ]
},
{
  n: "Network Security", a: "NET", f: ["Protect", "Detect"],
  d: "Controlling what can talk to what, protecting data in transit, and watching traffic for signs of attack.",
  r: ["Network Security Engineer", "Firewall Engineer", "Network Architect", "Network Defense Analyst"],
  c: ["CompTIA Network+", "CompTIA Security+", "CCNA", "CCNP Security", "PCNSE", "Fortinet NSE"],
  s: ["Professor Messer's free Network+ and Security+ courses", "https://www.professormesser.com"],
  k: [
    { n: "Networking Foundations", d: "The plumbing every other security domain assumes you understand.",
      k: [
        ["OSI & TCP/IP models", "The layered model used to reason about where an attack or control sits."],
        ["IP addressing & subnetting", "IPv4/IPv6 addresses, CIDR, and carving networks into subnets."],
        ["Routing & switching", "How packets find their way, and VLANs, ARP, and spanning tree on the LAN."],
        ["Core protocols", "DNS, DHCP, HTTP, TLS, SMTP, and what normal looks like for each."],
        ["Packet analysis", "Reading traffic with Wireshark and tcpdump.", [
          ["Wireshark filters", "Display and capture filters for isolating conversations."],
          ["PCAP investigation", "Reconstructing sessions and files from captured traffic."]
        ]]
      ]},
    { n: "Firewalls & Perimeter", d: "Filtering traffic at network boundaries.",
      k: [
        ["Stateful firewalls", "Tracking connections so only expected return traffic is allowed."],
        ["Next-generation firewalls", "Application awareness, user identity, and inline threat prevention."],
        ["Firewall rule management", "Reviewing, cleaning up, and documenting rule sets that grow for years."],
        ["Proxies & secure web gateways", "Inspecting and filtering outbound web traffic."],
        ["TLS inspection", "Decrypting traffic for inspection, and the privacy and breakage costs it brings."]
      ]},
    { n: "Network Segmentation", d: "Dividing networks so a compromise in one zone cannot spread freely.",
      k: [
        ["VLANs & subnets", "Basic layer-2 and layer-3 separation."],
        ["DMZs", "Buffer zones for internet-facing services."],
        ["Microsegmentation", "Fine-grained, often host-based policy between individual workloads."],
        ["Network access control (802.1X)", "Authenticating devices before they get a network port."]
      ]},
    { n: "Intrusion Detection & Network Monitoring", d: "Watching network traffic for attacks and anomalies.",
      r: ["Network Defense Analyst", "SOC Analyst"], c: ["GCIA"],
      k: [
        ["Signature-based IDS/IPS", "Matching known attack patterns with Snort or Suricata."],
        ["Zeek", "Turning raw traffic into rich, searchable protocol logs."],
        ["Network detection & response", "Behavioral analytics over traffic to spot lateral movement and C2."],
        ["NetFlow & traffic analytics", "Who talked to whom, how much, and when, without full packets."],
        ["Encrypted traffic analysis", "Detecting threats in TLS traffic through metadata and fingerprints like JA3/JA4."]
      ]},
    { n: "Secure Remote Access", d: "Letting remote users and sites connect without exposing the internal network.",
      k: [
        ["VPNs", "IPsec, SSL VPNs, and WireGuard; VPN appliances are a top exploited edge device."],
        ["Zero trust network access", "Per-application brokered access in place of full network tunnels."],
        ["SASE & SSE", "Bundling SWG, CASB, ZTNA, and firewalling as a cloud-delivered service."],
        ["Edge device security", "Hardening and rapidly patching firewalls, VPNs, and other internet-facing appliances."]
      ]},
    { n: "Wireless Security", d: "Securing Wi-Fi and short-range radio.",
      k: [
        ["WPA2 & WPA3", "Wi-Fi encryption standards and their known weaknesses."],
        ["Enterprise Wi-Fi (802.1X/EAP)", "Per-user Wi-Fi authentication through RADIUS."],
        ["Rogue & evil twin access points", "Fake networks that capture credentials or traffic."],
        ["Bluetooth & RF security", "Attacks on Bluetooth, NFC, and other short-range radio."]
      ]},
    { n: "DNS & Email Infrastructure Security", d: "Protecting two protocols that nearly every attack touches.",
      k: [
        ["Email authentication", "Proving mail really comes from your domain.", [
          ["SPF", "Lists which servers may send mail for a domain."],
          ["DKIM", "Cryptographically signs outgoing mail."],
          ["DMARC", "Tells receivers what to do when SPF/DKIM fail, and reports abuse."]
        ]],
        ["Secure email gateways", "Filtering phishing, malware, and spoofing before mail reaches users."],
        ["DNS security", "DNSSEC, protective DNS filtering, and detecting DNS tunneling."],
        ["Domain & registrar security", "Registrar locks and monitoring to prevent domain hijacking."]
      ]},
    { n: "Telecom & Mobile Network Security", d: "Security of carrier networks and the signaling that phones depend on.",
      k: [
        ["SS7 & Diameter attacks", "Abusing legacy signaling protocols to intercept SMS or track phones."],
        ["SIM swapping", "Hijacking a phone number by convincing a carrier to move it to an attacker's SIM."],
        ["5G security", "New architecture, network slicing, and the security model of 5G core networks."],
        ["Rogue base stations", "Fake cell towers (IMSI catchers) that intercept or downgrade connections."]
      ]},
    { n: "DDoS Protection", d: "Keeping services available under floods of malicious traffic.",
      k: [
        ["Volumetric attacks", "Saturating bandwidth, often via reflection and amplification."],
        ["Application-layer attacks", "Exhausting servers with expensive but legitimate-looking requests."],
        ["CDN & scrubbing services", "Absorbing and filtering attack traffic upstream."]
      ]}
  ]
}
);

// Cybersecurity Domain Map — data part 4: OT/IoT, Human Risk, Physical, AI
(window.CYBER = window.CYBER || []).push(
{
  n: "OT, ICS & IoT Security", a: "OT", f: ["Protect", "Detect"],
  d: "Securing machines that act on the physical world: plants, power grids, pipelines, medical devices, vehicles, and smart devices. Safety and uptime come first here.",
  r: ["OT Security Engineer", "ICS Security Analyst", "Embedded Security Engineer", "IoT Security Researcher"],
  c: ["GIAC GICSP", "GIAC GRID", "ISA/IEC 62443 Cybersecurity Fundamentals Specialist"],
  s: "CISA's free ICS virtual training courses, read alongside the Purdue reference model",
  k: [
    { n: "ICS Fundamentals", d: "How industrial control systems work and why they differ from IT.",
      k: [
        ["PLCs, RTUs & HMIs", "The controllers and operator screens that run physical processes."],
        ["SCADA & DCS", "Supervisory systems for distributed sites versus single plants."],
        ["Purdue model", "The layered reference architecture from field devices up to enterprise IT."],
        ["Safety vs security", "Availability and physical safety outrank confidentiality in OT."],
        ["Safety instrumented systems", "Independent systems that shut processes down safely, and attacks on them."]
      ]},
    { n: "Industrial Protocols", d: "Protocols designed for reliability, mostly without authentication.",
      k: [
        ["Modbus", "The old, simple, unauthenticated workhorse protocol."],
        ["DNP3", "Common in electric and water utilities."],
        ["OPC UA", "A modern protocol with built-in security options."],
        ["EtherNet/IP & PROFINET", "Industrial Ethernet protocols in manufacturing."]
      ]},
    { n: "OT Security Controls", d: "Protecting environments where you often cannot patch or reboot.",
      k: [
        ["IT/OT segmentation", "Separating plant networks from corporate IT, with an industrial DMZ."],
        ["OT asset visibility", "Passive network monitoring to inventory devices without disrupting them."],
        ["Vendor remote access", "Controlling and recording third-party access to plant systems."],
        ["Compensating controls", "Protecting systems that cannot be patched for years."],
        ["OT incident response", "Response plans that put safety and operations engineers in the room."]
      ]},
    { n: "OT Standards & Regulation", d: "Frameworks specific to industrial and critical infrastructure.",
      k: [
        ["ISA/IEC 62443", "The core series of standards for industrial automation security."],
        ["NERC CIP", "Mandatory standards for the North American bulk electric system."],
        ["NIST SP 800-82", "Guide to operational technology security."],
        ["TSA & sector directives", "Security requirements for pipelines, rail, and other sectors."]
      ]},
    { n: "OT Threat Landscape", d: "The attacks that shaped the field.",
      k: [
        ["Landmark incidents", "Stuxnet, the Ukraine grid attacks, and Triton/Trisis."],
        ["ICS-specific malware", "Industroyer, Pipedream/Incontroller, and similar toolkits."],
        ["Ransomware in OT", "IT-side ransomware that halts production, as at Colonial Pipeline."]
      ]},
    { n: "IoT Security", d: "Billions of connected devices with long lives and weak defaults.",
      k: [
        ["Device hardening", "Removing default credentials and unnecessary services."],
        ["Secure firmware updates", "Signed, reliable over-the-air updates."],
        ["IoT network isolation", "Keeping devices on their own segments."],
        ["IoT regulation & labeling", "Rules like the EU Cyber Resilience Act and the US Cyber Trust Mark."],
        ["Consumer smart-home security", "Cameras, routers, and voice assistants in homes."]
      ]},
    { n: "Embedded & Hardware Security", d: "Security of the chips and firmware inside devices.",
      r: ["Embedded Security Engineer", "Hardware Security Researcher"],
      k: [
        ["Firmware analysis", "Extracting and reverse engineering device firmware."],
        ["Debug interfaces", "Accessing devices through UART, JTAG, and SWD."],
        ["Secure boot on embedded devices", "Chains of trust on microcontrollers."],
        ["Fault injection & side channels", "Glitching voltage or clocks and measuring power to extract secrets."]
      ]},
    { n: "Sector-Specific Systems", d: "Industries with their own cyber-physical concerns.",
      k: [
        ["Medical device security", "FDA premarket cybersecurity requirements and hospital device risk."],
        ["Automotive security", "Vehicle networks (CAN bus) and ISO/SAE 21434."],
        ["Aviation & maritime", "Avionics, ship systems, and GPS spoofing."],
        ["Space systems", "Satellite and ground-station security."],
        ["Building management systems", "HVAC, elevators, and access systems on the network."]
      ]}
  ]
},
{
  n: "Human Risk & Security Awareness", a: "HUM", f: ["Govern", "Protect"],
  d: "The people side of security: how staff, executives, and their families are targeted, and how to change the behaviors that lead to breaches.",
  r: ["Security Awareness Manager", "Human Risk Manager", "Security Culture Lead", "Insider Risk Analyst", "Executive Protection (Digital) Specialist"],
  c: ["SANS Security Awareness Professional (SSAP)", "CompTIA Security+"],
  s: "Perry Carpenter, Transformational Security Awareness; SANS's annual Security Awareness Report",
  k: [
    { n: "Security Awareness Programs", d: "Training and campaigns that build secure habits.",
      r: ["Security Awareness Manager"],
      k: [
        ["Training design", "Short, relevant, role-specific content instead of annual compliance videos."],
        ["Phishing simulations", "Testing and teaching recognition, and the ethics of how it is done."],
        ["Measuring behavior change", "Reporting rates and real incident trends rather than completion rates."],
        ["Role-based training", "Extra depth for finance, admins, developers, and executives."]
      ]},
    { n: "Security Culture", d: "The shared norms that decide what people do when no one is watching.",
      k: [
        ["Culture assessment", "Surveying and measuring attitudes toward security."],
        ["Security champions networks", "Volunteers across the business who carry security into their teams."],
        ["Just culture & reporting", "Making it safe to report mistakes quickly."],
        ["Security as enabler", "Positioning the security team as helpful rather than obstructive."]
      ]},
    { n: "Social Engineering Defense", d: "Helping people resist manipulation.",
      k: [
        ["Phishing & business email compromise", "Recognizing fraudulent emails and payment requests."],
        ["Vishing & deepfake fraud", "Voice phishing, including AI-cloned voices and video of executives."],
        ["Help desk impersonation", "Attackers calling IT support to reset passwords and MFA."],
        ["Payment verification procedures", "Out-of-band callbacks before moving money or changing bank details."]
      ]},
    { n: "Insider Risk", d: "Risk from people who already have legitimate access, whether malicious or careless.",
      r: ["Insider Risk Analyst"],
      k: [
        ["Insider risk indicators", "Behavioral and technical signals that warrant attention."],
        ["Insider risk programs", "Cross-functional programs with HR, legal, and security."],
        ["Departing-employee risk", "Data taken around resignation and offboarding."],
        ["Privacy & ethics of monitoring", "Balancing employee monitoring with trust and law."]
      ]},
    { n: "Executive & Personal Digital Protection", d: "Protecting leaders, high-net-worth individuals, and their families, whose personal lives are the attack surface.",
      r: ["Executive Protection (Digital) Specialist", "Personal Cybersecurity Consultant"],
      k: [
        ["Digital footprint reduction", "Removing personal data from data brokers and public records."],
        ["Personal device & home network hardening", "Securing family phones, laptops, routers, and smart-home devices."],
        ["Personal account security", "Password managers, passkeys, and MFA on personal email, banking, and social accounts."],
        ["Travel security", "Device and data precautions for travel, especially across borders."],
        ["Doxxing, swatting & harassment response", "Preparing for and responding to targeted threats against a person."],
        ["Family office threat models", "Wire fraud, impersonation, and staff-targeted attacks on wealthy families and their offices."]
      ]},
    { n: "Usable Security", d: "Designing security that people can and will actually use.",
      k: [
        ["Security UX", "Making secure choices the easy, default ones."],
        ["Security fatigue", "Why too many prompts and rules produce worse behavior."],
        ["Nudges & choice architecture", "Small design changes that steer behavior."]
      ]},
    { n: "Security Communication", d: "Explaining risk so people act on it.",
      k: [
        ["Communicating risk to leadership", "Translating technical findings into business decisions."],
        ["Incident communications", "Telling staff, customers, and the public what happened, clearly and honestly."],
        ["Security content & storytelling", "Newsletters, internal campaigns, and explainers that people actually read."]
      ]}
  ]
},
{
  n: "Physical Security", a: "PHY", f: ["Protect"],
  d: "Guarding the buildings, hardware, and people that every digital system depends on.",
  r: ["Physical Security Manager", "Security Systems Integrator", "Physical Penetration Tester", "Converged Security Manager"],
  c: ["ASIS PSP", "ASIS CPP"],
  s: "ASIS International's Protection of Assets body of knowledge",
  k: [
    { n: "Facility Access Control", d: "Controlling who gets into which spaces.",
      k: [
        ["Badge & card systems", "Proximity and smart cards, and how weak RFID cards get cloned."],
        ["Entry controls", "Mantraps, turnstiles, and anti-passback."],
        ["Visitor management", "Registering, escorting, and logging visitors."],
        ["Tailgating prevention", "Stopping people from following others through secured doors."]
      ]},
    { n: "Surveillance & Detection", d: "Seeing and recording what happens on site.",
      k: [
        ["CCTV & video analytics", "Camera placement, retention, and automated detection."],
        ["Intrusion alarms", "Sensors on doors, windows, and spaces."],
        ["Security operations & guarding", "Monitoring centers and on-site security staff."]
      ]},
    { n: "Data Center & Hardware Protection", d: "Protecting the physical home of systems and data.",
      k: [
        ["Data center physical controls", "Layered perimeters, cages, and biometric access."],
        ["Environmental protection", "Power, cooling, fire suppression, and flood protection."],
        ["Device theft & tamper evidence", "Protecting laptops and spotting tampered hardware."],
        ["Secure media destruction", "Shredding and degaussing drives and paper."]
      ]},
    { n: "Physical Security Design", d: "Planning protection into buildings and sites.",
      k: [
        ["CPTED", "Crime Prevention Through Environmental Design: lighting, sightlines, and territoriality."],
        ["Layered physical defense", "Perimeter, building, floor, and room as successive layers."],
        ["Locks & physical bypass", "How locks work and how they are picked, bypassed, or shimmed."]
      ]},
    { n: "Converged Security", d: "Joining physical and cyber security, which increasingly share networks and threats.",
      k: [
        ["Converged security programs", "One leader and risk view across physical and cyber."],
        ["Networked physical systems", "Securing IP cameras, badge controllers, and building systems as IT assets."],
        ["Workplace violence & executive protection", "Physical protection of people, coordinated with digital threat monitoring."]
      ]}
  ]
},
{
  n: "AI & ML Security", a: "AI", f: ["Govern", "Protect"],
  d: "Securing AI systems, defending against AI-enabled attacks, and using AI in defense. The fastest-moving area on this map.",
  r: ["AI Security Engineer", "AI Red Teamer", "ML Security Researcher", "AI Governance Lead"],
  c: ["IAPP AIGP", "ISO/IEC 42001 Lead Implementer", "The field is too young for a settled technical certification"],
  s: ["OWASP Top 10 for LLM Applications, then MITRE ATLAS", "https://genai.owasp.org"],
  k: [
    { n: "LLM Application Security", d: "Vulnerabilities in applications built on large language models.",
      k: [
        ["Prompt injection", "Instructions hidden in input that hijack the model.", [
          ["Direct prompt injection", "A user typing instructions that override the system's intent."],
          ["Indirect prompt injection", "Malicious instructions planted in web pages, emails, or documents the model reads."]
        ]],
        ["Jailbreaking", "Getting a model to ignore its safety guidelines."],
        ["Sensitive information disclosure", "Models leaking system prompts, training data, or other users' data."],
        ["Insecure output handling", "Trusting model output in code, queries, or HTML without validation."],
        ["RAG security", "Access control and poisoning risks in retrieval-augmented generation."]
      ]},
    { n: "Agentic AI Security", d: "Security when AI systems take actions with tools and credentials, not only produce text.",
      k: [
        ["Excessive agency", "Agents given more tools and permissions than their task needs."],
        ["Tool sandboxing & permissions", "Constraining what an agent can execute, read, and send."],
        ["Agent identity & authorization", "Giving agents their own scoped, auditable credentials."],
        ["Tool & MCP supply chain", "Risks from third-party tools and servers that agents connect to."],
        ["Human-in-the-loop controls", "Requiring approval for consequential agent actions."]
      ]},
    { n: "Adversarial Machine Learning", d: "Attacks on how models learn and predict.",
      k: [
        ["Evasion attacks", "Inputs crafted to make a model misclassify, such as adversarial examples."],
        ["Data poisoning", "Corrupting training data to plant backdoors or degrade behavior."],
        ["Model extraction", "Stealing a model's behavior through its API."],
        ["Model inversion & membership inference", "Recovering training data, or proving a record was in it."]
      ]},
    { n: "AI Supply Chain Security", d: "Trust in the models, datasets, and libraries an AI system is built from.",
      k: [
        ["Model provenance", "Knowing where a model came from and whether it was altered."],
        ["Malicious model files", "Code execution hidden in model formats like Python pickle."],
        ["Dataset integrity", "Verifying training and fine-tuning data."],
        ["AI bill of materials", "Documenting models, data, and dependencies (AI-BOM)."]
      ]},
    { n: "AI Red Teaming & Evaluation", d: "Testing AI systems for security and safety failures before attackers or users find them.",
      r: ["AI Red Teamer"],
      k: [
        ["AI red teaming methods", "Structured adversarial testing of models and AI applications."],
        ["Automated attack tooling", "Tools that generate and score attacks at scale (e.g. PyRIT, garak)."],
        ["Security evaluations & benchmarks", "Repeatable measurements of resistance to injection and misuse."]
      ]},
    { n: "AI Governance & Risk", d: "Policies, laws, and frameworks for responsible AI use.",
      r: ["AI Governance Lead"], c: ["IAPP AIGP", "ISO/IEC 42001 Lead Implementer"],
      k: [
        ["NIST AI Risk Management Framework", "A voluntary US framework for managing AI risk."],
        ["EU AI Act", "Risk-tiered EU regulation of AI systems."],
        ["ISO/IEC 42001", "A management-system standard for AI, the 27001 of AI."],
        ["AI acceptable use & shadow AI", "Policies on which AI tools staff may use with which data."],
        ["Model risk management", "Inventory, validation, and monitoring of models in use."]
      ]},
    { n: "AI in Security Operations", d: "AI used by defenders, and by attackers.",
      k: [
        ["AI-assisted triage & investigation", "Using LLMs to summarize alerts and speed investigations."],
        ["AI in detection engineering", "Generating and tuning detections with model help."],
        ["AI-enabled attacks", "Automated phishing, deepfakes, and faster exploit development."],
        ["Autonomous security agents", "Agents that act on findings, and the oversight they need."]
      ]},
    { n: "AI Threat Frameworks", d: "Shared catalogs of AI attacks.",
      s: ["MITRE ATLAS", "https://atlas.mitre.org"],
      k: [
        ["OWASP Top 10 for LLM Applications", "The most-cited list of LLM application risks."],
        ["MITRE ATLAS", "An ATT&CK-style matrix of tactics and techniques against AI systems."],
        ["OWASP Agentic AI threats", "Emerging guidance on threats specific to autonomous agents."]
      ]}
  ]
}
);

// ============================================================
// Single source of truth for site content.
// Every fact here traces to Pauloes' resume anchor registry —
// nothing invented. Bracketed TODOs mark numbers he can add later.
// ============================================================

export const site = {
  name: "Pauloes Berhe",
  tagline: "Technical Product Manager · Founder",
  location: "New York, NY",
  email: "pauloes@btechs.io",
  linkedin: "https://linkedin.com/in/pauloes",
  github: "https://github.com/pauloes-btechs",
  org: "https://btechs.io",
  url: "https://pauloes.com",
  summary:
    "Technical product manager with 12+ years experience shipping platform products at an enterprise scale. For the past two years, founded mission-driven Bitcoin startups backed by Jack Dorsey's #startsmall initiative and MIT's Digital Currency Initiative — owning the entire product lifecycle, from customer discovery with universities, merchants, and policymakers through roadmap, build, launch, and adoption. Founder scope sharpened the product judgment behind an already deep technical track record. Comfortable owning both the product roadmap and the infrastructure underneath it.",
};

export const stats = [
  { n: ">90%", l: "Transaction fees cut by settlement product" },
  { n: "1M+", l: "Monthly users on 20+ Bloomberg properties" },
  { n: "$2.8M", l: "Infrastructure program uncovered & led" },
  { n: "100%", l: "Audit pass rate across privacy & security" },
];

export const roles = [
  {
    slug: "btechs",
    darkLogos: true,
    company: "BTechs",
    badge: { mark: "BT", hue: "green" },
    logo: { src: "/logos/btechs.png", wide: true, dark: true, onDark: "/logos/btechs-transparent.png" },
    title: "Founder & Technical Lead",
    kind: "founder",
    dates: "Dec 2025 – Present",
    location: "New York, NY",
    context:
      "MIT-backed New York charitable nonprofit building resilient, self-sovereign digital and financial infrastructure and delivering security- and privacy-focused, equitable AI/ML education.",
    card:
      "Product Owner and Technical Lead of the DCI Global Research Map — the public platform mapping MIT DCI's global Bitcoin research network — plus NEARAuth, KYAgent, and Foundry, an AI software factory.",
    lede:
      "BTechs is an MIT-backed New York charitable nonprofit delivering public-interest technology: resilient, self-sovereign digital and financial infrastructure for individuals, community organizations, and nonprofits, and security- and privacy-focused, equitable AI/ML education.",
    responsibilities: [
      "Product Owner and Technical Lead for the DCI Global Research Map, the public platform mapping MIT DCI's global Bitcoin research network — owned from concept through launch.",
      "Lead the map's Global Mapping committee — PhD researchers and professors spanning computer science, mathematics, environmental science, law, government banking, philosophy, and electrical engineering — running customer interviews that define product features, attestation processes, and product requirements; grew research-database entries 600% month over month across 118 institutions and 134 researchers.",
      "Architect and operate the full production stack: React and TypeScript on a PostgreSQL/Supabase database, Vercel hosting and deployments, and GitHub-based source control and CI/CD, from local development through production.",
      "Built NEARAuth at the NEAR Private AI Hackathon NYC — a privacy identity layer that gives every signup its own email alias and generated password, stores credentials in an AES-256-GCM vault, flags which company shared an alias, and anchors a Merkle-batched audit trail to a NEAR Testnet contract; about 85 automated tests across the extension, contract, and LangGraph privacy assistant.",
      "Led product and technical architecture for KYAgent, a continuous Know-Your-Agent compliance system for AI agents that move money — Ed25519 agent identity, delegated authority, a seven-stage investigation pipeline, and change-stream sanctions re-screening on MongoDB Atlas Search, Vector Search, and Change Streams, returning auditable ALLOW / REVIEW / BLOCK decisions.",
      "Designed and built Foundry, an autonomous AI software factory that compiles product briefs into requirements, architecture, and task DAGs, runs specialist agents in isolated git worktrees under a deterministic policy engine, executes the tests, and requires independent review and human approval before integration; delivered KYAgent through it.",
      "Shipped further products through BTechs — a noncustodial Bitcoin and Lightning wallet, an AI-narrated GitHub newsroom, a fair-allocation app for group rentals, and a bike-lane robotics concept — each with automated tests and a public demo.",
      "Lead product and technical consulting engagements for individual and nonprofit clients — web platforms, cloud environments, and development workflows from requirements through launch.",
      "Design and teach applied AI/ML workshops on Google Cloud: Introduction to AI and Machine Learning, Preparing Data for ML APIs, Creating and Evaluating ML Models with BigQuery ML (classification and forecasting), and Dialogflow conversational agents.",
      "Co-lead BTechs' global Bitcoin education program — workshops building community capacity for self-custody and sovereign financial tooling.",
      "Built a strategic developer partnership with Btrust, the Bitcoin trust that manages 500 BTC, working with developers on the ground in Abuja, Nigeria, and trading trainings for developers in Bitcoin and AI/ML.",
      "Represent BTechs at industry events and speaking engagements; cultivate relationships with leading Bitcoin researchers worldwide.",
    ],
    skills: [
      "Zero-to-one product ownership", "AI-native delivery", "Multi-agent orchestration",
      "Full-stack architecture", "PostgreSQL / Supabase", "MongoDB Atlas", "NEAR / Rust",
      "Vercel", "GitHub CI/CD", "Google Cloud AI/ML", "BigQuery ML", "Curriculum design",
      "Community & research partnerships", "Nonprofit leadership",
    ],
    vendorsHeading: "The Global Mapping Committee",
    vendorsSub:
      "The committee I lead on the DCI Global Research Map — PhD researchers and professors hailing from these institutions, spanning computer science, mathematics, environmental science, law and government banking, philosophy, and electrical engineering. Coordinated as MIT DCI Global Research Network Global Mapping committee lead.",
    vendors: [
      { name: "MIT Media Lab", logo: "/logos/unis/mitmedialab.png", logoDark: "/logos/dark/unis/mitmedialab.png" },
      { name: "Georgia Tech", logo: "/logos/unis/georgiatech.png", logoDark: "/logos/dark/unis/georgiatech.png" },
      { name: "Reed College" },
      { name: "CU Boulder", logo: "/logos/unis/boulder.png", logoDark: "/logos/dark/unis/boulder.png" },
      { name: "McMaster University", logo: "/logos/unis/mcmaster.png", logoDark: "/logos/dark/unis/mcmaster.png" },
      { name: "University of Central Florida", logo: "/logos/unis/ucf.png", logoDark: "/logos/dark/unis/ucf.png" },
      { name: "Old Dominion University · VMASC", logo: "/logos/unis/odu.png", logoDark: "/logos/dark/unis/odu.png" },
      { name: "SUNY Nassau", logo: "/logos/unis/nassau.png", logoDark: "/logos/dark/unis/nassau.png" },
      { name: "University of Wyoming", logo: "/logos/unis/wyoming.png", logoDark: "/logos/dark/unis/wyoming.png" },
    ],
    links: [
      { label: "DCI Global Research Map (live)", href: "https://dci-global-research-map.vercel.app/" },
      { label: "Repository — Btechs-org/DCI-Global-Research-Map", href: "https://github.com/Btechs-org/DCI-Global-Research-Map" },
      { label: "MIT DCI — new Global Research Network announcement", href: "https://www.dci.mit.edu/posts/new-research-network" },
      { label: "NEARAuth (live demo)", href: "https://pauloes-btechs.github.io/NEARAuth/" },
      { label: "KYAgent (live console)", href: "https://pauloes-btechs.github.io/KYAgent/live/" },
      { label: "btechs.io", href: "https://btechs.io" },
      { label: "Btrust — developer partnership", href: "https://www.btrust.tech/" },
    ],
  },
  {
    slug: "bitcoin-innovation-hub",
    darkLogos: true,
    company: "Bitcoin Innovation Hub",
    badge: { mark: "₿", hue: "orange" },
    logo: { src: "/logos/bitcoin.svg" },
    title: "Co-Founder & CEO",
    kind: "founder",
    dates: "Mar 2024 – Jul 2026",
    location: "Kampala, Uganda · Remote (New York, NY)",
    context:
      "Bitcoin technology and financial-inclusion firm backed by a three-year, $300K grant from Jack Dorsey's #startsmall (fiscal sponsor: Human Rights Foundation).",
    card:
      "Backed by a three-year, $300K #startsmall grant. Designed and shipped a Bitcoinized settlement product on BTCPayServer that cut transaction fees by more than 90% for small businesses.",
    lede:
      "The Bitcoin Innovation Hub was a Kampala-based Bitcoin technology and financial-inclusion firm, backed by a three-year $300,000 grant from Jack Dorsey's #startsmall initiative, empowering individuals, businesses, and communities — with a focus on refugee economic opportunity — to harness Bitcoin.",
    responsibilities: [
      "Worked backwards from small businesses priced out of card rails: designed and shipped a Bitcoinized inventory and settlement product on BTCPayServer that cut transaction fees by more than 90%, improving liquidity and bringing modern asset management within reach.",
      "Worked with vendors to implement point-of-sale systems and bespoke payment integrations, including stablecoin acceptance and Stripe on client digital platforms.",
      "Built a web platform for vessel tracking on open AIS data, integrating the AISHub and MarineTraffic APIs to monitor shipping in and out of the Red Sea across the Bab el-Mandeb Strait, the Gulf of Aden, and the Suez Canal, groundwork for introducing tokenization of real-world assets.",
      "Built and delivered the Hub's financial-literacy and Bitcoin education program, graduating more than 1,000 refugees with diplomas covering practical financial skills and peer-to-peer Bitcoin transactions.",
      "Ran intensive two-day developer workshops for 125+ third- and fourth-year computer science students — granting 100+ Blockstream Jade hardware wallets to students and two Bitcoin miners to the university — from which student teams went on to lead four flagship builds: Bitcoin-powered savings and micro-investment apps, remittance platforms, point-of-sale solutions, and real-world-asset tokenization.",
      "Validated product direction and prioritized roadmap investments through customer research and stakeholder interviews with universities, merchants, developers, and policymakers.",
      "Authored product documentation, implementation guides, and deployment automation enabling client engineering teams to stand up and operate their own infrastructure independently.",
      "Raised the Hub's founding capital — the three-year, $300K #startsmall grant from Jack Dorsey — and represented the Hub as a public speaker, including the recorded talk Empowering Through Education: Bitcoin's Role in Awareness and Adoption.",
      "Joined the MIT DCI Global Research Network as an Africa lead focused on growing the network across the continent — going on to lead its global growth initiative as Global Mapping committee lead, serving on the Global Workshops committee and coordinating researchers and institutions across jurisdictions.",
    ],
    skills: [
      "Payments product design", "BTCPayServer", "Settlement models", "Stablecoin & Stripe integrations",
      "Customer discovery", "Stakeholder research", "Developer enablement", "Grant-funded delivery",
      "Financial inclusion", "Research-network leadership",
    ],
    vendorsHeading: "Partners, Donors & Sponsors",
    vendorsSub:
      "The network behind the Hub — grant funders, technology partners, and research institutions, from the three-year #startsmall grant to the MIT and Kampala ends of the mission.",
    vendors: [
      { name: "#startsmall", logo: "/logos/hub/startsmall.png", logoDark: "/logos/dark/hub/startsmall.png" },
      { name: "Human Rights Foundation", logo: "/logos/hub/hrf.png", logoDark: "/logos/dark/hub/hrf.png" },
      { name: "HRF Bitcoin Development Fund", logo: "/logos/hub/hrf-bdf.png", logoDark: "/logos/dark/hub/hrf-bdf.png" },
      { name: "Blockstream", logo: "/logos/hub/blockstream.png", logoDark: "/logos/dark/hub/blockstream.png" },
      { name: "MIT Digital Currency Initiative", logo: "/logos/hub/mitdci.png", logoDark: "/logos/dark/hub/mitdci.png" },
      { name: "MIT Media Lab", logo: "/logos/unis/mitmedialab.png", logoDark: "/logos/dark/unis/mitmedialab.png" },
      { name: "Sphinx Chat", logo: "/logos/hub/sphinx.png", logoDark: "/logos/dark/hub/sphinx.png" },
      { name: "Stakwork", logo: "/logos/hub/stakwork.png", logoDark: "/logos/dark/hub/stakwork.png" },
      { name: "Makerere University", logo: "/logos/hub/makerere.png", logoDark: "/logos/dark/hub/makerere.png" },
    ],
    links: [
      { label: "#startsmall grant tracker (public record)", href: "https://docs.google.com/spreadsheets/d/1-ycOLoA496Qj37IHJvrXO3Vg2ETvMphtRGjyv2FNn8c/edit?gid=0#gid=0&range=C104" },
      { label: "btchubafrica.com (archive)", href: "https://btchubafrica.com/about-us/" },
      { label: "Talk — Empowering Through Education: Bitcoin's Role in Awareness and Adoption", href: "https://www.youtube.com/watch?v=NubSrCXgmdk&t=1280s" },
    ],
  },
  {
    slug: "bloomberg",
    darkLogos: true,
    company: "Bloomberg LP",
    badge: { mark: "BL", hue: "blue" },
    logo: { src: "/logos/bloomberg.svg", wide: true, onDark: "/logos/bloomberg-white.svg" },
    title: "Senior Technical Product Manager",
    kind: "enterprise",
    dates: "Jun 2022 – Feb 2024",
    location: "New York, NY",
    context: "Digital platform ownership across Bloomberg's Law, Tax, and Government verticals.",
    card:
      "Owned 20+ digital properties and 1,000+ pages serving 1M+ monthly users; delivered over 200 features with a 100% pass rate across six GDPR/CCPA audits.",
    lede:
      "At Bloomberg I owned the full lifecycle of the company's digital platform across its financial verticals — 20+ properties and more than 1,000 pages serving over a million monthly users — where compliance was treated as part of the product, not a review at the end.",
    responsibilities: [
      "Built and managed over 20 company websites and 1,000+ pages serving 1M+ monthly users — defining product requirements, maintaining documentation, prioritizing delivery, and executing against strategic roadmaps.",
      "Shipped the Salesforce Marketing Cloud and SalesWings integration across the Law, Tax, and Government verticals, aligning sales and marketing on CRM-connected lead scoring by urgency and interest and reviving cold leads, lifting sales conversion rates 17% YoY and email CTR 25%.",
      "Led integration and onboarding of Salesforce Marketing Cloud, SalesWings, Webflow, and Asana through legal, procurement, and security review; Webflow campaign landing pages with twice-weekly social posting had Bloomberg Law generating leads 2.5x faster year over year.",
      "Treated compliance as a product requirement, not a review at the end: owned architecture, UX optimization, accessibility, privacy and policy, and technical SEO across the estate, sustaining a 100% pass rate across six GDPR/CCPA audits.",
      "Orchestrated Agile delivery of over 200 features, coordinating engineering teams across time zones and communicating priorities and milestones to technical and executive stakeholders.",
      "Led Scrum ceremonies end to end, sprint planning, estimation and backlog refinement, daily standups, and retrospectives, and owned product documentation in Confluence alongside Google Docs, Sheets, and Slides.",
      "Prioritized the backlog and sprints against OKRs, and reported progress through monthly and quarterly business reviews with executives and keep-informed stakeholders: presentations and reports covering what shipped, what is in flight, and what comes next.",
      "Gated what entered the backlog and what got built based on ROI: sizing engineering and design costs against expected return before work was committed, and prioritizing work that cut tech debt and engineering spend alongside the customer needs carrying the highest return.",
      "Led Bloomberg CORE, a shared parent theme that grew out of the Bloomberg Law redesign: its best elements, mega menus, carousels, and cards, became a component library for every future web build, cutting production and deployment time and engineering cost of new builds by 50%, with updates and patches applied once and inherited identically by every site on the theme.",
      "Ran planning and architecture sessions on whiteboards and Miro to visualize roadmaps, system designs, and next steps, and managed delivery in Jira with engineers and designers: epics, stories, tasks, and bugs, with labels and components giving every project visibility in progress reports.",
      "Built RACI matrices during project planning to assign roles and responsibilities across engineering, design, marketing, legal, and executive stakeholders: one accountable owner per deliverable, consulted parties engaged before decisions were made, and informed groups tied to the right reporting cadence, eliminating ownership ambiguity and duplicated work across distributed teams.",
      "Interviewed customers, Customer Support, and Sales across Bloomberg Law, Tax, and Government to surface product gaps — translating validated needs into roadmap priorities.",
    ],
    skills: [
      "Enterprise platform ownership", "Roadmap strategy", "Agile at scale", "OKR-driven prioritization", "ROI analysis", "Design systems", "Scrum ceremonies", "RACI matrices", "Jira & Confluence", "Miro", "Privacy-by-design",
      "GDPR / CCPA", "Salesforce Marketing Cloud", "Technical SEO", "Accessibility",
      "Executive communication", "Customer discovery",
    ],
    vendorsHeading: "Vendors Onboarded",
    vendorsSub:
      "New vendors brought through legal, procurement, and security review — with onboarding supported or led end to end.",
    vendorsPlacement: "sidebar",
    vendors: [
      { name: "Salesforce Marketing Cloud", logo: "/logos/vendors/salesforce.png", logoDark: "/logos/dark/vendors/salesforce.png" },
      { name: "Webflow", logo: "/logos/vendors/webflow.png", logoDark: "/logos/dark/vendors/webflow.png" },
      { name: "Asana", logo: "/logos/vendors/asana.png", logoDark: "/logos/dark/vendors/asana.png" },
      { name: "SalesWings", logo: "/logos/vendors/saleswings.png", logoDark: "/logos/dark/vendors/saleswings.png" },
    ],
    certifications: [
      {
        name: "Bloomberg Market Concepts (BMC)",
        image: "/certs/bmc.png",
        imageDark: "/certs/dark/bmc.png",
        short: "Bloomberg's core financial markets credential, completed across eight Terminal-based modules.",
        issued: "December 27, 2021",
        url: "https://portal.bloombergforeducation.com/certificates/5mRvGkw64easRkvLjj41ndXQ",
        desc: "Bloomberg's core financial markets credential, built around 150+ Terminal functions and completed across eight modules: Economic Indicators, Currencies, Fixed Income, Equities, Terminal Basics, Commodities, Equity Options, and Portfolio Management.",
      },
      {
        name: "Bloomberg ESG Certificate",
        image: "/certs/esg.png",
        imageDark: "/certs/dark/esg.png",
        short: "ESG investment strategy and regulator-ready sustainability reporting, completed across seven modules.",
        issued: "July 17, 2023",
        url: "https://portal.bloombergforeducation.com/certificates/fgVZyPdcG98KCi63Y77RTGy3",
        desc: "ESG investment strategy and regulator-ready sustainability reporting, completed across seven modules: Introduction to ESG and Sustainable Finance, Researching and Adopting ESG, Negative and Positive Screening, ESG Integration for Fixed Income and for Equities, Corporate Governance and Shareholder Activism, and Reporting Sustainability Activities.",
      },
    ],
    links: [],
  },
  {
    slug: "city-university",
    darkLogos: true,
    company: "City University of Seattle",
    badge: { mark: "CU", hue: "blue" },
    logo: { src: "/logos/cityu.png", wide: true, onDark: "/logos/cityu-light.png" },
    title: "Technical Product Manager & Senior Systems Engineer",
    kind: "enterprise",
    dates: "Mar 2014 – Jun 2022 · part-time consultant to Jul 2023",
    location: "Seattle, WA",
    context: "Eight years owning enterprise infrastructure and its product roadmap end to end.",
    card:
      "Directed the enterprise migration to Azure; uncovered and led a $2.8M infrastructure program; cut $125K in annual datacenter costs — half the department's infrastructure spend.",
    lede:
      "Eight years owning the university's technology estate end to end, from diagramming infrastructure inefficiencies that became a $2.8M modernization program to directing the migration to Microsoft Azure with secure hybrid connectivity and redundant failover, while running tenant-wide security and compliance across Microsoft 365 and passing every annual third-party audit.",
    responsibilities: [
      "Diagrammed the infrastructure until the inefficiencies had nowhere to hide, then built the business case that became a one-year $2.8M program coordinating three vendors, five teams, and ten network products, the anchor of a two-year network infrastructure upgrade delivered through the first U.S.–China tariff war's hardware delays and cost escalations.",
      "Directed the migration to Microsoft Azure Cloud, delivering secure hybrid connectivity via a site-to-site VPN gateway and a redundant tertiary failover environment.",
      "Owned identity and access management for Azure resources and resource groups through Azure RBAC, scoping every role assignment to the least privilege possible.",
      "Built and ran the Azure network layer: virtual networks, VPN gateways, connections, and peerings, network security groups with inbound and outbound firewall rules, subnets, and DNS zones providing tertiary DNS redundancy.",
      "Deployed Azure Virtual Desktop (formerly Windows Virtual Desktop) workspaces for secure access to applications and resources, and gated server resources behind Just-in-Time access.",
      "Ran core network and infrastructure services — Active Directory, DNS, DHCP, switches, firewalls, and wireless — across a hybrid environment of over 100 servers with redundant failover.",
      "Deployed a collaboration platform on Azure DevOps with Terraform and PowerShell-scripted automation to improve repeatability and scalability, cutting time to deploy per infrastructure project by 80% — from 16 hours to just over 3.",
      "Cut annual datacenter and maintenance spend in half — $250K to $125K — by consolidating physical servers onto VMware vSphere/ESXi virtual machines with Nimble NAS/SAN storage, shrinking the footprint from seven full racks to two, and relocating colocation from a downtown datacenter to Sabey's facility 15 miles outside the city for cheaper monthly hosting.",
      "Implemented and administered Azure Active Directory (Entra ID) — SSO, conditional access, dynamic groups, and MFA including FIDO2/YubiKey policies — automating identity provisioning and enforcing security standards.",
      "Served on the university's security committee responsible for change management and the identity lifecycle: onboarding and offboarding users, and governing security groups whose membership auto-provisioned access to applications, file shares, and resources across the Microsoft environment.",
      "Ran hybrid identity across Entra ID, Office 365, and on-premises Active Directory, keeping directories synchronized across every domain controller, local and cloud, through Microsoft Entra Connect (then Azure AD Connect).",
      "Led vendor communications to stand up SAML single sign-on in Entra ID for third-party applications such as Zoom, Blackboard, and Brightspace: exchanging federation metadata and token-signing certificates, configuring sign-on and reply URLs and entity IDs, mapping identity claims such as name and email, and auto-provisioning users against available licenses through SCIM.",
      "Managed the Windows Server and SQL Server estates from Server 2012 through Server 2022, migrating and integrating workloads with Azure through Azure Migrate and System Center, and moving SQL services from on premises to the cloud with backups and restores.",
      "Ran SQL Server maintenance across full, differential, and transaction log backups, and configured networking and security access for instances and databases on least privilege, using group Managed Service Accounts and passwordless authentication.",
      "Owned annual third-party security audits of the Active Directory estate — assessed by McKinsey against ISO 27001, the NIST Cybersecurity Framework (NIST CSF), and SOC 2 — passing every audit, with year-round standards readiness as a core part of the role.",
      "Administered the Microsoft 365 estate end to end — tenant administration across Exchange, Teams, and SharePoint — migrating 65K email accounts to the cloud and owning Office 365 adoption.",
      "Administered enterprise Google Workspace through the Admin console for over a decade alongside the Microsoft 365 estate — tenant configuration, security settings, and user access for the university.",
      "Managed the endpoint fleet through Intune (MDM/MAM) and Autopilot provisioning across Windows, macOS, and mobile devices, enforcing device security and compliance policies.",
      "Ran a two-year enterprise application sunset and migration as solutions architect and technical product manager — modernizing legacy ERP and re-architecting structured data stores.",
      "Oversaw managed service providers and vendors — scoping, escalation, and delivery oversight — while providing direct support to executives and end users.",
      "Retained part-time as a systems engineering consultant through the transition to Bloomberg (Jun 2022 – Jul 2023) to hand off an identity and infrastructure estate administered for eight years — knowledge transfer, access transitions, and escalation support for the successor team.",
    ],
    vendorsHeading: "Vendors & Partners Coordinated",
    vendorsSub:
      "Vendor and partner relations managed across eight years of operations — procurement, managed services, consulting, and audit engagements, twenty relationships in all. A separate, broader surface than the three-vendor $2.8M program above.",
    vendors: [
      { name: "Microsoft", logo: "/logos/vendors/microsoft.png", logoDark: "/logos/dark/vendors/microsoft.png" },
      { name: "VMware", logo: "/logos/vendors/vmware.png", logoDark: "/logos/dark/vendors/vmware.png" },
      { name: "CDW", logo: "/logos/vendors/cdw.png", logoDark: "/logos/dark/vendors/cdw.png" },
      { name: "Symantec", logo: "/logos/vendors/symantec.png", logoDark: "/logos/dark/vendors/symantec.png" },
      { name: "GFI LanGuard" },
      { name: "DocImage" },
      { name: "Iron Mountain", logo: "/logos/vendors/ironmountain.png", logoDark: "/logos/dark/vendors/ironmountain.png" },
      { name: "Zoom", logo: "/logos/vendors/zoom.png", logoDark: "/logos/dark/vendors/zoom.png" },
      { name: "Blackboard", logo: "/logos/vendors/blackboard.png", logoDark: "/logos/dark/vendors/blackboard.png" },
      { name: "D2L Brightspace", logo: "/logos/vendors/brightspace.png", logoDark: "/logos/dark/vendors/brightspace.png" },
      { name: "Virtru", logo: "/logos/vendors/virtru.png", logoDark: "/logos/dark/vendors/virtru.png" },
      { name: "Citrix", logo: "/logos/vendors/citrix.png", logoDark: "/logos/dark/vendors/citrix.png" },
      { name: "Google", logo: "/logos/vendors/google.png", logoDark: "/logos/dark/vendors/google.png" },
      { name: "McKinsey & Company", logo: "/logos/vendors/mckinsey.png", logoDark: "/logos/dark/vendors/mckinsey.png" },
      { name: "Cloudflare", logo: "/logos/vendors/cloudflare.png", logoDark: "/logos/dark/vendors/cloudflare.png" },
      { name: "Sabey", logo: "/logos/vendors/sabey.png", logoDark: "/logos/dark/vendors/sabey.png" },
      { name: "Cisco", logo: "/logos/vendors/cisco.png", logoDark: "/logos/dark/vendors/cisco.png" },
      { name: "Juniper Networks", logo: "/logos/vendors/juniper.png", logoDark: "/logos/dark/vendors/juniper.png" },
      { name: "HP", logo: "/logos/vendors/hp.png", logoDark: "/logos/dark/vendors/hp.png" },
      { name: "Dell", logo: "/logos/vendors/dell.png", logoDark: "/logos/dark/vendors/dell.png" },
    ],
    skills: [
      "Solutions architecture", "Azure cloud migration", "Cost optimization", "Vendor management",
      "Azure DevOps & CI/CD", "PowerShell automation", "Identity & access management", "Azure RBAC & networking", "Azure Virtual Desktop",
      "ERP modernization", "Microsoft 365 administration", "Intune & Autopilot", "Security audits (ISO 27001 · NIST CSF · SOC 2)", "Data governance", "Stakeholder alignment",
      "Defender for Office 365", "Microsoft Sentinel", "Purview DLP", "Conditional Access", "Incident response & remediation", "SAML SSO & SCIM provisioning", "SQL Server administration",
      "Terraform", "VMware vSphere & ESXi", "Nimble NAS/SAN storage",
    ],
    extraPanels: [
      {
        heading: "Microsoft 365 Security & Compliance Operations",
        sub: "Detection, prevention, and remediation across the tenant, 2014–2023. Operated under the product names of the time; listed with their current Microsoft names.",
        bullets: [
          "Ran email threat protection across the tenant through Exchange Online Protection and Microsoft Defender for Office 365 (then Office 365 ATP) — tuning spam and phishing filter policies and thresholds, managing quarantine and release, and using zero-hour auto purge to retract spam and phishing mail already delivered.",
          "Maintained tenant allow and block lists for sender domains and IP ranges, and blocked sign-ins by country and IP range through Entra Conditional Access named locations.",
          "Wrote Microsoft Purview DLP policies (then Office 365 DLP) on sensitive-information types such as Social Security numbers, credit card numbers, dates of birth, and other PII, auto-encrypting outbound email containing them, and enforced tenant-wide compliance policies.",
          "Built anomaly detection and automated remediation in Microsoft Sentinel (then Azure Sentinel) and Entra ID Protection — alerting on unusual-IP and unusual-location sign-ins and auto-blocking risky accounts.",
          "Ran compromised-account investigation and response from the Microsoft Defender portal (then the Office 365 Security & Compliance Center): auditing sign-in activity, inbox rules, and user risk state on suspect accounts, confirming compromise in Entra ID Protection, remediating with forced password resets and revoked sign-in sessions to log out every device, and containing threats through quarantine policies, litigation holds on mailboxes under investigation, and automated investigation and response (AIR) playbooks.",
          "Rolled out two-step verification (MFA) tenant-wide, alongside the FIDO2/YubiKey policies above, and owned the tenant's security settings baseline.",
        ],
      },
    ],
    links: [],
  },
  {
    slug: "google-cloud-fellow",
    darkLogos: true,
    company: "Google",
    title: "Cloud Fellow, Cloud Engineer",
    kind: "fellowship",
    badge: { mark: "G", hue: "aqua" },
    logo: { src: "/logos/google.svg" },
    dates: "Oct 2021 – Oct 2022",
    location: "Remote",
    context: "Selective 12-week Cloud Career Jump Start fellowship — not an employment role, and never dressed up as one.",
    card:
      "Selected for Google Cloud's Cloud Career Jump Start fellowship — 12 weeks of hands-on GCP aligned to the Associate Cloud Engineer curriculum, with Google Cloud engineers.",
    lede:
      "A selective 12-week Google Cloud fellowship that turned cloud fluency into hands-on GCP practice — compute, storage, networking, IAM, and databases — working directly with Google Cloud practitioners. It's the foundation the BTechs Google Cloud AI/ML teaching practice stands on today.",
    responsibilities: [
      "Selected for Google Cloud's 12-week Cloud Career Jump Start fellowship, completing training aligned with the Associate Cloud Engineer curriculum.",
      "Practiced deploying and managing GCP compute, storage, networking, IAM, and databases through hands-on labs and sessions with Google Cloud engineers.",
      "Applied cloud architecture, security, monitoring, operations, and troubleshooting patterns with Google Cloud practitioners.",
    ],
    skills: [
      "Google Cloud Platform", "Compute & storage", "Cloud networking", "IAM",
      "Cloud databases", "Architecture patterns", "Monitoring & operations", "Troubleshooting",
    ],
    links: [],
  },
  {
    slug: "uw-pm-fellow",
    darkLogos: true,
    company: "University of Washington — Foster School of Business",
    title: "Inclusive Product Management Fellow",
    kind: "fellowship",
    badge: { mark: "UW", hue: "violet" },
    logo: { src: "/logos/uw.svg" },
    dates: "Oct 2021 – Dec 2021",
    location: "Seattle, WA",
    context: "Ten-week program at the UW Product Management Center — one of fifty selected nationally.",
    card:
      "One of fifty selected nationally for the UW Product Management Center's Inclusive PM program — selection that led to a coaching role on business and product frameworks.",
    lede:
      "One of fifty fellows selected nationally for the UW Product Management Center's Inclusive Product Management program — a ten-week deep dive into product frameworks that turned into a coaching seat, working with participants on roadmaps, value propositions, and business cases.",
    responsibilities: [
      "Selected as one of fifty fellows nationally for the UW Product Management Center's Inclusive Product Management program.",
      "Coached participants on business and product frameworks, roadmaps, and value propositions after selection led to a coaching role.",
    ],
    skills: [
      "Product frameworks", "Roadmapping", "Value propositions", "Business cases",
      "Coaching & mentorship", "Inclusive product practice",
    ],
    links: [],
  },
];

export const timeline = [
  { label: "City University of Seattle", start: 2014.2, end: 2023.5, color: "blue" },
  { label: "Google Cloud fellowship", start: 2021.75, end: 2022.75, color: "aqua" },
  { label: "UW Inclusive PM fellowship", start: 2021.75, end: 2021.95, color: "aqua" },
  { label: "Bloomberg LP", start: 2022.42, end: 2024.1, color: "blue" },
  { label: "Bitcoin Innovation Hub", start: 2024.17, end: 2026.5, color: "green" },
  { label: "BTechs", start: 2025.92, end: null, color: "green" }, // null = present
];

export const credentials = [
  "Google Machine Learning Engineer track (expected 2026)",
  "Google Cloud Career Jump Start fellowship (2022)",
  "Advanced Certified Scrum Product Owner (CSPO), CSM (2023)",
  "Microsoft: Azure Fundamentals, Azure DevOps, Office 365 Fundamentals (2022)",
  "UW Certificate in Data Modeling & Warehousing",
];

// ============================================================
// The Story — scroll-journey chapters, chronological.
// Each chapter maps to a role page; `era` themes its backdrop.
// ============================================================
export const story = [
  {
    slug: "city-university",
    era: "foundation",
    year: "2014",
    heading: "The foundation: eight years inside the machine",
    text:
      "It starts in Seattle, inside a university's entire technology estate. Eight years as a Technical Product Manager & Senior Systems Engineer, diagramming infrastructure until the inefficiencies had nowhere to hide. That diagramming became a one-year, $2.8M modernization program coordinating three vendors, Sabey, Cisco, and Juniper, alongside five teams and ten network products, with hardware procured straight through the first U.S.–China tariff war's delays and price shocks. Then the cloud: a directed migration to Azure with hybrid connectivity and redundant failover. Annual spend was halved from $250K to $125K, seven racks were consolidated to two, and deployment time was cut by 80% through Terraform and PowerShell automation. Beneath it all ran a tenant-wide security and compliance operation across Microsoft 365: threat protection tuned in Exchange Online Protection and Defender; Purview DLP policies auto-encrypting sensitive outbound mail; Sentinel catching unusual sign-ins and auto-blocking risky accounts; compromised accounts investigated and remediated from the Defender console with forced password resets and revoked sessions; and MFA rolled out to every account. And every year, the Active Directory estate faced a McKinsey security audit measured against ISO 27001, the NIST Cybersecurity Framework, and SOC 2. Every year, it passed.",
    stat: { n: "$2.8M", l: "program uncovered by his own diagrams" },
  },
  {
    slug: "google-cloud-fellow",
    era: "fellowship",
    year: "2021",
    heading: "The sharpening: Google Cloud fellowship",
    text:
      "2021 was deliberate sharpening. Selected as one of fifty nationally for Google Cloud's 12-week Cloud Career Jump Start fellowship — hands-on GCP with Google's own engineers, aligned to the Associate Cloud Engineer curriculum. Compute, storage, networking, IAM, and databases, practiced until cloud fluency became cloud instinct — the foundation the BTechs teaching practice stands on today.",
    stat: { n: "1 of 50", l: "selected nationally — Google Cloud fellowship" },
  },
  {
    slug: "uw-pm-fellow",
    era: "fellowship",
    year: "2021",
    heading: "The craft: UW Inclusive Product Management",
    text:
      "And in the same season, product craft. Chosen as one of fifty nationally for the University of Washington's Inclusive Product Management fellowship at the Foster School — a ten-week deep dive into roadmaps, value propositions, and business cases, where selection turned into a coaching seat working with other participants. Infrastructure depth on one hand, product craft on the other — the two tracks this whole story braids together.",
    stat: { n: "1 of 50", l: "selected nationally — UW Inclusive PM" },
  },
  {
    slug: "bloomberg",
    era: "enterprise",
    year: "2022",
    heading: "The proving ground: Bloomberg scale",
    text:
      "Then the biggest stage in financial information. Senior Technical Product Manager owning 20+ digital properties and over 1,000 pages serving more than a million monthly users across Bloomberg's Law, Tax, and Government verticals. Over 200 features shipped through distributed teams across time zones, and a 100% pass rate across six GDPR/CCPA audits, because compliance was built into the product rather than inspected at the end. New vendors, Salesforce Marketing Cloud, SalesWings, Webflow, and Asana, were brought through legal, procurement, and security review and put to work: CRM-connected lead scoring lifted sales conversions 17% year over year, email click-through rose 25%, and Bloomberg Law generated leads 2.5x faster.",
    stat: { n: "1M+", l: "monthly users across the estate" },
  },
  {
    slug: "bitcoin-innovation-hub",
    era: "founder",
    year: "2024",
    heading: "The leap: Kampala, a grant from Jack Dorsey",
    text:
      "Then the leap founders talk about. Co-founding the Bitcoin Innovation Hub in Kampala, Uganda — a financial-inclusion firm backed by a three-year, $300K grant from Jack Dorsey's #startsmall — run remotely from New York. The flagship: a Bitcoinized inventory and settlement product on BTCPayServer that cut transaction fees by more than 90%, putting modern asset management within reach of small businesses and refugee communities the traditional rails had priced out.",
    stat: { n: ">90%", l: "transaction fees cut for small businesses" },
  },
  {
    slug: "btechs",
    era: "founder",
    year: "2025",
    heading: "Now: BTechs, and the map of a global movement",
    text:
      "Which brings the story to now. BTechs — a New York charitable nonprofit building resilient, self-sovereign digital and financial infrastructure, and teaching security- and privacy-focused, equitable AI/ML on Google Cloud. Its flagship is the DCI Global Research Map: the public platform charting MIT DCI's worldwide Bitcoin research network, owned as Product Owner and Technical Lead from concept through production — PostgreSQL/Supabase, Vercel, GitHub CI/CD. The founder chapter isn't a detour from the enterprise track record. It's what that track record was for.",
    stat: { n: "Live", l: "dci-global-research-map.vercel.app" },
  },
];

// ============================================================
// Future sections — fill these in and they render automatically
// on the home page (same card format as the others).
// kind: "nonprofit" and kind: "freelance" are already styled.
// Example:
// export const extraWork = [
//   {
//     slug: "my-nonprofit-project",   // give it a unique slug
//     company: "Org Name",
//     title: "Role Title",
//     kind: "nonprofit",              // or "freelance"
//     badge: { mark: "XX", hue: "green" },
//     dates: "2024 – Present",
//     location: "New York, NY",
//     card: "One-sentence card summary.",
//     lede: "Longer intro paragraph for the detail page.",
//     responsibilities: ["...", "..."],
//     skills: ["...", "..."],
//     links: [],
//   },
// ];
export const extraWork = [];

// ============================================================
// Portfolio — sites built or owned, grouped by arena.
// Screenshots live in /public/portfolio/. Feature lines trace to
// the resume anchor registry + each site's own presentation —
// edit freely, the /portfolio page renders whatever is here.
// ============================================================
export const portfolio = {
  kicker: "// portfolio · products & sites shipped, 2022 → now",
  heading: "Portfolio",
  // counts are computed from the data in app/portfolio/page.js — keep this prose number-free
  sub: "Founder builds owned end to end, and Bloomberg estates owned as Senior Technical Product Manager. Each entry shows the site and the features released on it.",
  groups: [
    {
      id: "bitcoin-ai",
      label: "Bitcoin & AI/ML",
      hue: "green",
      blurb: "The founder chapter — designed, built, and operated end to end: product, design, code, and infrastructure in one seat.",
      sites: [
        {
          name: "DCI Global Research Map",
          url: "https://dci-global-research-map.vercel.app/",
          shot: "/portfolio/dci-map.webp",
          role: "Product Owner & Technical Lead — concept through production",
          features: [
            "Public platform mapping MIT DCI's global research network — universities, institutions, and nonprofits working on Bitcoin, stablecoins, and financial sovereignty",
            "Interactive world map plus a browsable entity database with live updates",
            "Full production stack owned end to end: PostgreSQL/Supabase, Vercel deployments, GitHub CI/CD",
            "Community submission flow and admin review pipeline",
          ],
        },
        {
          name: "Btechs",
          url: "https://btechs.io",
          shot: "/portfolio/btechs.webp",
          role: "Founder & Technical Lead — product, design, build, ops",
          features: [
            "Interactive node-map homepage — drag to explore, scroll to zoom, the org as a living network",
            "Live ops strip: uptime, node count, latency, and Bitcoin payments status on the hero",
            "Workshop tracks productized — Bitcoin & cryptography, AI/ML platform on Google Cloud",
            "Engagement funnel from explore → scope → schedule a call",
          ],
        },
        {
          name: "Robots Will Cry",
          url: "https://robotswillcry.com",
          shot: "/portfolio/robotswillcry.webp",
          role: "Product, design & build — EP microsite for Udoka Malachi",
          features: [
            "Scroll-driven EP experience — kinetic type, film section, running order",
            "Merch shop where every order settles in Bitcoin over Lightning or on-chain",
            "Streaming hub routing to Spotify, Apple Music, YouTube Music, and Tidal",
            "Track-by-track video rollout wired to an email 'signal' list",
          ],
        },
        {
          name: "The 7eventh Foundation",
          url: "https://www.7eventhfoundation.org",
          shot: "/portfolio/7eventh.webp",
          role: "Product, design & build — 501(c)(3) nonprofit platform",
          features: [
            "Blockchain-motif hero chaining the foundation's three programs into one story",
            "Impact counters: students equipped, schools supported, counties reached, Bitcoin/TradFi sessions",
            "Donation and partner funnels with tax-deductible giving flows",
            "Program pages for equitable education, economic empowerment, and T7F Talks",
          ],
        },
      ],
    },
    {
      id: "bloomberg-legal",
      label: "Bloomberg Industry Group",
      hue: "blue",
      blurb: "The Law, Tax, and Government verticals — part of the 20+ property, 1,000+ page estate owned as Senior Technical Product Manager, serving 1M+ monthly users.",
      sites: [
        {
          name: "Bloomberg Law",
          url: "https://pro.bloomberglaw.com",
          shot: "/portfolio/bloomberg-law.webp",
          role: "Sr. Technical Product Manager — platform owner, Law vertical",
          features: [
            "Feature delivery across the legal research marketing estate — part of 200+ features shipped via Agile",
            "Birthplace of Bloomberg CORE: the shared parent theme whose mega menus, carousels, and cards became the component library for every future build, cutting new-build engineering cost 50%",
            "Salesforce Marketing Cloud and SalesWings lead scoring by urgency and interest: sales conversions up 17% YoY, email CTR up 25%",
            "Webflow campaign landing pages with twice-weekly social posting, generating leads 2.5x faster year over year",
            "Technical SEO, accessibility, and GDPR/CCPA privacy flows — 100% pass rate across six audits",
            "Demo-request and pricing conversion funnels tuned against 1M+ monthly visitors",
          ],
        },
        {
          name: "Bloomberg Tax",
          url: "https://pro.bloombergtax.com",
          shot: "/portfolio/bloomberg-tax.webp",
          role: "Sr. Technical Product Manager — platform owner, Tax vertical",
          features: [
            "Product marketing platform for tax research and Bloomberg Tax software suites",
            "SFMC and SalesWings lead scoring and vertical segmentation feeding the Tax pipeline",
            "Roadmap-driven releases coordinated across engineering teams in multiple time zones",
            "Privacy-by-design page architecture sustained through every GDPR/CCPA audit",
          ],
        },
        {
          name: "Bloomberg Government",
          url: "https://about.bgov.com",
          shot: "/portfolio/bgov.webp",
          role: "Sr. Technical Product Manager — platform owner, Government vertical",
          features: [
            "Marketing estate for the AI-enabled policy intelligence platform",
            "Demo funnels connecting policy professionals to the BGOV product",
            "Insights and events architecture for the Government audience",
            "Accessibility and technical SEO ownership across the property",
          ],
        },
      ],
    },
    {
      id: "bloomberg-professional",
      label: "Bloomberg Professional Services",
      hue: "blue",
      blurb: "The professional-products estate — Terminal and enterprise product pages within the portfolio of properties owned and optimized at Bloomberg.",
      sites: [
        {
          name: "Bloomberg Professional",
          url: "https://www.bloomberg.com/professional",
          shot: "/portfolio/bprof-home.webp",
          role: "Sr. Technical Product Manager — professional estate",
          features: [
            "Flagship gateway for Bloomberg's professional products and the Terminal",
            "UX optimization and information architecture across the product family",
            "Conversion paths from content to demo request and Terminal subscription",
          ],
        },
        {
          name: "Bloomberg Terminal",
          url: "https://professional.bloomberg.com/products/bloomberg-terminal/",
          shot: "/portfolio/bprof-terminal.webp",
          role: "Sr. Technical Product Manager — product page owner",
          features: [
            "Product page for the Terminal — the financial world in full focus",
            "Feature releases and content updates shipped through the Agile roadmap",
            "Technical SEO keeping the page discoverable for high-intent queries",
          ],
        },
        {
          name: "Data Solutions",
          url: "https://professional.bloomberg.com/products/data/",
          shot: "/portfolio/bprof-data.webp",
          role: "Sr. Technical Product Manager — product page owner",
          features: [
            "Enterprise data product pages — reference, regulatory, pricing, ESG, alternative data",
            "Contact and qualification funnels for enterprise data buyers",
            "Page architecture aligned to Bloomberg's enterprise data taxonomy",
          ],
        },
        {
          name: "Trading Solutions",
          url: "https://professional.bloomberg.com/products/trading/",
          shot: "/portfolio/bprof-trading.webp",
          role: "Sr. Technical Product Manager — product page owner",
          features: [
            "Trading solutions product family pages across the buy side and sell side",
            "Roadmap delivery coordinated with distributed engineering teams",
            "Compliance-clean page patterns reused across the product estate",
          ],
        },
        {
          name: "Risk Solutions",
          url: "https://professional.bloomberg.com/products/risk/",
          shot: "/portfolio/bprof-risk.webp",
          role: "Sr. Technical Product Manager — product page owner",
          features: [
            "Risk management product pages for evolving market and regulatory risk",
            "Content and release management through the same estate-wide roadmap",
            "Accessibility compliance held across every release",
          ],
        },
        {
          name: "Compliance Solutions",
          url: "https://professional.bloomberg.com/products/compliance/",
          shot: "/portfolio/bprof-compliance.webp",
          role: "Sr. Technical Product Manager — product page owner",
          features: [
            "Compliance solutions pages integrated across trading and investment workflows",
            "Privacy and policy ownership — the vertical where compliance was the product",
            "Part of the estate that passed six consecutive GDPR/CCPA audits",
          ],
        },
      ],
    },
    {
      id: "bloomberg-climate",
      label: "Bloomberg Climate Initiatives",
      hue: "aqua",
      blurb: "Climate-finance properties supported within the Bloomberg digital portfolio — global initiatives with publication-heavy, high-visibility launches.",
      sites: [
        {
          name: "GFANZ",
          url: "https://www.gfanzero.com",
          shot: "/portfolio/gfanz.webp",
          role: "Sr. Technical Product Manager — digital platform support",
          features: [
            "Glasgow Financial Alliance for Net Zero — mobilizing transition finance",
            "Publication and resource hubs for high-visibility global reports",
            "Launch support for a property under intense public and press attention",
          ],
        },
        {
          name: "CFLI",
          url: "https://www.bloomberg.org/environment/",
          shot: "/portfolio/cfli.webp",
          role: "Sr. Technical Product Manager — digital platform support",
          features: [
            "Climate Finance Leadership Initiative — private capital for climate solutions",
            "Initiative pages now folded into Bloomberg Philanthropies' environment program",
            "Campaign-driven content launches on the Bloomberg digital estate",
          ],
        },
        {
          name: "BloombergNEF",
          url: "https://about.bnef.com",
          shot: "/portfolio/bnef.webp",
          role: "Sr. Technical Product Manager — digital platform support",
          features: [
            "Strategic research platform for the energy transition and commodity markets",
            "Insights, events, and subscription funnels for the BNEF research product",
            "Estate-standard SEO, accessibility, and privacy patterns",
          ],
        },
      ],
    },
  ],
};

/** Sites across every arena (home teaser, /portfolio hero and metadata). */
export const siteCount = portfolio.groups.reduce((a, g) => a + g.sites.length, 0);

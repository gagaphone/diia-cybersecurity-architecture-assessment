# Assessment notes

## 1. Purpose

This document summarizes the conceptual architecture assessment of Ukraine’s Diia digital-government ecosystem. Its purpose is to explain the assessment scope, the assumptions behind the model, how risk ratings should be interpreted and what evidence is required before making production-security conclusions.

## 2. Scope

The assessment covers:
- User access: Diia mobile application, web portal, Public Services Guide and Diia.AI Assistant.
- Digital public infrastructure: identity, digital documents, Diia.Signature, Diia.Sharing, Diia.QR, Diia.Engine and Vulyk.
- Interoperability: Trembita and associated government data-exchange functions.
- Government data ecosystem: population, tax, vehicle, civil-status, education and healthcare systems.
- External integrations: BankID, external identity and verification services, and other authorized providers.
- Ecosystem extensions: Diia.Business, Diia.Education and Diia.City.

The assessment focuses on architectural security and governance risks. It does not include penetration testing, source-code review, infrastructure scanning, configuration auditing or direct verification of production systems.

## 3. Architecture model

The ecosystem is represented through three functional layers:

1. **User Access Layer** — citizen-facing mobile, web and AI interfaces.
2. **Digital Public Infrastructure Layer** — shared identity, document, signing, consent-sharing and interoperability services.
3. **Government Data and Service Ecosystem Layer** — authoritative state registries and sectoral systems managed by responsible institutions.

The external integration zone (for example, BankID) is a cross-cutting zone rather than another functional layer. Diia.Business, Diia.Education and Diia.City are treated as ecosystem extensions, not as a fourth technical layer.

### Trust boundaries

| Boundary | Conceptual domain | Main security concern |
|---|---|---|
| TB1 | Citizen device | Device theft, malware, local storage, application access and session protection |
| TB2 | Public internet and web interfaces | Public-facing entry points, submitted data and authentication exchanges |
| TB3 | Internal digital infrastructure | Identity, documents, signing secrets, service credentials and authorization |
| TB4 | Government interoperability | Gateway security, service credentials, registry queries and responses |
| TB5 | Government registries | Unauthorized database access, insider misuse, bulk export and record manipulation |
| TB6 | External service providers | Excessive disclosure, provider compromise, response validation and shared responsibility |

These boundaries are conceptual. Their exact production implementation must be verified.

## 4. Data classification

The report uses a four-tier classification approach:
- **Medium:** device and session metadata.
- **High:** identity attributes, digital documents, civil-status information and government transaction records.
- **Very High:** financial, tax and healthcare information.
- **Critical:** signing keys, protected secrets and reusable integration credentials.

Classification should reflect the actual information and context. Device metadata may become more sensitive when correlated with an identity or active session. Audit logs should be classified according to their contents. Backups and exports inherit source classifications; aggregation can increase impact. AI prompts should be classified according to the actual content and handling or retention arrangements.

### Storage and retention distinction

Registry-derived document information displayed in the mobile application may be stored locally on the citizen’s device. It should not automatically be treated as a permanent server-side copy held by Diia. This does not mean that associated services never process or retain personal information: account information, submitted applications, service-processing records and transaction metadata may be retained according to relevant purposes and requirements. Actual storage and retention must be verified service by service.

## 5. STRIDE scenarios

| ID | STRIDE category | Scenario summary |
|---|---|---|
| T1 | Spoofing | Compromised citizen device or hijacked active session |
| T2 | Spoofing | Impersonation of a government service or interoperability gateway |
| T3 | Tampering | Alteration of requests, registry responses or transaction payloads |
| T4 | Repudiation | Missing, incomplete or altered audit evidence |
| T5 | Information Disclosure | Personal-data leakage through device, session, permissions or API weaknesses |
| T6 | Information Disclosure | Unauthorized registry queries, responses or bulk exports |
| T7 | Denial of Service | Flooding public endpoints or critical interoperability gateways |
| T8 | Elevation of Privilege | Exploitation of excessive roles, weak authorization or stolen partner credentials |

Additional scenarios identified for technical validation include signing-key compromise, identity assertion replay, AI-assisted service misuse, external-provider compromise, service-account abuse, logging and analytics exposure, environment separation failure and software supply-chain compromise.

## 6. Risk scoring

The assessment uses:

`Risk score = Likelihood × Business Impact`

Risk bands:
- 1–4: Low
- 5–9: Moderate
- 10–16: High
- 17–25: Critical

Inherent risk represents exposure before applying proposed controls. Target residual risk estimates expected exposure after controls are properly implemented and verified. These are qualitative estimates, not statistical breach probabilities.

| ID | Inherent score | Target residual score |
|---|---:|---:|
| R1 — User identity/session compromise | 20 Critical | 10 High |
| R2 — Unauthorized registry access | 20 Critical | 10 High |
| R3 — Service credential/interoperability compromise | 20 Critical | 10 High |
| R4 — Signing-key/cryptographic asset compromise | 15 High | 5 Moderate |
| R5 — Personal-data exposure via applications/APIs | 16 High | 8 Moderate |
| R6 — Unauthorized service/registry data modification | 15 High | 10 High |
| R7 — Public service/interoperability disruption | 16 High | 8 Moderate |
| R8 — External identity/verification provider compromise | 12 High | 8 Moderate |

Target residual scores are conditional planning estimates. They should not be accepted as demonstrated outcomes without technical evidence.

## 7. Control themes

Recommended controls include:
- TLS 1.2 or higher (preferring TLS 1.3), mTLS or cryptographic workload identities for sensitive service-to-service traffic.
- Encryption at rest for sensitive databases, object stores and backups.
- HSM-backed signing-key protection, lifecycle management, rotation and separation of duties.
- Phishing-resistant MFA for privileged access and high-risk citizen actions; short-lived tokens and secure session rotation.
- Fine-grained RBAC/ABAC, least privilege, PAM and quarterly access recertification.
- API authentication, object/function-level authorization, schema validation and rate limiting.
- Network segmentation, egress allowlists, DDoS mitigation and tested redundancy.
- Centralized tamper-evident audit logging, SIEM monitoring and alerts for anomalous registry queries or bulk exports.
- Data minimization, retention/deletion rules, privacy impact assessments and AI-specific prompt/response governance.
- Third-party assurance, contractual security obligations and supply-chain controls including SBOMs.

## 8. Twelve-month roadmap

| Period | Focus | Main outputs |
|---|---|---|
| Months 1–3 | Architecture and governance | Validated DFDs, asset/data inventories, risk ownership and trust-boundary register |
| Months 4–6 | IAM and integration security | Hardened authentication, mTLS/workload IDs, API authorization and secrets management |
| Months 7–9 | Data protection and monitoring | HSM/encryption review, centralized logging, penetration-test remediation and supply-chain review |
| Months 10–12 | Resilience and assurance | DDoS/DR drills, incident exercises, third-party review and updated risk register |

Suggested KPIs include 100% inventory coverage of critical systems, 100% phishing-resistant MFA coverage for privileged accounts, 100% critical-service logging coverage, at least 95% of critical vulnerabilities remediated within approved SLAs and annual recovery/incident exercises for all critical services.

## 9. Evidence required for technical validation

Before treating the model or risk scores as verified, collect and review:
- Current production topology diagrams, system inventories, API specifications and exposed-interface catalogs.
- Verified data-flow maps, integration agreements and Diia.AI prompt/response handling and retention documentation.
- Authentication and authorization specifications, human and service-account inventories, PAM configurations and access-review logs.
- Cryptographic standards, key-lifecycle procedures, HSM attestation and signing-key protection evidence.
- Network segmentation diagrams, SAST/DAST results, vulnerability scans, penetration-test reports, secure SDLC procedures and SBOMs.
- SIEM/logging configurations, registry-query monitoring, retention/deletion schedules, backup encryption, incident playbooks and disaster-recovery test reports.
- Vendor security assessments, external provider SLAs and breach-notification agreements.

## 10. Standards alignment

The assessment maps proposed improvements to NIST Cybersecurity Framework 2.0 functions (Govern, Identify, Protect, Detect, Respond and Recover) and selected CIS Critical Security Controls v8 safeguards. These mappings are structural references; they do not establish compliance, certification or maturity.

## 11. Limitations and interpretation

Public documentation describes intended design capabilities, not verified production configurations. Conceptual elements such as a Public API Gateway or Internal Service APIs represent logical control points and require confirmation. Trembita is modeled as an interoperability and data-exchange platform, not as a centralized government database. Registries are treated as independently managed authoritative systems.

The assessment is a baseline for subsequent technical validation—not a finding of confirmed production vulnerabilities and not a formal compliance determination.

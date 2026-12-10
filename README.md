# Cybersecurity Architecture Assessment of Ukraine’s Diia Ecosystem

A portfolio project presenting a conceptual cybersecurity architecture assessment of Ukraine’s Diia digital-government ecosystem. The project covers architecture decomposition, trust boundaries, representative data flows, sensitive-data classification, STRIDE threat modeling, a qualitative risk register, security controls and a 12-month improvement roadmap.

**Author:** Olga Galanets  
**Track:** 3 — Threat Modeling, Data Flow & Risk Assessment (Architecture / GRC)  
**Assessment version:** 01  
**Assessment date:** 06 December 2026

## Project contents

- `index.html` — responsive project website presenting the Diia Digital Government Platform Security Architecture Assessment, including its scope, key findings, threat model and prioritized risks.
- `styles.css` — website layout, typography, visual styling, responsive behavior and diagram presentation.
- `script.js` — interactive mobile navigation and risk-register filtering functionality.
- `docs/assessment-notes.md` — assessment methodology, architectural assumptions, risk-scoring criteria, limitations and validation evidence requirements.
- `Data_Flow_Diagrams/Level_0.svg` — Level 0 data flow diagram showing the platform’s high-level context, external entities and principal interactions.
- `Data_Flow_Diagrams/Level_1.svg` — Level 1 data flow diagram showing the platform’s main processes, data stores, integrations and trust boundaries in greater detail.
- `Risk_Register/Risk_Register.csv` — downloadable, machine-readable register of eight prioritized architectural risks, including inherent and target residual ratings, proposed mitigation measures, suggested owners and validation evidence requirements.
  
## Key assessment outputs

| Area | Result |
|---|---|
| Architecture model | Three functional layers, an external integration zone and Special Projects as ecosystem extensions |
| Trust boundaries | Six conceptual boundaries (TB1–TB6) |
| Threat model | Eight principal STRIDE scenarios (T1–T8), plus supplementary threat considerations |
| Risk register | Eight principal risks (R1–R8), scored using a qualitative 5 × 5 matrix |
| Control alignment | NIST CSF 2.0 and CIS Critical Security Controls v8 |
| Roadmap | Four phases across twelve months |

## Important scope statement

This is a **conceptual, architecture-level assessment** based on publicly described ecosystem functions and the architecture model developed in the report. It is not a penetration test, source-code review, infrastructure scan, configuration audit or independent verification of production systems.

The architecture diagrams and data flows are analytical models. Exact production topology, API routes, hosting boundaries, operational integrations and control effectiveness require validation with responsible system owners. Risk scores are qualitative analyst estimates. Target residual risk ratings are planning estimates and must not be interpreted as demonstrated current-state security.

The assessment does not claim that the identified threat scenarios have occurred or that production vulnerabilities have been confirmed.

## Suggested next improvements

- Add a dedicated SVG version of the multi-level data-flow diagrams from the report.
- Add a downloadable machine-readable risk register (CSV).
- Add evidence-status fields after technical validation with system owners.
- Add a version history and change log as the assessment evolves.

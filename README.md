# Cybersecurity Architecture Assessment of Ukraine’s Diia Ecosystem

A portfolio project presenting a conceptual cybersecurity architecture assessment of Ukraine’s Diia digital-government ecosystem. The project covers architecture decomposition, trust boundaries, representative data flows, sensitive-data classification, STRIDE threat modeling, a qualitative risk register, security controls and a 12-month improvement roadmap.

**Author:** Olga Galanets  
**Track:** 3 — Threat Modeling, Data Flow & Risk Assessment (Architecture / GRC)  
**Assessment version:** 01  
**Assessment date:** 06 December 2026

## Live project

After enabling GitHub Pages, the website will be available at:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`

Replace the placeholders with your GitHub username and repository name.

## Project contents

- `index.html` — responsive project website.
- `styles.css` — layout, typography, responsive styling and diagrams.
- `script.js` — mobile navigation and risk-register filtering.
- `docs/assessment-notes.md` — methodology, assumptions, risk-scoring notes and validation evidence.
- `source-materials/` — the two original PDF documents supplied for this project.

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

## Run locally

No build tools or package installation are required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. For a local web-server preview, run `python -m http.server 8000` from the repository folder and visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a new repository on GitHub. A suggested name is `diia-cybersecurity-architecture-assessment`.
2. Keep the repository public if you want a public portfolio page.
3. Upload the contents of this folder to the repository root (not the ZIP file itself).
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then save.
7. Wait for the Pages deployment to finish. GitHub will display the published URL in the Pages settings.
8. Open the URL and check the navigation, risk filter and both PDF links.

Detailed instructions are in [`docs/github-publishing-guide.md`](docs/github-publishing-guide.md).

## Suggested repository description

`Conceptual cybersecurity architecture assessment of Ukraine’s Diia ecosystem: trust boundaries, data flows, STRIDE threat modeling, risk register and security roadmap.`

Suggested topics: `cybersecurity`, `threat-modeling`, `stride`, `security-architecture`, `risk-assessment`, `digital-government`, `diia`, `grc`, `nist-csf`.

## Sources and attribution

The two PDFs in `source-materials/` are the primary project materials. The website is a structured presentation of selected findings and does not replace the full report. Refer to the report’s Appendix D for its research references.

Before public release, confirm that you have the right to redistribute all included source documents and any third-party graphics or trademarks. No separate open-source license is included. Add a license only after deciding what reuse permissions you want to grant.

## Suggested next improvements

- Add a dedicated SVG version of the multi-level data-flow diagrams from the report.
- Add a downloadable machine-readable risk register (CSV).
- Add evidence-status fields after technical validation with system owners.
- Add a version history and change log as the assessment evolves.

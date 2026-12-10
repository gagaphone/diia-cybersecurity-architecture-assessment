# Publish this project on GitHub — step by step

This guide assumes you are using GitHub in a web browser. You do not need to know Git or use a command line.

## Step 1 — Download and unpack the project

1. Download the ZIP file supplied with this project.
2. Extract/unzip it on your computer.
3. Open the extracted `diia-cybersecurity-github` folder.
4. Check that you can see `index.html`, `styles.css`, `script.js`, `README.md`, `docs/` and `source-materials/`.

Important: upload the **contents** of this folder to the repository root. Do not upload only the ZIP file.

## Step 2 — Create a GitHub repository

1. Sign in at [GitHub](https://github.com/).
2. Click the **+** icon in the upper-right corner and choose **New repository**.
3. Repository name suggestion: `diia-cybersecurity-architecture-assessment`.
4. Add this description:

   `Conceptual cybersecurity architecture assessment of Ukraine’s Diia ecosystem: trust boundaries, data flows, STRIDE threat modeling, risk register and security roadmap.`

5. Choose **Public** if you want the project to be visible as a portfolio project.
6. You can leave “Add a README file” unchecked because this project already contains one.
7. Click **Create repository**.

## Step 3 — Upload the project files

1. On the new, empty repository page, choose **uploading an existing file** (or **Add file → Upload files**).
2. Open the extracted project folder on your computer.
3. Select all files and folders inside it:
   - `index.html`
   - `styles.css`
   - `script.js`
   - `README.md`
   - `.gitignore`
   - `CITATION.cff`
   - `docs/`
   - `source-materials/`
4. Drag them into GitHub’s upload area. Make sure `index.html` is at the repository root, not inside an extra nested folder.
5. Wait for the upload to finish.
6. In the commit message, enter `Initial project publication`.
7. Click **Commit changes**.

If your browser does not allow selecting hidden files, create `.gitignore` directly in GitHub using **Add file → Create new file** and enter `.gitignore` as the filename.

## Step 4 — Enable GitHub Pages

1. In your repository, click **Settings**.
2. In the left sidebar, choose **Pages** (under “Code and automation”).
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Set **Branch** to `main`.
5. Set the folder to `/(root)`.
6. Click **Save**.
7. Wait a minute or two. Refresh the Pages settings page if needed. GitHub will show the published website address.

The address normally follows this pattern:

`https://YOUR-USERNAME.github.io/diia-cybersecurity-architecture-assessment/`

Replace `YOUR-USERNAME` with your GitHub username. The exact URL is displayed by GitHub after deployment.

## Step 5 — Test the published website

Open the URL shown in GitHub Pages and check:

- The home page loads correctly.
- The navigation links scroll to the right sections.
- The risk filter switches between all, critical and high risks.
- Both PDF links open.
- The page works on a mobile phone.
- The README and assessment notes are visible in the repository.

If the website does not load, verify that `index.html` is in the repository root and that Pages is configured for branch `main` and folder `/(root)`.

## Step 6 — Polish the repository

On the repository home page:

1. Click the gear icon near **About**.
2. Add the project description from Step 2.
3. Add topics such as `cybersecurity`, `threat-modeling`, `stride`, `security-architecture`, `risk-assessment`, `digital-government`, `diia` and `grc`.
4. Add a social preview image later if you create one.
5. Pin the repository to your GitHub profile if you want it to appear prominently in your portfolio.

## Step 7 — Keep the project accurate

Before sharing publicly:
- Confirm that you have permission to publish both PDF source documents.
- Review all source references and date-sensitive statements.
- Keep the scope statement that this is a conceptual assessment, not a verified production audit.
- Do not publish confidential material, credentials, personal data or non-public architecture details.
- If you later validate a risk with technical evidence, document the evidence and update the risk register with a version/date.

## Optional — Publish using GitHub Desktop

If you later want to maintain the project from your computer, install [GitHub Desktop](https://desktop.github.com/), clone your repository, edit the files locally, then use **Commit to main** and **Push origin** to publish updates.

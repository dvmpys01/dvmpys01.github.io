# Yongsoo Park — portfolio

English portfolio prepared for **https://dvmpys01.github.io/**.

## Preview

Requires Node.js 22 or newer. No package installation is needed.

```sh
node build.mjs
node serve.mjs
```

Open http://localhost:4174. The generated site is in `dist/`.

## Publish to the requested GitHub Pages address

1. Sign in to GitHub as **dvmpys01** and create a public repository named **dvmpys01.github.io**. If it already contains a site, review the existing files before replacing them.
2. Upload this project's source files to the repository's `main` branch, including `.github/workflows/pages.yml`. Keep `.github` intact. Do not upload a ZIP as a single file.
3. In **Settings → Pages → Build and deployment**, choose **GitHub Actions**.
4. Run **Publish portfolio to GitHub Pages** from the Actions tab, or push to `main`.
5. The workflow builds `dist/` and publishes it to **https://dvmpys01.github.io/**.

Alternatively, upload the **contents** of `dist/` to the root of `main` (including `.nojekyll`) and choose **Deploy from a branch → main → /(root)** in Pages settings. This route does not require the workflow.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Edit content

- `content.mjs`: profile, projects, education, appointments, service, and patents; loads the bibliography.
- `research.mjs`: Bovine, Equine, Swine, and Others collections, with summaries, images, and case studies.
- `publications.json`: all 69 records in the supplied Scholar profile, plus seven additional university-profile records. Each has species categories and a record type.
- `build.mjs`: HTML templates and site metadata.
- `styles.css`: visual design and responsive/print layouts.
- `site.js`: mobile navigation, keyboard-accessible species tabs, publication search, species filtering, and sorting.
- `assets/yongsoo-park-profile.jpg`: the supplied photo used in the homepage card and sharing previews.
- `assets/personal/`: user-supplied photographs of Gamja and the landscape, displayed on the separate **Outside the lab** page (`outside-the-lab.html`) linked from the main navigation.
- `assets/research/`: the horse fieldwork photo appears in Profile. The research collections show selected microscopy, equine, laboratory, and device photographs. Earlier media files remain in this folder.

Research captions and image descriptions are in `research.mjs`; personal-gallery captions are in `build.mjs`. Photos open at full resolution. Six new images were copied byte-for-byte from D:, with SHA-256 hashes recorded in the separate review folder. D: was used read-only. No originals were moved, renamed, edited, or deleted.

Each research collection has a brief overview, one research highlight, photographs, and expandable publication lists by theme. Alternate-language entries follow the main records. The full archive offers search and species filtering. Cross-species papers appear in both relevant groups. The site works without JavaScript, showing all four research sections; JavaScript presents one collection at a time.

The homepage no longer has a separate Selected Publications section. All publication records remain within Research and the complete archive. Internal links to a collection's bibliography preserve the active species tab. The build checks that each category's themes cover every record exactly once.

Run `node build.mjs` after changes. Commit source files; `dist/` is generated and ignored.

## Source and editorial notes

Source: the faculty profile supplied by the user, accessed December 12, 2026:
https://www.af.ac.kr/board/post/view.do?boardUid=ff808081944e945801947226eb901ad5&codeUids=ff808081944e9458019472961cc01cb5&orders=ADDT_line:ASC&menuUid=ff8080819416dec901941a202e860123&postUid=d65af65b94e143e9a02b02cecda9c9be

- The portfolio is an English adaptation. Korean role names, book titles, project names, and course titles have descriptive English translations, not claims of official English naming.
- The Profile links to the supplied CV at `assets/yongsoo-park-cv.pdf`. Degree-year and leadership-title discrepancies between the CV and the university profile remain unresolved. The website uses its existing profile copy for those credentials.
- The publication archive retains all 69 entries visible on the supplied Google Scholar profile, including nine conference abstracts, one correction, and two alternate-language records. Seven additional university-profile articles are preserved, giving 76 records. Counts describe records, not 76 distinct journal papers.
- The 2023 horse/beef comparison belongs to both Bovine and Equine, so category totals overlap. Conference proceedings keep their source venue names. English descriptive translations retain the original Korean title.
- Selected DOIs were checked against publisher/index records. Every Scholar entry links to its individual citation record; university-only entries retain the source-profile link. The 2021 OPU article DOI, the 2025 stable-vices English title/DOI, and the 2004 amino-acid article's missing date/pages were reconciled against additional sources.
- Malformed or ambiguous patent identifiers in the source have been omitted. Patent application and registration labels are retained separately.
- The OPU project outcome is a labeled cohort (83/176 transfers). University participation is distinguished from overall project leadership. Biosensor biological work is distinguished from partner hardware work. The 2024 vaccine paper credits investigation/resources; the website does not claim corresponding authorship. Current swine-preservation R&D is marked ongoing, with no formulation recipes or unsupported storage-performance claims.
- No citation metrics, awards, or personal social accounts have been invented. The private review, local document paths, experimental workbooks, and slides are not copied into `dist/`.

Publication sources:

- https://scholar.google.com/citations?hl=en&user=q1wNnTgAAAAJ (69 entries, fully expanded)
- https://doi.org/10.7853/kjvs.2021.44.4.227
- https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003286795
- https://m.earticle.net/Article/A18634

Private audit and original-to-copy hashes: `../yongsoo-park-review/`. This folder is outside the public build.

This project is separate from the Jayjay Park portfolio in the neighboring `portfolio/` directory.

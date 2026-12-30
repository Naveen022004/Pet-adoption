# 🐾 Pet Adoption — Responsive Website

A multi-page, front-end pet adoption website built with **HTML5, CSS3, and vanilla JavaScript**. It demonstrates a simple journey from learning about adoption to entering applicant details, choosing a pet, viewing a donation pledge form, contacting the project, and finding veterinary consultation information.

> **Project scope:** This is an educational front-end demonstration, not a production adoption service. It has no server, database, authentication, payment gateway, or real submission workflow. Do not enter real payment details or rely on the sample contact/clinic details without independently verifying them.

## Features

- **Home page:** introductory adoption message and navigation to the other sections.
- **Adoption information:** explains responsible adoption and provides an applicant-details form with browser validation.
- **Pet selection:** choose a dog, cat, rabbit, or bird and select a breed. The form requires exactly one pet/breed choice and a confirmation checkbox.
- **Donation pledge demo:** captures a demo pledge amount and payment-method selection, then displays a confirmation message. It does not process payments.
- **Contact page:** displays sample contact information and a client-side message form. Messages are not sent to an email address or server.
- **Veterinary consultation page:** presents sample clinic information with tap-to-call links. Verify details independently before using them.
- **Responsive styling:** mobile navigation menu, flexible pet cards, polished forms, and responsive page layouts.
- **Interactive UI:** animated hero panel, scroll-reveal sections, pet-card selection states, scroll progress, and back-to-top control.
- **Motion accessibility:** respects the visitor's `prefers-reduced-motion` setting.
- **Accessibility basics:** semantic page landmarks, page titles, a skip-to-content link, labelled form controls, descriptive pet-image alternatives, visible keyboard focus, and reduced-motion styling.

## Pages and navigation

| File | Purpose |
|---|---|
| `index.html` | Home / introduction |
| `project1.html` | Adoption information and applicant form |
| `project2.html` | Pet and breed selection |
| `project3.html` | Donation pledge demonstration |
| `project4.html` | Contact information and demo contact form |
| `project5.html` | Veterinary consultation information |

## Technology stack

- **HTML5** — page structure, semantic landmarks, and forms
- **CSS3** — responsive layouts, cards, navigation, focus styles, and reduced-motion support
- **Vanilla JavaScript** — accessible mobile navigation, browser-side form validation, selection checks, animations, and demo feedback
- **Browser localStorage** — stores the applicant's name and selected pet in the current browser

No framework, package manager, build tool, or external JavaScript dependency is required.

## How the demo behaves

1. The visitor opens the home page and selects **Start Adoption**.
2. The adoption form validates the required fields and a 10-digit phone number. It stores the applicant's name in browser `localStorage`, then moves to the pet-selection page.
3. The pet-selection form requires exactly one animal and breed, plus the confirmation checkbox. It stores the selected pet and breed in `localStorage`.
4. The donation and contact forms display local confirmation messages only; they do not send or persist submissions.
5. The consultation page displays sample clinic cards and telephone links.

The local storage values remain in that browser until cleared. There is no server-side record, notification, or adoption application processing.

## Repository structure

```text
Pet-adoption/
├── index.html
├── project1.html
├── project2.html
├── project3.html
├── project4.html
├── project5.html
├── style.css
├── app.js
├── project.css
├── project1.css
├── project2.css
├── project3.css
├── project4.css
├── project5.css
├── birds.jpeg
├── cat1.jpeg
├── contact.jpeg
├── dog2.jpg
├── dog3.jpg
├── dogg.jpeg
├── rabbit1.jpeg
├── vet.jpeg
├── .github/workflows/website-checks.yml
├── scripts/check_links.py
├── scripts/check_accessibility.py
├── .nojekyll
└── README.md
```

The five `project*.css` files are legacy stylesheets in the repository; the current HTML pages link to the shared `style.css`.

## Run locally

No installation or build step is needed.

```bash
git clone https://github.com/Naveen022004/Pet-adoption.git
cd Pet-adoption
```

Open `index.html` directly in a modern browser. Alternatively, open the folder in Visual Studio Code and use the Live Server extension.

## Deploy with GitHub Pages

This is a static website and has a root-level `index.html`, so it is suitable for GitHub Pages.

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose branch `main` and folder `/(root)`, then save.
4. Wait for the Pages deployment to finish and open the published URL shown in the Pages settings.

**Live demo:** The repository has GitHub Pages enabled, but the published site URL could not be independently verified during this README update. Add the confirmed URL here once the deployment is checked.

## Limitations and recommended improvements

- Connect adoption and contact forms to a secure backend before collecting real applicant information.
- Integrate a trusted payment provider before accepting donations; never collect card or banking details in a static form.
- Replace placeholder contact information and verify veterinary clinic details before publication.
- Add persistent pet listings, search/filtering, and individual pet profiles.
- Continue expanding automated accessibility and responsive-layout testing (link and accessibility smoke checks run in GitHub Actions).
- Capture and commit genuine browser screenshots in a `docs/screenshots/` folder.

## Author

**Naveen Sindhu** · [GitHub profile](https://github.com/Naveen022004)

[View this repository on GitHub](https://github.com/Naveen022004/Pet-adoption)

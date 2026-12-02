# Student Skill Tracker

Use this React application as a personal record of skills, software projects, certifications, internships and achievements. The dashboard summarizes records entered through the category pages. Firebase provides account sign-in and email verification, while the application’s record storage uses browser local storage.

![Skill records in the local application](docs/skills.png)

Run `npm ci` and `npm run dev`, then open the Vite URL printed by the terminal. Run `npm run build` to produce the static site. The Vite base path is configured for GitHub Pages under `/Student-Skill-Tracker/`.

Try adding a skill and a project, then revisit the dashboard. Records stay in the browser profile. They are available to other people using the same browser profile and do not sync between devices. Firebase email verification verifies the email address and does not validate a user-entered certification. The repository is a student portfolio project.

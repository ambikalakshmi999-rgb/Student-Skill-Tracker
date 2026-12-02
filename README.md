# Student Skill Tracker

A notebook for the work that tends to get scattered across lab files and résumé drafts. Each skill has a dated practice note and a progress estimate. A project can carry its own status, tools and links.

A fresh notebook has two practice entries and one unfinished library checkout project. Try editing the SQL joins note, then open **Dashboard**. The edit appears in the activity list and counts toward that month's total. Certificates, internships and awards start empty.

![Tracker home showing the sample project, notebook index and latest entry](docs/notebook.png)

## Run locally

From the repository root, with Node.js 22 and npm installed:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:3000/Student-Skill-Tracker/`). Run `npm run build` for a production bundle or `npm run preview` to serve that bundle locally.

## Where the data goes

The React app saves records in this site's local storage. Firebase handles email sign-in, verification and password resets. Anyone using the same browser profile on the same site sees the same notebook, even after signing out. To move your work, export the JSON backup from **Settings** and import it in the other browser.

The dashboard counts saved edits. A streak counts consecutive calendar days with an entry and stays active through the following day. Older installations can only count the entries their previous activity log retained.

## Inside the app

- `src/context/DataContext.jsx` writes the records and their activity entries.
- `src/utils/sampleData.js` supplies the editable examples on first use and after an explicit reset.
- `src/pages/` contains the notebook, dashboard and record editors.

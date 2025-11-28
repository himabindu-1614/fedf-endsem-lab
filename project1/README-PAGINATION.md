# Student Records — Pagination Demo (Alternative README)

A beginner-friendly React app built with Vite that demonstrates client-side pagination over a list of student records.

## Features
- Displays 10 students per page
- Next / Previous / First / Last controls
- Clickable page numbers
- "Jump to page" input
- Uses React state to maintain the current page number
- Small, clean component-based structure (StudentList + Pagination)

## Files & Structure
- `src/App.jsx` — App container, page state, pages students
- `src/data/students.js` — Demo dataset (50 students)
- `src/components/StudentList.jsx` — Renders students for a given page
- `src/components/Pagination.jsx` — Pagination controls UI
- `src/components/*.css` — Component styles

## Run locally
> Make sure Node.js (>= 18) is installed.

1. Open a terminal (PowerShell or cmd) in the project root:

```powershell
cd "c:\Users\Himabindu Sunkari\OneDrive\Desktop\endsem react\project1"
```

2. Install dependencies:

```powershell
npm install
```

3. Run the dev server:

```powershell
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Notes
- This demo uses static data in `src/data/students.js`. Replace the data with API results for a real application and consider server-side pagination if your dataset is large.
- For a production-grade app, consider adding unit tests and more robust validation and accessibility improvements.

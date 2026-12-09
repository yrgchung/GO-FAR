# GO-FAR Learning Portal

Oculoplastics fellowship learning portal: adaptive Knowledge Checkpoint, learning modules, a 1,047-question bank, fellowship task board and schedule, and clinical tools. Plain HTML, CSS and JavaScript with no build step. Progress is saved in the browser only (localStorage).

Built on the original GO-FAR portal by Dr. Joon (https://h9j2k8.github.io/GO-FAR/).

## Run it
Open `index.html` in a browser, or serve the folder: `python3 -m http.server`.

## Put it online (GitHub Pages)
Repository Settings > Pages > Deploy from a branch > `main` / root.

## Files
- `app.js`, `index.html`, `styles.css`, `theme.css`: app, original styles and the current theme
- `data.js`: original courses, library, fellowship schedule, goals and the first 47 questions
- `qbank_extra.js`: 1,000 imported board-style questions (p1-p500, d1-d500) with topic tags and library links
- `qmods.js`: maps each question to the module that covers it
- `modules_extra.js`: added pearls and eight new modules

## Content status
All added questions, explanations and module text are AI-drafted from the imported booklets and have not been reviewed by a specialist. Faculty should review every item before residents rely on it. Educational use only.

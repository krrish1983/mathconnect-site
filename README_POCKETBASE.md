PocketBase setup for MATHconnect admin features

1) Download & run PocketBase (Windows)
- Download: https://pocketbase.io/ (choose Windows amd64)
- Extract and run in a terminal:
  ./pocketbase.exe serve --http=127.0.0.1:8090
- Open http://127.0.0.1:8090/_/ and create the first admin user.

2) Create collections
- users (Auth collection): Built-in. Ensure email and password auth are enabled.
- media (base collection)
  fields:
    - type (select): options = [pdf, youtube, image]
    - title (text)
    - chapter (text) optional
    - exam (select) optional: options = [JEE_MAIN, JEE_ADVANCED, OLYMPIAD]
    - url (url) optional
    - file (file) optional, maxSelect=1
- questions (base collection)
  fields:
    - stem (text, required)
    - passage (text)
    - type (select, required): [SCQ, MCQ, INTEGER, PARAGRAPH, MATRIX]
    - options (json)
    - correct (json)
    - solution (text)
    - chapter (text)
    - exam (select): [JEE_MAIN, JEE_ADVANCED, OLYMPIAD]
    - difficulty (select): [EASY, MEDIUM, HARD]
    - tags (json)
    - source_pdf (file, maxSelect=1)
    - source_image (file, maxSelect=1)
- tests (base collection)
  fields:
    - name (text, required)
    - duration_minutes (number)
    - negative_marking (number)
- test_questions (base collection)
  fields:
    - test (relation -> tests, maxSelect=1, required)
    - question (relation -> questions, maxSelect=1, required)
    - marks (number)

3) Auth for admins
- Add regular records to the users collection (email/password). These accounts can log in at /admin/login.
- Optionally restrict by allowlist: set VITE_ADMIN_EMAILS in a .env file (comma separated) and restart dev/build.

4) Frontend env
- Copy .env.example to .env and set VITE_PB_URL if different from default.

5) Run
- Dev: npm run dev
- Preview build: npm.cmd run preview

6) Admin routes
- /admin/login  (login/signup)
- /admin        (dashboard shell)
  - /admin/uploads    (PDF/YouTube/Image uploads -> media collection)
  - /admin/questions  (create/search question bank)
  - /admin/tests      (assemble tests from saved questions)

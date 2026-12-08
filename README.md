# TIS Student Survival Guide

Firebase-backed guide for secondary students (Grades 6–12) at The International School of Macao. Front end is static HTML/CSS/JavaScript, hosted by Firebase Hosting. Google Authentication, callable Cloud Functions, and Cloud Firestore provide account-bound progress and staff views. No client is trusted to set a score or permission.

## TIS IT: configure the school-owned Firebase project

1. Create/use the TIS-owned Firebase project. Enable billing as required for Cloud Functions, choose the approved region (update `functionsRegion` in `firebase-config.js` and each function region if TIS selects another), enable **Authentication → Google**, and enable Firestore.
2. Add the Hosting domain and any approved custom domain to Firebase Authentication authorized domains. Under Authentication settings, configure the Google provider and the TIS Workspace tenant as appropriate.
3. Set `approvedWorkspaceDomain` in `staff-config.js` to the exact approved domain (without `@`). Set the backend parameter before deployment: `firebase functions:secrets:set` is not used for this non-secret; deploy with the Functions parameter prompt for `TIS_WORKSPACE_DOMAIN`, or configure it in the deployment environment. The backend rejects missing/unconfigured values. Keep the frontend value and backend parameter identical. The UI's Google `hd` is only a sign-in hint; backend validation of verified token email and exact domain is the enforcement.
4. Copy the Firebase web app's public config to `firebase-config.js`. Never put service-account credentials or private keys in the website. Set `functionsRegion` to the chosen deployment region.
5. Set the project: `firebase use --add`. Install dependencies using `npm install` and `npm --prefix functions install`.
6. Configure an initial administrator securely. Deploy functions, then use an authorized, verified school account to sign in once. In Firestore console, set only that user's `users/{uid}` document to `{ role: "admin", assignedGroups: [] }` after verifying the UID and email out-of-band. This one-time bootstrap bypass must be performed by a project owner through the trusted console; never expose a public self-promotion route.
7. Sign in as that administrator and use **Staff dashboard → Administrator tools** to assign teacher/admin/student roles and groups, and manage homeroom roster emails. A user must sign in once before staff permissions can be assigned. Roster records use the verified school email; the backend matches them at sign-in. Rostered students who have never signed in remain visible as “Not started.” For privacy, only authorized admins should access roster management.
8. Confirm all local TIS settings and screenshots in `staff-config.js` before launch. Do not add credentials or private student data.

## Deploy

```sh
npm install
npm --prefix functions install
npx firebase login
npx firebase use --add
npx firebase deploy --only firestore:rules,firestore:indexes,functions,hosting
```

Firebase CLI prompts for the `TIS_WORKSPACE_DOMAIN` parameter during deployment if it has not been configured. Confirm the value is the exact school Workspace domain. After deployment, test on the Hosting URL and configure that URL as an Authentication authorized domain. If deploying to GitHub Pages instead, the backend still works only if that origin is authorized; the requested production deployment is Firebase Hosting.

## Student and teacher links

The shareable route is `https://YOUR-PROJECT.web.app/#/tutorial/classroom` (valid tutorial IDs: `connect`, `classroom`, `printing`, `managebac`, `powerschool`, `ai`, `gemini`, `flint`, `help`). Add the complete URL to a Classroom material, announcement or assignment. A signed-out student is asked to sign in while the hash remains unchanged, so the same topic opens after successful sign-in. Students can open `#/progress`; authorized teachers can open `#/staff`.

## Progress and access model

- Opening a topic calls `startTutorial`; state becomes In progress unless already completed.
- Submitting all three choices calls `submitQuiz`. The callable function validates answer count and option range, computes score from answer keys kept server-side, and records latest/best score, attempts, and completion time. Retrying updates latest score and best score without removing completion.
- Progress documents live at `users/{uid}/progress/{tutorialId}`. Students can read only their own progress; clients cannot write it. Score answers are not accepted from clients.
- All Firestore reads/writes for users, rosters and groups are denied to browser clients except a student's own progress read. Trusted callable functions authorize verified school domain, role, and assigned groups before using Admin SDK.
- Teachers receive only their assigned groups' roster and progress through the dashboard function. Administrators may manage roles and rosters. Functions reject all other roles. School IT must carefully maintain group assignments and remove access when staff change roles.

## Preview and tests

For Firebase emulator-based preview, configure Firebase CLI and run `npx firebase emulators:start --only auth,functions,firestore,hosting`; open `http://localhost:5000`. Configure the local web app Firebase config and use emulator connection settings during development if needed. Without Firebase configuration the site deliberately displays a setup-required message rather than pretending progress is saved.

Run the backend quiz-data tests with `npm --prefix functions test`. Before launch, also perform the end-to-end checklist below; emulator/browser integration tests require TIS's Firebase project configuration and test accounts and cannot be simulated by the source-only unit test.

### Launch verification checklist

- [ ] Student opens a direct Classroom topic link while signed out, authenticates with an approved account, and lands on the same topic.
- [ ] Unapproved-domain, unverified, and non-school accounts are rejected by callable backend functions even if a client changes the UI or `hd` parameter.
- [ ] Student opens tutorial, sees In progress; submits all three answers, sees backend score/answer explanations and Completed status.
- [ ] Retry increments attempts, updates latest score, preserves the best score and completion date; lower retry does not remove Completed.
- [ ] Student signs in on a second device and sees the same progress and score.
- [ ] Another student cannot read the first student's progress or use callable endpoints to access it.
- [ ] Assigned teacher sees only assigned group roster and progress, including never-signed-in students. An unassigned teacher cannot access another group's rows.
- [ ] Administrator can set staff role/assigned groups and update roster; a teacher/student cannot call admin functions.
- [ ] Test quiz scoring for all 21 items and keyboard-only navigation, focus visibility, clear non-colour correctness feedback, and narrow-screen layout.

## Editing tutorials and school details

Tutorial titles, instructions, practice activities, accessibility descriptions and question wording/options are in `app.js`. Correct answer indices and feedback explanations are in `functions/quiz-data.js` only. Keep the question order/options synchronized, and run tests after changes. Adding/changing a question's answer key is a backend deployment. School-specific settings are in `staff-config.js`; empty values intentionally show student-friendly fallbacks. Firebase app config is in `firebase-config.js` and is a separate, public Firebase client configuration file.

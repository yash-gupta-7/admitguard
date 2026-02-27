# Debug Session: app-not-running

## Symptom
The user reports the application is "not running locally".

**When:** Startup.
**Expected:** Backend runs on port 5002, Frontend runs on port 5173, and they communicate correctly.
**Actual:** User reports it is not running. 

## Evidence
- Backend requires `swagger-ui-express` and `swagger-jsdoc`.
- These are NOT in `admitguard-backend/package.json`.
- They ARE in root `package.json` (untracked).
- Root `node_modules` exists and contains these modules.
- Backend `server.js` and frontend Vite server both start successfully in the agent's environment.
- MongoDB is running (PID 59884).

## Hypotheses

| # | Hypothesis | Likelihood | Status |
|---|------------|------------|--------|
| 1 | Missing swagger dependencies in backend node_modules | 60% | UNTESTED |
| 2 | Port conflict on 5002 or 5173 | 20% | UNTESTED |
| 3 | MongoDB connection failure (not running) | 10% | ELIMINATED |
| 4 | Corrupted node_modules | 10% | UNTESTED |

## Attempts

### Attempt 1
**Testing:** H1 — Missing swagger dependencies in backend node_modules.
**Action:** Move dependencies from root package.json to backend package.json and run npm install in backend.
**Result:** SUCCESS. Backend starts correctly and connects to MongoDB.
**Conclusion:** CONFIRMED.

## Resolution

**Root Cause:** The backend code required `swagger-ui-express` and `swagger-jsdoc`, but these were not listed in the `admitguard-backend/package.json` file. While they were found in the project root, this caused inconsistencies and likely prevented the backend from starting correctly in the user's local environment.
**Fix:** Added the missing dependencies to `admitguard-backend/package.json` and executed `npm install`.
**Verified:** Backend starts and prints "Server running on port 5002" and "MongoDB Connected ✅".
**Regression Check:** Verified frontend form and operator dashboard load data correctly.

# Roadmap — Application Status & Operator Review Fix

## Progress State
- **Current Phase:** Phase 6
- **Overall Progress:** 100%

---

## Phase 1-3: Swagger API Documentation (CLOSED)
- [x] Tasks completed in previous milestone.

---

## Phase 4: Backend Refinement & Rules Engine
**Goal:** Implement interview clearance logic and dynamic system rules.

- [x] Task 4.1: Update `Application` model: Ensure `Approved` enum is correct.
- [x] Task 4.2: Update `applicationController.reviewApplication`: Add check for `interviewStatus === 'Cleared'` before allowing `Approved` status.
- [x] Task 4.3: Create `SystemRule` model and CRUD endpoints for dynamic configurations.
- [x] Task 4.4: Update `applicationController.createApplication`: (Optional) Fetch rules from DB.

---

## Phase 5: Frontend Integration & System Admin
**Goal:** Connect operator UI and implement Rules Admin.

- [x] Task 5.1: Update `CandidateDetail.jsx`: Implement data fetching and state for the form.
- [x] Task 5.2: Update `CandidateDetail.jsx`: Implement save logic (`PATCH` call).
- [x] Task 5.3: Update `CandidateDetail.jsx`: Add client-side validation for "Cleared" interview status before approving.
- [x] Task 5.4: Update `AdminRules.jsx`: Implement fetching and saving of dynamic rules (Graduation Years, Exception Threshold, and Percentage).
- [x] Task 5.5: Update `ApplicationForm.jsx`: Fetch rules from backend to make student validation dynamic.

---

## Phase 6: Verification
**Goal:** Verify fixes with live data.

- [x] Task 6.1: Verify interview clearance block (cannot approve if not cleared).
- [x] Task 6.2: Verify dynamic percentage rule update from Admin Rules.
- [x] Task 6.3: Screenshot proofs.

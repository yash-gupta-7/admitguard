# Specification — Application Status & Operator Review Fix

**Status:** FINALIZED
**Version:** 1.0.0
**Owner:** Antigravity

## 1. Goal
Fix the application status naming and logic, and implement the operator review submission functionality which is currently using mock data.

## 2. Requirements

### 2.1 Backend Changes
- **Status Rename**: Change `Auto-Approved` to `Approved` in the `Application` model enum and throughout the codebase.
- **Logic Update**: If there are ANY exceptions (`exceptionCount > 0`), the status should be `Manual Review`. If there are 0 exceptions, it should be `Approved`. (Assumption: "not pre approved" means system should not auto-approve if exceptions exist).
- **Validation**: Ensure `reviewApplication` controller correctly saves `finalStatus` and `operatorRemarks`.

### 2.2 Frontend Changes
- **CandidateDetail.jsx**:
    - Replace mock data with actual API call to `GET /api/applications/:id`.
    - Implement state management for the review form (status, remarks, etc.).
    - Implement `handleSave` to call `PATCH /api/applications/:id/review`.
    - Handle success/error feedback.
- **Port Inconsistency**: Fix `Dashboard.jsx` to use port `5002` instead of `5001`.
- **Enum Alignment**: Ensure all status badges and selectors use the new `Approved` value instead of `Auto-Approved`.

## 3. Verification Plan
- **Manual Test**: Create an application with 1 exception and verify it's marked as `Manual Review`.
- **Manual Test**: Create an application with 0 exceptions and verify it's marked as `Approved`.
- **Manual Test**: Open an application as an operator, change status to `Approved` or `Rejected`, add remarks, and save. Verify the changes persist in the database and reflect in the UI.
- **Console Check**: Verify no 404 or connection errors in the browser console regarding port `5001`.

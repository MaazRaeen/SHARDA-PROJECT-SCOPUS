# Fix 404 Error for /api/papers/consolidated Endpoint

## Issue
GET http://localhost:3000/api/papers/consolidated returns 404 (Not Found)

## Root Cause
Inline mongoose model definition in controller causing registration conflicts.

## Plan
- [x] Create proper ShardaAuthor model file in models/ directory
- [x] Update paperController.js to import the model
- [x] Combine Author and Department in same column

## Execution
- [x] Step 1: Create BackEnd/models/ShardaAuthor.js
- [x] Step 2: Update BackEnd/controllers/paperController.js to import model
- [x] Step 3: Update paper-list.component.html - combined author + dept in same column
- [x] Step 4: Update paper-list.component.css - new styling for combined columns
- [ ] Step 5: Restart the backend server and test




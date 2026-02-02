# TODO: Add "Cited By" Column

## Progress Tracking

### Backend Changes
- [x] 1. Add `citedBy` field to `BackEnd/models/ShardaAuthor.js` schema
- [x] 2. Update `BackEnd/controllers/paperController.js`:
  - [x] a. Update `normalizeRowFields()` to extract "cited by" column
  - [x] b. Update `extractShardaAuthors()` to include `citedBy`
  - [x] c. Update `getConsolidatedPapers()` aggregation
  - [x] d. Update `downloadConsolidatedCSV()` export

### Frontend Changes
- [x] 3. Update `FrontEnd/src/app/models/paper.model.ts` interface
- [x] 4. Update `FrontEnd/src/app/components/paper-list/paper-list.component.html`
- [x] 5. Update `FrontEnd/src/app/components/paper-list/paper-list.component.css`

## Summary
All tasks completed successfully! The "Cited By" column has been added to the application.

**Changes made:**
1. **Backend Model**: Added `citedBy` field (Number, default 0) to ShardaAuthor schema
2. **Backend Controller**: 
   - Updated CSV processing to detect "cited_by", "citedby", "citations", or "citation_count" columns
   - Updated aggregation queries to include `citedBy` in consolidated papers
   - Updated CSV download to export `citedBy` column
3. **Frontend Model**: Added `citedBy: number` to `ConsolidatedPaper` interface
4. **Frontend HTML**: Added "Cited By" column header and data cell to the table
5. **Frontend CSS**: Added styling for the new column and citation badge (amber colored)



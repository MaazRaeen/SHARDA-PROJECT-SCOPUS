# TODO - Search and Filter Enhancement

## Task:
- Improve search functionality to match papers by string in paper title, author names, and source
- Ensure department dropdown shows proper list for filtering

## Plan:

### Step 1: Backend Changes
- [x] Update `getConsolidatedPapers` in `paperController.js` to search across:
  - paperTitle
  - authors.authorName
  - sourcePaper
  - publisher
- [x] Ensure department filter works correctly

### Step 2: Testing
- [ ] Verify search matches author names
- [ ] Verify search matches source/publication names
- [ ] Verify department dropdown shows correct list
- [ ] Verify filtering by department shows relevant papers

## Status:
- [x] Backend changes completed
- [ ] Testing pending


# TODO - Scopus Pagination Implementation

## Phase 1: Update ScopusService
- [x] Add `searchPapersPaginated` method that accepts startIndex parameter
- [x] Return pagination info (total, startIndex, count)
- [x] Extract department from affiliation data (like manual CSV)

## Phase 2: Update ScopusFetchComponent (TypeScript)
- [x] Add pagination state properties (currentPage, totalPages, itemsPerPage, etc.)
- [x] Implement `loadMore()` method to fetch next batch
- [x] Modify `searchScopus()` to reset and load first batch
- [x] Update success handler to accumulate papers
- [x] Add computed properties for pagination info
- [x] Add `loadAllPapers()` convenience method

## Phase 3: Update ScopusFetchComponent (HTML)
- [x] Add pagination info text (Showing X-Y of Z papers)
- [x] Add "Load More" button with loading state
- [x] Add "Load All Remaining" button
- [x] Add "All Loaded" badge when complete
- [x] Display author name and department (same as manual CSV)

## Phase 4: Update ScopusFetchComponent (CSS)
- [x] Add styles for pagination info bar
- [x] Add styles for Load More button
- [x] Add styles for Load All button
- [x] Add styles for All Loaded badge
- [x] Author with department display styles (matches paper-list)

## Phase 5: Testing
- [ ] Test initial load of first 100 papers
- [ ] Test "Load More" functionality
- [ ] Verify papers accumulate correctly
- [ ] Test end-of-results scenario (no more papers)
- [ ] Verify author departments are extracted correctly




# TODO: Department Fix Task

## Task: CSV Upload Table - Return empty string instead of "General" when no department found

### Issue
When uploading a CSV file or fetching from Scopus API, if a department is not found, the system was returning "General" instead of an empty string.

### Changes Made

#### File: BackEnd/controllers/paperController.js
- **Location**: `saveScopusPapers` function
- **Change**: Changed `const department = author.department || 'General';` to `const department = author.department || '';`
- **Line**: ~903

#### File: BackEnd/controllers/paperController.js
- **Location**: `getAuthorDepartments` function
- **Enhancement**: Added partial matching logic to find authors when names don't exactly match
- This helps match Scopus author names with database entries

#### File: FrontEnd/src/app/components/scopus-table/scopus-table.component.html
- **Change**: Updated author cell to display department next to author name
- Each author now shows: `Author Name (Department)` in the same cell

#### File: FrontEnd/src/app/components/scopus-table/scopus-table.component.css
- **Added**: Complete CSS styling for the scopus-table component:
  - `.author-item` - flex container for author+dept
  - `.author-name` - author name styling
  - `.author-dept` - smaller department badge styling
  - `.author-dept-empty` - placeholder when no department

#### File: FrontEnd/src/app/components/scopus-table/scopus-table.component.ts
- **Change**: Updated to use `searchPapersWithDepartments()` instead of `searchPapers()`
- This fetches department data from the database

#### File: FrontEnd/src/app/services/scopus.service.ts
- **Added**: `KNOWN_SHARDA_AUTHORS` mapping - predefined list of Sharda authors with their departments
- **Added**: `getDepartmentFromKnownAuthors()` method - fallback lookup when database is empty
- **Updated**: `searchPapersWithDepartments()` to use known authors mapping as final fallback

### How Department Display Works

1. **Primary Source**: Scopus API affiliation data (if available)
2. **Secondary Source**: Database lookup (from uploaded CSV)
3. **Tertiary Source**: Predefined author mapping (fallback)

### Status
- [x] Analyze the codebase
- [x] Create TODO file
- [x] Fix backend to return empty string instead of "General"
- [x] Update scopus-table HTML to display departments
- [x] Add CSS for department styling
- [x] Update scopus-table to use department-enriched API
- [x] Add partial matching for author name lookup
- [x] Add predefined author mapping as fallback

### Notes
The `extractShardaAuthors` function already correctly returns empty string when department is not found (see comment at line ~87).
Both scopus-fetch and scopus-table components now display departments next to author names in the same cell without overlapping.

**To see departments in the Scopus table:**
1. Upload a CSV with author-department data first, OR
2. Authors in the predefined `KNOWN_SHARDA_AUTHORS` mapping will have their departments shown
3. The matching is case-insensitive and supports partial name matching


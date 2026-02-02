# TODO - Scopus API Key Integration

## Task:
Update Scopus API integration to use API key from environment file instead of manual entry.

## Plan:

### Step 1: Backend Changes
- [ ] Add new route `/api/papers/scopus-key` in `paperRoutes.js`
- [ ] Add controller method `getScopusApiKey` in `paperController.js` to return API key from process.env

### Step 2: Frontend Changes
- [ ] Update `ScopusService` to fetch API key from backend when not using custom key
- [ ] Modify `ScopusFetchComponent` to load default API key from backend on init

### Step 3: Testing
- [ ] Ensure SCOPUS_API_KEY is set in BackEnd/.env
- [ ] Test API search functionality with default key
- [ ] Verify custom key override still works

## Status:
- [ ] Backend changes pending
- [ ] Frontend changes pending
- [ ] Testing pending

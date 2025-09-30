# Cyera Test Automation Framework

Test automation framework for the Demoblaze e-commerce application using Playwright and TypeScript.

## How to Install Dependencies

### Prerequisites

- Node.js (version 18.x or higher)
- npm (version 9.x or higher)

### Installation Steps

1. **Install project dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

3. **Verify installation (optional):**
   ```bash
   npm run build
   ```

## Tests Execution Instructions

### 1. Start the Mock API Server (Required for API tests)

```bash
npm run mock-api
```

Keep this terminal open and run tests in a new terminal window.

### 2. Run Tests

**Run all tests:**
```bash
npm run test:all
```

**Run UI tests only:**
```bash
npm run test:ui
```

**Run API tests only:**
```bash
npm run test:api
```

**Run specific test files:**
```bash
# Product catalog validation
npx playwright test tests/ui/ProductCatalogValidation.spec.ts

# Product details navigation
npx playwright test tests/ui/ProductDetailsNavigation.spec.ts

# Add to cart functionality
npx playwright test tests/ui/AddToCartFunctionality.spec.ts

# Edge cases - invalid product selection
npx playwright test tests/ui/edge-cases/InvalidProductSelection.spec.ts

# Edge cases - rapid cart actions
npx playwright test tests/ui/edge-cases/RapidCartActions.spec.ts

# API validation
npx playwright test tests/api/api-validation.spec.ts

# Invalid payloads (backend validation)
npx playwright test tests/api/invalid-payloads.spec.ts

# Performance tests
npx playwright test tests/api/Performance.spec.ts
```

**View test report:**
```bash
npx playwright show-report
```

## Assumptions and Limitations

### Assumptions

1. **Application Availability**
   - The Demoblaze application (`https://www.demoblaze.com/`) is accessible and functional
   - Product catalog has products available for testing
   - Application structure and element selectors remain stable

2. **Mock API Server**
   - API tests use a local mock server (json-server) on port 3001
   - Mock server behaves similarly to the real API but is more lenient with validation
   - Mock data is static and defined in `mock-api/db.json`

3. **Test Environment**
   - Tests run on desktop browsers with 1920x1080 viewport
   - JavaScript is enabled
   - Stable network connection is available

4. **Product Data**
   - Product IDs follow sequential numbering (1, 2, 3, etc.)
   - Product details are consistent between catalog and details pages
   - Test data in mock server matches expected format

### Limitations

1. **Test Isolation**
   - API tests must run with single worker (`--workers=1`) to avoid mock server conflicts
   - This is handled automatically in the npm scripts
   - Some tests may leave data in the mock server state

2. **Mock Server Validation**
   - json-server accepts invalid payloads that a real API might reject
   - Error responses may differ from actual backend implementation
   - Invalid payload tests document current mock server behavior, not necessarily real API behavior

3. **Edge Case Coverage**
   - Edge case tests cover basic scenarios (invalid product ID, rapid clicking)
   - Not all possible edge cases and negative scenarios are covered
   - Additional edge cases may exist in production environment

4. **Performance Testing**
   - Performance tests use localhost mock API
   - Real API performance will be significantly different
   - Network latency and real-world conditions are not simulated
   - Performance benchmarks (< 2 seconds) are for mock server only

5. **Browser Support**
   - Tests are configured for Chromium by default
   - Firefox and WebKit are available but not actively tested
   - Mobile browsers are not included in the test suite

6. **Data Dependencies**
   - Tests depend on specific products existing in the Demoblaze catalog
   - Changes to the live application may cause test failures
   - Mock API data may become outdated if the real application changes

7. **Concurrent Execution**
   - API tests cannot run in parallel due to shared mock server state
   - UI tests can run in parallel (2 workers configured)
   - Running multiple test sessions simultaneously may cause port conflicts

8. **No Authentication**
   - Tests do not cover login/authentication flows
   - All tests assume public access to the application
   - Cart functionality tested without user authentication

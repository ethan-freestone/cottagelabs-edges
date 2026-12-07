# Development Suite for Edges

This directory aims to comprise everything a developer needs to get started with running TDD and implementation-agnostic development within edges.

## OpenSearch
under `/docker` there is a docker-compose file which spins up an OS instance and seeds it with some test data. These test data are available through `/fixtures` as JSON files, allowing easy spin up of standalone indices and results for testing purposes.

## Testing

Edges testing happens on two axes, unit and integration. Both are written using Vitest, which supports running tests directly in Node and in real browsers through its Playwright browser provider.

### When to write which tests

Generally aim for the lowest level of testing that can prove the functionality when looking to add a new test.

**Unit tests** exercise individual functions, classes, components or renderers in isolation. Dependencies can be mocked, where not overly complex, to provide repeatable environments. Unit tests should not require any external services.

**Integration tests** test the relationships between multiple parts of Edges, including components, renderers, query adapters and the search lifecycle. These may make use of OpenSearch and can exercise complete Edge instances through real browser interactions.

Tests should run in Node where possible, with browser-based testing used where DOM rendering or browser interactions are required.

Browser-based tests should use the `.browser.test.js` filename suffix. All other tests use `.test.js`.

There is also an important distinction in what tests should aim to access and the hook-in points for them. Unit tests can (and indeed in some cases MUST) include hooks and calls to inner state and depend on implementation detail. Integration tests may rely on *testing* inner state in order to verify results, but should generally NOT be exercising internal implementation details where possible, instead focusing on calling public API methods or interacting with rendered components.

As the tests get more "real world", the testing methods MUST get more real world as well.

### Test Structure

Tests should be organised in such a way that their output is easy to read and analyse, providing instant debug information on failure. They also should aim to allow for "matrix" style expansions, where a single test definition can independently verify the same behaviour across multiple inputs and configurations.

This should roughly be organised using `describe`, `beforeEach`, `afterEach` and `test` with setup scoped to each scenario and making use of `describe.each` and `test.each` where useful.

Each test should verify a single behaviour, usually a single assertion although on occasion grouping multiple assertions may represent one useful diagnostic. Tests should be independently executable and should not depend on the order in which they're run.

Roughly speaking that means a test should be:

- describe/beforeEach - Main setup
  - test - Some test blocks for basic behaviour
  - describe/beforeEach - Some action
    - test - Test blocks for outcomes of this behaviour

This nested shape (continuing wherever actions in a given order are important) keeps the tests independently executable, rather than a flat structure which *requires* everything to run to test properly.

### Component Interactors

Component interactors provide a consistent way to interact with and query rendered Edges components without requiring each individual test to understand the underlying renderer implementation.

Interactors identify specific component instances and should aim to support multiple renderers where these provide equivalent functionality.

Interactors should represent meaningful actions for a component as well as exposing its elements through Vitest locators. They should not duplicate functionality provided by Vitest or bypass the behaviour being tested.

For example:

```javascript
await SearchBox("search").search("optics");

await expect.element(SearchBox("search").input)
  .toHaveValue("optics");
```

### Test Harness

The Edges test harness provides reusable functionality for loading Edges, mounting individual renderers, constructing Edge instances and cleaning up between tests.

Tests should focus on the configuration and behaviour being tested rather than repeatedly implementing the infrastructure required to run them.

Helpers are also available for waiting for Edge search cycles to complete.

### Running Tests

Unit tests can be run independently without any external services.

```bash
npm run test:unit
```

Integration tests may require OpenSearch, which can be started and populated with fixture data using:

```bash
npm run services:start
npm run test:integration
```

To run all tests:

```bash
npm run test
```

### Browser Support

Browser-based tests run against Chromium by default, with Firefox and WebKit available locally by setting the `TEST_FIREFOX` and `TEST_WEBKIT` environment variables respectively.

```bash
TEST_FIREFOX=true npm run test
TEST_WEBKIT=true npm run test
```

Developers only need to install the browsers they intend to test against.

```bash
npx playwright install chromium
npx playwright install firefox
npx playwright install webkit
```

Additional system dependencies may be required depending on the host operating system.

CI automatically runs browser-based tests against Chromium, Firefox and WebKit.

## Development Pages

The development homepage provides a catalogue of independently accessible pages which allow developers to manually explore, demonstrate and debug Edges functionality.

These pages are independent of the testing infrastructure and should not depend on test code.
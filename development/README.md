# Development Suite for Edges

This directory aims to comprise everything a developer needs to get started with running TDD and implementation-agnostic development within edges.

## OpenSearch
under `/docker` there is a docker-compose file which spins up an OS instance and seeds it with some test data. These test data are available through `/fixtures` as JSON files, allowing easy spin up of standalone indices and results for testing purposes.

## Testing
Edges testing happens on 3 axes, unit, integration and e2e. The `vitest` NPM module is used for unit and integration tests, and playwright is introduced for 2=e2e testing.

### When to write which tests
Generally aim for the "lowest" testing framework that can prove the functionality when looking to add a new test. 

**Unit tests** are written with vitest and exercise individual functions, classes, components or renderers in isolation. Dependencies can be mocked, where not overly complex, to provide repeatable environments. Unit tests should not require any external services.

**Integration tests** are also written with vitest and test the relationships between multiple parts of Edges, including components, renderers, query adapters and search lifecycle. These may make use of OpenSearch and can test rendered DOM output with JSDOM.

**E2E tests** are written with playwright and exercise Edges as a complete application through a real browser and real interactions with pages. This ensures that functionality that an actual user makes use of is exercised and tested.


Rendering alone is not enough to force a test to move to e2e. Rendered output and interactions can often be fully testing using JSDOM, and preference should be given to testing this behaviour through Vitest where possible. Functionality which depends on actual browser behaviour, layout or complete user stories should be tested with playwright.

There is also an important distinction in what tests should aim to access and the hook-in points for them. Unit tests can (and indeed in some cases MUST) include hooks and calls to inner state and depend on implementation detail. Integration tests may rely on _testing_ inner state in order to verify results, but should generally NOT be exercising internal implementation details where possible, instead focusing on calling public API methods. E2E tests should NOT test anything that cannot be triggered by a user directly through the browser.

As the tests get more "real world", the testing methods MUST get more real world as well.

### Test Structure

Tests should be organised in such a way that their output is easy to read and analyse, providing instant debug information on failure. They also should aim to allow for "matrix" style expansions, where a single test definition can independently verify the same behaviour across multiple inputs and configurations.

This should roughly be organised using `describe`, `beforeEach`, `afterEach` and `test` with setup scoped to each scenario and making use of `describe.each` and `test.each` where useful. Playwright doesn't support this exact setup, but the same principles apply, and can be achieved by generation individual test definitions.

Each test should verify a single behaviour, usually a single assert although on occasion grouping multiple assertions may represent one useful diagnosotic. Tests should (thorough the above structure) be independently executable and should not depend on the order in which they're run. 

Roughly speaking that means a test should be:
- describe/beforeEach - Main setup
  - test - some test blocks for basic behaviour
  - describe/beforeEach - Some action
    - test - test blocks for outcomes of this behaviour

This nested shape (continuing wherever actions in a given order are important) keeps the tests independently executable, rather than a flat structure which _requires_ everything to run to test properly.

### Component Interactors
NOTE: "Component" here does not necessarily mean Edges component, rather a well-boundaried chunk of functionality which multiple tests must interact with consistently. An Edges component is one such example, but equally an interactor for the entire query handling engine might be appropriate.

Component interactors provide a consistent way to interact with and query a defined piece of functionality, without requiring each individual test to understand its underlying implementation or establish its own API for interacting with it.

Interactors should represent meaningful actions for a component as well as state, rather than exposing internal implementation details for tests to use directly.

Wherever practical interactors should be aimed to be reusable across all 3 test types, with environment specific behaviour delegated to the appropriate test framework.

Interactors must not bypass the functionality under test. For example, an interactor exercising a rendered search box must interact with the rendered input rather than directly calling the underlying Edges component's search methods.

Helpers which construct components, configure their state or prepare test data are separate from interactors and may be used where appropriate within unit and integration tests.
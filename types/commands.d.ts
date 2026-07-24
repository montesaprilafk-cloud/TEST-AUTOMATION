/**
 * TypeScript declarations for custom Cypress commands.
 *
 * You do NOT need to use TypeScript. This file only makes VS Code smarter
 * when beginner QA users type custom Cypress commands.
 */

declare namespace Cypress {
  interface Chainable<Subject = any> {
    /**
     * Primary readable-error command. Use once before an important business
     * action/assertion so Cypress failures become understandable in reports.
     *
     * @example
     * cy.setFailureContext({
     *   feature: "Branch Masterfile",
     *   scenario: "[BRANCH-001] Add branch",
     *   step: "Save new branch record",
     *   expected: "System should save the branch successfully",
     *   rootCause: "Save API failed or duplicate data exists",
     *   testData: "branchName=Main Branch",
     * });
     */
    setFailureContext(context: FailureContext): Chainable<void>;

    /**
     * Compatibility helper. Prefer cy.setFailureContext({ feature, ... }).
     */
    setFeature(feature: string): Chainable<void>;

    /**
     * @deprecated Use cy.setFailureContext({ step, ... }) in new specs.
     */
    step(failedStep: string, extras?: Record<string, unknown>): Chainable<void>;

    /**
     * @deprecated Prefer normal expect()/should() plus cy.setFailureContext().
     */
    expectEqual(
      actual: unknown,
      expected: unknown,
      context?: Record<string, unknown>,
    ): Chainable<void>;

    /**
     * Cached session login. Use in beforeEach for EVERY authenticated spec.
     *
     * @example beforeEach(() => { cy.traccLogin(); });
     */
    traccLogin(): Chainable<void>;
  }
}

/**
 * Context object used by readable error reporting.
 * All fields are optional. Missing values are inferred from the Cypress error.
 */
interface FailureContext {
  /** Feature/module name, e.g. "Branch Masterfile" */
  feature?: string;
  /** Test scenario description with test case ID */
  scenario?: string;
  /** Beginner-friendly alias for failedStep, e.g. "Save new branch record" */
  step?: string;
  /** The specific step that failed */
  failedStep?: string;
  /** What was expected to happen */
  expected?: string;
  /** What actually happened */
  actual?: string;
  /** Best known root cause of the failure */
  rootCause?: string;
  /** @deprecated Use rootCause in new specs. */
  possibleCause?: string;
  /** Test data values used in the scenario */
  testData?: string;
  /** Business impact in plain English */
  businessImpact?: string;
  /** CSS/XPath selector, when known */
  selector?: string;
  /** Arbitrary extra context */
  [key: string]: unknown;
}


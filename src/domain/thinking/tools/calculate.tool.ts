/**
 * Safe mathematical expression evaluation
 *
 * Only allows numbers and basic operators, preventing code injection.
 * Uses Function constructor instead of eval() to avoid direct code execution
 * in the caller's scope.
 */
export function calculate(expression: string): number {
  try {
    // Safety check: only allow numbers, operators, parentheses, and spaces
    if (!/^[\d+\-*/().\s]+$/.test(expression)) {
      throw new Error(
        'Invalid expression: only numbers and basic operators allowed',
      );
    }

    // Use Function constructor instead of eval() — runs in global scope
    // without access to local variables, reducing injection surface.
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    const fn = new Function(`"use strict"; return (${expression});`) as () => unknown;
    const result = fn();
    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error('Invalid calculation result');
    }
    // Precision control: round to 4 decimal places
    return Math.round(result * 10000) / 10000;
  } catch (error) {
    throw new Error(
      `Calculation error: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

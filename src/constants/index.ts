/**
 * Constants Index
 * Central export point for all constants
 */

export { URLS } from './urls';
export { TEST_DATA } from './testData';

// Re-export everything as a single object for convenience
import { URLS } from './urls';
import { TEST_DATA } from './testData';

export const CONSTANTS = {
  URLS,
  TEST_DATA
};

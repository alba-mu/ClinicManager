/**
 * @file user.ts
 * @description User type definitions for API and UI layers.
 */

/**
 * User model used throughout the client.
 */
export interface User {
  username: string;
  role: string;
}
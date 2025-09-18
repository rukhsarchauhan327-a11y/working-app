// Simple storage interface for calculator app (no user management needed)
export interface IStorage {
  // No storage methods needed for simple calculator
}

export class MemStorage implements IStorage {
  constructor() {
    // Minimal storage for calculator app
  }
}

export const storage = new MemStorage();

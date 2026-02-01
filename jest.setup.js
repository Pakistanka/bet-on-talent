import '@testing-library/jest-dom';

// Mock IntersectionObserver for MatchList infinite scroll tests
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
};

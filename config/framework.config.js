require('dotenv').config();

const toNumber = (value, fallback) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? fallback : parsed;
};

const toString = (value, fallback) => {
  if (typeof value !== 'string') {
    return fallback;
  }

  const normalized = value.trim();
  return normalized.length > 0 ? normalized : fallback;
};

module.exports = {
  apiBaseUrl: toString(process.env.API_BASE_URL, 'https://automationexercise.com/api'),
  defaultTimeout: toNumber(process.env.DEFAULT_TIMEOUT_MS, 30000),
  reportDir: toString(process.env.REPORT_DIR, 'reports'),
  credentials: {
    email: toString(process.env.TEST_EMAIL, 'test@example.com'),
    password: toString(process.env.TEST_PASSWORD, 'Test123!'),
  },
  deleteAccount: {
    email: toString(process.env.DELETE_ACCOUNT_EMAIL, 'nonexistent@example.com'),
    password: toString(process.env.DELETE_ACCOUNT_PASSWORD, 'WrongPass123!'),
  },
  products: {
    defaultId: toNumber(process.env.PRODUCT_ID, 1),
    fallbackId: toNumber(process.env.INVALID_PRODUCT_ID, 999999),
    searchTerm: toString(process.env.SEARCH_TERM, 'shirt'),
    randomSearchPrefix: toString(process.env.RANDOM_SEARCH_PREFIX, 'random_'),
  },
};

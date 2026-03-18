const path = require('node:path');
const frameworkConfig = require('./framework.config');

module.exports = {
  rootDir: path.resolve(__dirname, '..'),
  testMatch: ['<rootDir>/tests/integration/**/*.spec.js'],
  testEnvironment: 'node',
  verbose: true,
  globalSetup: '<rootDir>/config/jest.globalSetup.js',
  globalTeardown: '<rootDir>/config/jest.globalTeardown.js',
  collectCoverage: false,
  coverageDirectory: '<rootDir>/coverage',
  coveragePathIgnorePatterns: ['/node_modules/', '/config/', '/tests/fixtures/'],
  reporters: [
    'default',
    [
      'jest-junit',
      {
        outputDirectory: frameworkConfig.reportDir,
        outputName: 'jest-junit.xml',
        ancestorSeparator: ' › ',
      },
    ],
  ],
  testTimeout: frameworkConfig.defaultTimeout + 10000,
  maxWorkers: 1,
};

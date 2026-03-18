const fs = require('node:fs');
const path = require('node:path');
const frameworkConfig = require('./framework.config');

module.exports = async () => {
  const reportPath = path.resolve(process.cwd(), frameworkConfig.reportDir);
  if (!fs.existsSync(reportPath)) {
    fs.mkdirSync(reportPath, { recursive: true });
  }
  process.env.TZ = 'UTC';
};

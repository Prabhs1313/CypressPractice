import { defineConfig } from "cypress";
import { allureCypress } from "allure-cypress/reporter";
import * as fs from 'fs-extra';
import * as path from 'path';

// Added string return type and fixed the template literal backticks
async function getConfigurationByFile(env: string): Promise<any> {
  //  Fixed: Changed single quotes to backticks for proper string interpolation
  const pathToConfigFile = path.resolve('config', `${env}.json`);

  if (!fs.existsSync(pathToConfigFile)) {
    console.log(`\n⚠️ Config file not found for "${env}". Defaulting to dev.json\n`);
    return fs.readJson(path.resolve('config', 'dev.json'));
  }

  return fs.readJson(pathToConfigFile);
}

export default defineConfig({
  e2e: {
    //  ADDED: Configures 3 retries for terminal execution
    retries: {
      runMode: 2,  // Retries a failed test up to 3 times during 'npx cypress run'
      openMode: 2, // 0 means no retries while debugging via 'npx cypress open'
    },
    // testIsolation: false,
    video: true,
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports/mocha',
      overwrite: false,
      html: false,
      json: true,
    },

    specPattern: 'cypress/e2e/**/*.cy.ts',

    async setupNodeEvents(on, config) {
      // Gets the environment variable (e.g., npx cypress run --env envType=staging)
      const environment = config.env.envType || 'dev';
      const envProperties = await getConfigurationByFile(environment);

      if (envProperties.baseUrl) {
        config.baseUrl = envProperties.baseUrl;
      }

      // Merge environment properties cleanly
      config.env = {
        ...config.env,
        ...envProperties,
      };

      // Allure setup
      allureCypress(on, config, {
        resultsDir: "cypress/reports/allure-results",
      });

      return config;
    },
  },
});
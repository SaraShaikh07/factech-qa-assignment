exports.config = {
  runner: 'local',
  port: 4723,
  specs: ['../specs/**/*.spec.js'],
  maxInstances: 1,
  capabilities: [
    {
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': 'iPhone 15',
      'appium:platformVersion': '17.0',
      'appium:app': './apps/iOS.Simulator.SauceLabs.Mobile.Sample.app.zip',
      'appium:bundleId': 'com.saucelabs.SwagLabsMobileApp',
      'appium:autoAcceptAlerts': true,
    },
  ],
  logLevel: 'info',
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 60000,
  },
};
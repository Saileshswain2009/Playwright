// cucumber.js (project root)
module.exports = {
  default: {
    publishQuiet: true,                  // replaces '--publish-quiet'
    paths: ['features/**/*.feature'],    // optional but recommended
    require: [
      'features/support/hook.js',
      'features/step_definitions/**/*.js'
    ],
    format: ['progress'],                // or add your desired formatters
    parallel: 1                          // set >1 if you want parallel runs
  }
};
//module.exports={default: '--publish-quiet'}

//Parallel Running:-npx cucumber-js features/Ecommerce.feature --parallel 2 --exit --format html:cucumber-report.html
//Tags:-npx cucumber-js --tags "@Regression" --exit
/**
 * Test Runner
 * Executes all test cases and generates evaluation metrics
 */

const axios = require("axios");
const Evaluator = require("./utils/evaluator");
const testDataset = require("./tests/testDataset");

const BACKEND_URL = "http://localhost:3001";

async function runAllTests() {
  console.log("\n" + "=".repeat(70));
  console.log("🧪 AI APP GENERATOR - TEST SUITE");
  console.log("=".repeat(70));

  const evaluator = new Evaluator();
  const results = {
    realProducts: [],
    edgeCases: [],
    summary: {}
  };

  // Test Real Products
  console.log("\n📦 Testing Real Products (10 test cases)");
  console.log("-".repeat(70));

  for (const testCase of testDataset.realProducts) {
    const evaluation = await runTest(testCase);
    results.realProducts.push(evaluation);
    evaluator.evaluateGeneration(
      testCase,
      { success: evaluation.success, data: evaluation.result },
      evaluation.execution,
      evaluation.latency
    );
  }

  // Test Edge Cases
  console.log("\n🎯 Testing Edge Cases (10 test cases)");
  console.log("-".repeat(70));

  for (const testCase of testDataset.edgeCases) {
    const evaluation = await runTest(testCase);
    results.edgeCases.push(evaluation);
    evaluator.evaluateGeneration(
      testCase,
      { success: evaluation.success, data: evaluation.result },
      evaluation.execution,
      evaluation.latency
    );
  }

  // Generate comprehensive report
  results.summary = evaluator.generateReport();

  // Print evaluation report
  evaluator.printReport();

  // Save results to file
  saveResults(results);

  return results;
}

async function runTest(testCase) {
  const startTime = Date.now();
  let success = false;
  let result = null;
  let execution = { simulationSuccess: false, errors: [], executableStatus: {} };

  try {
    console.log(`\nTest: ${testCase.id} - ${testCase.category}`);
    console.log(`Prompt: "${testCase.prompt.substring(0, 60)}..."`);

    const response = await axios.post(`${BACKEND_URL}/generate`, {
      prompt: testCase.prompt,
    });

    const latency = Date.now() - startTime;

    result = response.data.data;
    execution = result.execution || {};

    // Check if generation was successful
    success =
      response.status === 200 &&
      result.intent &&
      result.design &&
      result.schemas &&
      execution.simulationSuccess;

    console.log(`✓ Completed in ${latency}ms`);
    if (success) {
      console.log(`✓ Execution Ready - Readiness: ${execution.executableStatus?.readiness}%`);
    } else {
      console.log(`⚠ Issues found - Errors: ${execution.errors?.length || 0}`);
    }

    return {
      testId: testCase.id,
      category: testCase.category,
      success,
      result,
      execution,
      latency
    };
  } catch (error) {
    const latency = Date.now() - startTime;
    console.log(`✗ Failed: ${error.message}`);

    return {
      testId: testCase.id,
      category: testCase.category,
      success: false,
      result: null,
      execution: {
        simulationSuccess: false,
        errors: [error.message],
        executableStatus: { readiness: 0 }
      },
      latency
    };
  }
}

function saveResults(results) {
  const fs = require("fs");
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");

  // Save full results as JSON
  fs.writeFileSync(
    `./tests/results-${timestamp}.json`,
    JSON.stringify(results, null, 2)
  );

  // Save CSV for metrics
  let csv = "TestID,Category,Success,Latency(ms),Readiness(%),Errors\n";

  [...results.realProducts, ...results.edgeCases].forEach(result => {
    csv += `${result.testId},${result.category},${result.success},${result.latency},${result.execution?.executableStatus?.readiness || 0},${result.execution?.errors?.length || 0}\n`;
  });

  fs.writeFileSync(`./tests/results-${timestamp}.csv`, csv);

  // Save summary
  fs.writeFileSync(
    `./tests/summary-${timestamp}.json`,
    JSON.stringify(results.summary, null, 2)
  );

  console.log("\n💾 Results saved:");
  console.log(`   - results-${timestamp}.json`);
  console.log(`   - results-${timestamp}.csv`);
  console.log(`   - summary-${timestamp}.json`);
}

// Run tests if backend is running
async function main() {
  try {
    // Check if backend is running
    await axios.get(`${BACKEND_URL}/health`);
    await runAllTests();
  } catch (error) {
    console.error(
      "❌ Error: Backend is not running. Please start the backend with: npm run dev"
    );
    process.exit(1);
  }
}

main();

module.exports = { runAllTests };

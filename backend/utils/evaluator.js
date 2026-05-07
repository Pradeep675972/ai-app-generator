/**
 * Evaluation Framework
 * Tracks metrics and performance
 */

class Evaluator {
  constructor() {
    this.results = [];
    this.metrics = {
      totalTests: 0,
      successfulTests: 0,
      failedTests: 0,
      averageLatency: 0,
      averageRetries: 0,
      failureTypes: {}
    };
  }

  /**
   * Evaluate a single generation
   */
  evaluateGeneration(testCase, result, executionSimulation, latency) {
    const evaluation = {
      testId: testCase.id,
      category: testCase.category,
      prompt: testCase.prompt,
      success: result.success && executionSimulation.simulationSuccess,
      latency: latency,
      validationErrors: result.data?.validation?.errors?.length || 0,
      repaired: result.data?.repair?.repaired || false,
      executionReady: executionSimulation.executableStatus?.isExecutable || false,
      readiness: executionSimulation.executableStatus?.readiness || 0,
      timestamp: new Date().toISOString()
    };

    this.results.push(evaluation);
    this.updateMetrics(evaluation);

    return evaluation;
  }

  updateMetrics(evaluation) {
    this.metrics.totalTests++;

    if (evaluation.success) {
      this.metrics.successfulTests++;
    } else {
      this.metrics.failedTests++;
      const errorType = evaluation.category || "unknown";
      this.metrics.failureTypes[errorType] = (this.metrics.failureTypes[errorType] || 0) + 1;
    }

    // Update average latency
    const allLatencies = this.results.map(r => r.latency);
    this.metrics.averageLatency = 
      allLatencies.reduce((a, b) => a + b, 0) / allLatencies.length;
  }

  /**
   * Generate evaluation report
   */
  generateReport() {
    const successRate = this.metrics.totalTests > 0 
      ? (this.metrics.successfulTests / this.metrics.totalTests * 100).toFixed(2)
      : 0;

    const report = {
      summary: {
        totalTests: this.metrics.totalTests,
        successfulTests: this.metrics.successfulTests,
        failedTests: this.metrics.failedTests,
        successRate: `${successRate}%`
      },
      performance: {
        averageLatency: `${this.metrics.averageLatency.toFixed(0)}ms`,
        minLatency: `${Math.min(...this.results.map(r => r.latency)).toFixed(0)}ms`,
        maxLatency: `${Math.max(...this.results.map(r => r.latency)).toFixed(0)}ms`
      },
      reliability: {
        repairsNeeded: this.results.filter(r => r.repaired).length,
        executionReady: this.results.filter(r => r.executionReady).length,
        averageReadiness: (
          this.results.reduce((sum, r) => sum + r.readiness, 0) / this.metrics.totalTests
        ).toFixed(2) + "%"
      },
      failureAnalysis: this.metrics.failureTypes,
      categoryBreakdown: this.getCategoryBreakdown(),
      timestamp: new Date().toISOString()
    };

    return report;
  }

  /**
   * Get breakdown by category
   */
  getCategoryBreakdown() {
    const breakdown = {};

    this.results.forEach(result => {
      if (!breakdown[result.category]) {
        breakdown[result.category] = {
          total: 0,
          successful: 0,
          failed: 0
        };
      }

      breakdown[result.category].total++;
      if (result.success) {
        breakdown[result.category].successful++;
      } else {
        breakdown[result.category].failed++;
      }
    });

    return breakdown;
  }

  /**
   * Export metrics as JSON
   */
  toJSON() {
    return {
      results: this.results,
      aggregateMetrics: this.generateReport()
    };
  }

  /**
   * Export metrics as CSV
   */
  toCSV() {
    let csv = "TestID,Category,Success,Latency(ms),ValidationErrors,Repaired,ExecutionReady,Readiness(%)\n";

    this.results.forEach(result => {
      csv += `${result.testId},${result.category},${result.success},${result.latency},${result.validationErrors},${result.repaired},${result.executionReady},${result.readiness}\n`;
    });

    return csv;
  }

  /**
   * Print detailed report
   */
  printReport() {
    const report = this.generateReport();

    console.log("\n" + "=".repeat(60));
    console.log("📊 EVALUATION REPORT");
    console.log("=".repeat(60));

    console.log("\n📈 Summary:");
    console.log(`  Total Tests: ${report.summary.totalTests}`);
    console.log(`  ✓ Successful: ${report.summary.successfulTests}`);
    console.log(`  ✗ Failed: ${report.summary.failedTests}`);
    console.log(`  Success Rate: ${report.summary.successRate}`);

    console.log("\n⚡ Performance:");
    console.log(`  Average Latency: ${report.performance.averageLatency}`);
    console.log(`  Min Latency: ${report.performance.minLatency}`);
    console.log(`  Max Latency: ${report.performance.maxLatency}`);

    console.log("\n🛡️ Reliability:");
    console.log(`  Repairs Needed: ${report.reliability.repairsNeeded}`);
    console.log(`  Execution Ready: ${report.reliability.executionReady}`);
    console.log(`  Avg Readiness: ${report.reliability.averageReadiness}`);

    if (Object.keys(report.failureAnalysis).length > 0) {
      console.log("\n❌ Failure Analysis:");
      Object.entries(report.failureAnalysis).forEach(([type, count]) => {
        console.log(`  ${type}: ${count}`);
      });
    }

    console.log("\n📂 Category Breakdown:");
    Object.entries(report.categoryBreakdown).forEach(([category, stats]) => {
      console.log(`  ${category}: ${stats.successful}/${stats.total} successful`);
    });

    console.log("\n" + "=".repeat(60) + "\n");
  }
}

module.exports = Evaluator;

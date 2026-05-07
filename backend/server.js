const express = require("express");
const extractIntent = require("./pipeline/intentExtractor");
const systemDesigner = require("./pipeline/systemDesigner");
const schemaGenerator = require("./pipeline/schemaGenerator");
const validateSchemas = require("./pipeline/validator");
const repairSchemas = require("./pipeline/repairEngine");
const ExecutionSimulator = require("./utils/executionSimulator");

const app = express();

// Simple CORS - manually set headers
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  
  if (req.method === "OPTIONS") {
    res.sendStatus(200);
    return;
  }
  
  next();
});

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    status: "running",
    message: "AI App Generator Backend",
    version: "1.0.0",
    pipeline: [
      "intentExtraction",
      "systemDesign",
      "schemaGeneration",
      "validation",
      "repair"
    ]
  });
});

/**
 * Main Generation Endpoint
 * Runs the full multi-stage pipeline
 */
app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({
        success: false,
        error: "Invalid prompt - must be a non-empty string"
      });
    }

    console.log("\n" + "=".repeat(60));
    console.log("🚀 Starting Generation Pipeline");
    console.log("=".repeat(60));
    console.log(`📝 Prompt: "${prompt}"\n`);

    // Stage 1: Intent Extraction
    console.log("📊 Stage 1: Intent Extraction...");
    const intentData = await extractIntent(prompt);

    // Stage 2: System Design
    console.log("🏗️  Stage 2: System Design...");
    const designData = await systemDesigner(intentData);

    // Stage 3: Schema Generation
    console.log("📋 Stage 3: Schema Generation...");
    const schemas = await schemaGenerator(designData);

    // Stage 4: Validation
    console.log("✅ Stage 4: Validation...");
    const validationResult = validateSchemas(schemas);

    // Stage 5: Repair (if needed)
    let finalSchemas = schemas;
    let repairResult = { repaired: false };
    
    if (!validationResult.success) {
      console.log("🔧 Stage 5: Repair Engine...");
      repairResult = await repairSchemas(schemas, validationResult);
      finalSchemas = repairResult.schemas;
    }

    // Stage 6: Execution Simulation
    console.log("📡 Stage 6: Execution Simulation...");
    const simulator = new ExecutionSimulator(finalSchemas);
    const executionSimulation = await simulator.simulate();

    console.log("\n" + "=".repeat(60));
    console.log("✨ Pipeline Completed Successfully!");
    console.log("=".repeat(60) + "\n");

    // Return comprehensive result
    return res.json({
      success: true,
      data: {
        intent: intentData,
        design: designData,
        schemas: finalSchemas,
        validation: validationResult,
        repair: repairResult,
        execution: executionSimulation,
        pipelineMetrics: {
          executedAt: new Date().toISOString(),
          totalStages: 6,
          validated: validationResult.isValid,
          repaired: repairResult.repaired,
          executable: executionSimulation.simulationSuccess
        }
      }
    });

  } catch (error) {
    console.error("❌ Pipeline Error:", error.message);
    return res.status(500).json({
      success: false,
      error: error.message,
      stage: "pipeline_execution"
    });
  }
});

/**
 * Health Check Endpoint
 */
app.get("/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

/**
 * Error Handler
 */
app.use((err, req, res, next) => {
  console.error("Error:", err);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    message: err.message
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`\n${"=".repeat(60)}`);
  console.log(`🚀 AI App Generator Backend`);
  console.log(`Port: ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  console.log(`${"=".repeat(60)}\n`);
});

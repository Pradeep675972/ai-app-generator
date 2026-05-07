/**
 * Stage 5: Repair Engine
 * Automatically fixes validation errors and inconsistencies
 */

const repairSchemas = async (schemas, validationResult) => {
  try {
    if (validationResult.isValid) {
      return {
        success: true,
        repaired: false,
        message: "No repairs needed",
        schemas: schemas
      };
    }

    let repairedSchemas = JSON.parse(JSON.stringify(schemas)); // Deep copy

    // Fix errors
    validationResult.errors.forEach(error => {
      repairedSchemas = fixError(repairedSchemas, error);
    });

    // Apply warnings
    validationResult.warnings.forEach(warning => {
      repairedSchemas = applyWarningFix(repairedSchemas, warning);
    });

    console.log("✓ Schema Repair Completed", {
      errorsFixed: validationResult.errors.length,
      warningsApplied: validationResult.warnings.length
    });

    return {
      success: true,
      repaired: true,
      fixedErrors: validationResult.errors.length,
      fixedWarnings: validationResult.warnings.length,
      schemas: repairedSchemas,
      repairedAt: new Date().toISOString()
    };

  } catch (error) {
    return {
      success: false,
      error: `Repair failed: ${error.message}`,
      schemas: schemas
    };
  }
};

function fixError(schemas, error) {
  if (error.includes("Missing uiSchema")) {
    schemas.uiSchema = { pages: [], theme: {} };
  }

  if (error.includes("Missing apiSchema")) {
    schemas.apiSchema = { endpoints: [], baseUrl: "/api" };
  }

  if (error.includes("Missing dbSchema")) {
    schemas.dbSchema = { tables: [] };
  }

  if (error.includes("Missing authSchema")) {
    schemas.authSchema = { enabled: false };
  }

  if (error.includes("pages must be an array")) {
    if (!Array.isArray(schemas.uiSchema.pages)) {
      schemas.uiSchema.pages = [];
    }
  }

  if (error.includes("endpoints must be an array")) {
    if (!Array.isArray(schemas.apiSchema.endpoints)) {
      schemas.apiSchema.endpoints = [];
    }
  }

  if (error.includes("tables must be an array")) {
    if (!Array.isArray(schemas.dbSchema.tables)) {
      schemas.dbSchema.tables = [];
    }
  }

  if (error.includes("Missing name")) {
    if (schemas.uiSchema && !Array.isArray(schemas.uiSchema.pages)) {
      schemas.uiSchema.pages = Object.values(schemas.uiSchema.pages);
    }
  }

  if (error.includes("No primary key")) {
    schemas.dbSchema.tables.forEach(table => {
      if (!table.fields.some(f => f.primaryKey)) {
        table.fields.unshift({
          name: "id",
          type: "uuid",
          primaryKey: true
        });
      }
    });
  }

  if (error.includes("No users table")) {
    schemas.dbSchema.tables.push({
      name: "users",
      fields: [
        { name: "id", type: "uuid", primaryKey: true },
        { name: "email", type: "string", unique: true },
        { name: "password", type: "string" },
        { name: "createdAt", type: "timestamp" }
      ]
    });
  }

  if (error.includes("Duplicate")) {
    // Remove duplicates
    if (schemas.dbSchema && schemas.dbSchema.tables) {
      const seen = new Set();
      schemas.dbSchema.tables = schemas.dbSchema.tables.filter(table => {
        if (seen.has(table.name)) return false;
        seen.add(table.name);
        return true;
      });
    }
  }

  return schemas;
}

function applyWarningFix(schemas, warning) {
  if (warning.includes("Consider adding Home or Login page")) {
    if (!schemas.uiSchema.pages.find(p => p.name === "Home")) {
      schemas.uiSchema.pages.unshift({
        name: "Home",
        id: "home",
        components: ["Hero", "Features"],
        layout: "default",
        requiresAuth: false,
        roles: ["user", "admin"]
      });
    }
  }

  if (warning.includes("No theme defined")) {
    schemas.uiSchema.theme = {
      primary: "#007bff",
      secondary: "#6c757d",
      success: "#28a745"
    };
  }

  if (warning.includes("No baseUrl defined")) {
    schemas.apiSchema.baseUrl = "/api";
  }

  if (warning.includes("No components defined")) {
    schemas.uiSchema.pages.forEach(page => {
      if (!page.components || page.components.length === 0) {
        page.components = ["Container", "Card"];
      }
    });
  }

  if (warning.includes("No responses defined")) {
    schemas.apiSchema.endpoints.forEach(endpoint => {
      if (!endpoint.responses) {
        endpoint.responses = {
          200: { description: "Success" },
          400: { description: "Bad Request" },
          500: { description: "Server Error" }
        };
      }
    });
  }

  return schemas;
}

module.exports = repairSchemas;
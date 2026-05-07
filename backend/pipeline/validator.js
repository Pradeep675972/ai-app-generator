/**
 * Stage 4: Validation
 * Validates schemas for consistency and completeness
 */

const validateSchemas = (schemas) => {
  try {
    const errors = [];
    const warnings = [];

    // Validate structure
    if (!schemas.uiSchema) {
      errors.push("Missing uiSchema");
    } else {
      validateUISchema(schemas.uiSchema, errors, warnings);
    }

    if (!schemas.apiSchema) {
      errors.push("Missing apiSchema");
    } else {
      validateAPISchema(schemas.apiSchema, errors, warnings);
    }

    if (!schemas.dbSchema) {
      errors.push("Missing dbSchema");
    } else {
      validateDBSchema(schemas.dbSchema, errors, warnings);
    }

    if (!schemas.authSchema) {
      errors.push("Missing authSchema");
    }

    // Cross-layer validation
    if (schemas.uiSchema && schemas.apiSchema) {
      validateConsistency(schemas, errors, warnings);
    }

    console.log("✓ Validation Completed", {
      errors: errors.length,
      warnings: warnings.length
    });

    return {
      success: errors.length === 0,
      errors: errors,
      warnings: warnings,
      isValid: errors.length === 0,
      validatedAt: new Date().toISOString()
    };

  } catch (error) {
    return {
      success: false,
      errors: [`Validation error: ${error.message}`],
      warnings: [],
      isValid: false
    };
  }
};

function validateUISchema(uiSchema, errors, warnings) {
  if (!uiSchema.pages || !Array.isArray(uiSchema.pages)) {
    errors.push("UI Schema: pages must be an array");
    return;
  }

  if (uiSchema.pages.length === 0) {
    warnings.push("UI Schema: No pages defined");
  }

  // Check for required pages
  const pageNames = uiSchema.pages.map(p => p.name || p);
  if (!pageNames.includes("Home") && !pageNames.includes("Login")) {
    warnings.push("UI Schema: Consider adding Home or Login page");
  }

  // Validate each page
  uiSchema.pages.forEach((page, idx) => {
    if (!page.name && !page.id) {
      errors.push(`UI Schema Page ${idx}: Missing name or id`);
    }
    if (!page.components || !Array.isArray(page.components)) {
      warnings.push(`UI Schema Page ${page.name}: No components defined`);
    }
  });

  if (!uiSchema.theme) {
    warnings.push("UI Schema: No theme defined");
  }
}

function validateAPISchema(apiSchema, errors, warnings) {
  if (!apiSchema.endpoints || !Array.isArray(apiSchema.endpoints)) {
    errors.push("API Schema: endpoints must be an array");
    return;
  }

  if (apiSchema.endpoints.length === 0) {
    errors.push("API Schema: No endpoints defined");
  }

  const paths = new Set();
  apiSchema.endpoints.forEach((endpoint, idx) => {
    if (!endpoint.method) {
      errors.push(`API Schema Endpoint ${idx}: Missing method`);
    }
    if (!endpoint.path) {
      errors.push(`API Schema Endpoint ${idx}: Missing path`);
    }
    if (paths.has(`${endpoint.method} ${endpoint.path}`)) {
      errors.push(`API Schema: Duplicate endpoint ${endpoint.method} ${endpoint.path}`);
    }
    paths.add(`${endpoint.method} ${endpoint.path}`);

    if (!endpoint.responses) {
      warnings.push(`API Schema ${endpoint.method} ${endpoint.path}: No responses defined`);
    }
  });

  if (!apiSchema.baseUrl) {
    warnings.push("API Schema: No baseUrl defined");
  }
}

function validateDBSchema(dbSchema, errors, warnings) {
  if (!dbSchema.tables || !Array.isArray(dbSchema.tables)) {
    errors.push("DB Schema: tables must be an array");
    return;
  }

  if (dbSchema.tables.length === 0) {
    errors.push("DB Schema: No tables defined");
  }

  const tableNames = new Set();
  dbSchema.tables.forEach((table, idx) => {
    if (!table.name) {
      errors.push(`DB Schema Table ${idx}: Missing name`);
    } else {
      if (tableNames.has(table.name)) {
        errors.push(`DB Schema: Duplicate table ${table.name}`);
      }
      tableNames.add(table.name);
    }

    if (!table.fields || !Array.isArray(table.fields)) {
      errors.push(`DB Schema ${table.name}: Missing fields`);
    } else {
      const hasPrimaryKey = table.fields.some(f => f.primaryKey);
      if (!hasPrimaryKey) {
        warnings.push(`DB Schema ${table.name}: No primary key defined`);
      }

      const fieldNames = new Set();
      table.fields.forEach(field => {
        if (!field.name) {
          errors.push(`DB Schema ${table.name}: Field missing name`);
        } else if (fieldNames.has(field.name)) {
          errors.push(`DB Schema ${table.name}: Duplicate field ${field.name}`);
        }
        fieldNames.add(field.name);
      });
    }
  });

  // Check for users table
  if (!tableNames.has("users")) {
    warnings.push("DB Schema: No users table found");
  }
}

function validateConsistency(schemas, errors, warnings) {
  // Check if API endpoints reference valid entities
  const tableNames = schemas.dbSchema.tables.map(t => t.name);
  const apiPaths = schemas.apiSchema.endpoints.map(e => e.path);

  // Verify pages have corresponding components
  schemas.uiSchema.pages.forEach(page => {
    if (!page.components || page.components.length === 0) {
      warnings.push(`Consistency: Page "${page.name}" has no components`);
    }
  });

  // Check auth consistency
  if (schemas.authSchema && schemas.authSchema.enabled) {
    if (!tableNames.includes("users")) {
      errors.push("Consistency: Auth enabled but no users table");
    }
  }
}

module.exports = validateSchemas;
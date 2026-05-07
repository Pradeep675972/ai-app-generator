/**
 * Execution Simulator
 * Validates that generated schemas can be executed
 */

class ExecutionSimulator {
  constructor(schemas) {
    this.schemas = schemas;
    this.executionLog = [];
    this.errors = [];
  }

  /**
   * Simulate full app execution
   */
  async simulate() {
    console.log("\n📡 Starting Execution Simulation...\n");

    try {
      // Validate schema structure
      this.validateSchemaStructure();

      // Simulate API endpoints
      this.simulateAPIs();

      // Simulate database operations
      this.simulateDatabase();

      // Simulate UI rendering
      this.simulateUI();

      // Validate auth flows
      this.simulateAuthFlows();

      // Generate execution report
      return this.generateReport();
    } catch (error) {
      this.errors.push(`Simulation failed: ${error.message}`);
      return this.generateReport(false);
    }
  }

  validateSchemaStructure() {
    console.log("✓ Validating schema structure...");

    const required = ["uiSchema", "apiSchema", "dbSchema", "authSchema"];
    for (let field of required) {
      if (!this.schemas[field]) {
        throw new Error(`Missing ${field}`);
      }
    }

    this.executionLog.push("✓ Schema structure validated");
  }

  simulateAPIs() {
    console.log("✓ Simulating API endpoints...");

    const { apiSchema } = this.schemas;
    if (!apiSchema.endpoints || apiSchema.endpoints.length === 0) {
      this.errors.push("No API endpoints defined");
      return;
    }

    apiSchema.endpoints.forEach((endpoint, idx) => {
      // Validate endpoint structure
      if (!endpoint.method || !endpoint.path) {
        this.errors.push(`API ${idx}: Invalid endpoint structure`);
      }

      // Check response schema
      if (!endpoint.responses) {
        this.errors.push(`API ${endpoint.method} ${endpoint.path}: No responses defined`);
      }

      // Validate path parameters
      const pathParams = endpoint.path.match(/:(\w+)/g) || [];
      if (pathParams.length > 0) {
        this.executionLog.push(`✓ API ${endpoint.method} ${endpoint.path} - ${pathParams.length} path params`);
      }
    });

    this.executionLog.push(`✓ ${apiSchema.endpoints.length} endpoints validated`);
  }

  simulateDatabase() {
    console.log("✓ Simulating database operations...");

    const { dbSchema } = this.schemas;
    if (!dbSchema.tables || dbSchema.tables.length === 0) {
      this.errors.push("No database tables defined");
      return;
    }

    const relationships = new Map();

    dbSchema.tables.forEach((table, idx) => {
      // Check primary key
      const hasPK = table.fields.some(f => f.primaryKey);
      if (!hasPK) {
        this.errors.push(`Table ${table.name}: Missing primary key`);
      }

      // Check field types
      table.fields.forEach(field => {
        if (!field.type) {
          this.errors.push(`Table ${table.name}, Field ${field.name}: Missing type`);
        }

        // Track foreign keys
        if (field.foreignKey) {
          relationships.set(`${table.name}.${field.name}`, field.foreignKey);
        }
      });

      this.executionLog.push(`✓ Table ${table.name} - ${table.fields.length} fields`);
    });

    // Validate foreign key references
    relationships.forEach((ref, fk) => {
      const [table, field] = ref.split(".");
      const refExists = dbSchema.tables.some(t => t.name === table);
      if (!refExists) {
        this.errors.push(`Foreign key ${fk} references non-existent table ${table}`);
      }
    });

    this.executionLog.push(`✓ ${dbSchema.tables.length} tables with ${relationships.size} relationships`);
  }

  simulateUI() {
    console.log("✓ Simulating UI rendering...");

    const { uiSchema, apiSchema } = this.schemas;
    
    if (!uiSchema.pages || uiSchema.pages.length === 0) {
      this.errors.push("No UI pages defined");
      return;
    }

    const apiPaths = apiSchema.endpoints.map(e => e.path);

    uiSchema.pages.forEach((page, idx) => {
      // Validate page structure
      if (!page.name || !page.id) {
        this.errors.push(`Page ${idx}: Missing name or id`);
      }

      // Check components
      if (!page.components || page.components.length === 0) {
        this.errors.push(`Page ${page.name}: No components`);
      }

      // Check auth requirements
      if (page.requiresAuth && !this.schemas.authSchema?.enabled) {
        this.errors.push(`Page ${page.name}: Requires auth but auth not enabled`);
      }

      this.executionLog.push(`✓ Page ${page.name} - ${page.components?.length || 0} components`);
    });

    this.executionLog.push(`✓ ${uiSchema.pages.length} pages validated`);
  }

  simulateAuthFlows() {
    console.log("✓ Simulating auth flows...");

    const { authSchema, apiSchema, dbSchema } = this.schemas;

    if (!authSchema?.enabled) {
      this.executionLog.push("⚠ Authentication not enabled");
      return;
    }

    // Check auth endpoints
    const hasLoginEndpoint = apiSchema.endpoints.some(e => e.path.includes("/auth/login"));
    if (!hasLoginEndpoint) {
      this.errors.push("Auth enabled but no login endpoint");
    }

    // Check users table
    const hasUsersTable = dbSchema.tables.some(t => t.name === "users");
    if (!hasUsersTable) {
      this.errors.push("Auth enabled but no users table");
    }

    // Validate roles
    if (authSchema.roles && authSchema.roles.length > 0) {
      this.executionLog.push(`✓ Auth roles: ${authSchema.roles.map(r => r.name || r).join(", ")}`);
    }

    this.executionLog.push("✓ Auth flows validated");
  }

  generateReport(success = true) {
    const report = {
      simulationSuccess: this.errors.length === 0 && success,
      executionLog: this.executionLog,
      errors: this.errors,
      warnings: this.getWarnings(),
      executableStatus: {
        isExecutable: this.errors.length === 0,
        readiness: this.calculateReadiness(),
        suggestions: this.generateSuggestions()
      },
      timestamp: new Date().toISOString()
    };

    return report;
  }

  getWarnings() {
    const warnings = [];

    if (!this.schemas.uiSchema?.theme) {
      warnings.push("No theme defined for UI");
    }

    if (!this.schemas.apiSchema?.baseUrl) {
      warnings.push("No API base URL defined");
    }

    if (!this.schemas.dbSchema?.version) {
      warnings.push("No database version specified");
    }

    return warnings;
  }

  calculateReadiness() {
    const total = 100;
    let score = total;

    score -= this.errors.length * 10;
    score -= this.getWarnings().length * 5;

    // Bonus for comprehensive schemas
    if (this.schemas.uiSchema?.pages?.length >= 3) score += 5;
    if (this.schemas.apiSchema?.endpoints?.length >= 5) score += 5;
    if (this.schemas.dbSchema?.tables?.length >= 3) score += 5;
    if (this.schemas.authSchema?.enabled) score += 5;

    return Math.max(0, Math.min(100, score));
  }

  generateSuggestions() {
    const suggestions = [];

    if (this.schemas.apiSchema?.endpoints?.length < 5) {
      suggestions.push("Consider adding more API endpoints for complete functionality");
    }

    if (!this.schemas.authSchema?.enabled && this.schemas.uiSchema?.pages?.length > 2) {
      suggestions.push("Consider enabling authentication for multi-user app");
    }

    if (!this.schemas.apiSchema?.rateLimit) {
      suggestions.push("Consider adding rate limiting to API endpoints");
    }

    if (this.errors.length === 0) {
      suggestions.push("✨ Schema is ready for code generation!");
    }

    return suggestions;
  }
}

module.exports = ExecutionSimulator;

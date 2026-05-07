/**
 * Stage 3: Schema Generation
 * Generates UI, API, Database, and Auth schemas
 */

const schemaGenerator = async (designData) => {
  try {
    const schemas = {
      uiSchema: generateUISchema(designData),
      apiSchema: generateAPISchema(designData),
      dbSchema: generateDBSchema(designData),
      authSchema: generateAuthSchema(designData),
      validationSchema: generateValidationSchema(designData),
      metadata: {
        generatedAt: new Date().toISOString(),
        appType: designData.appType,
        complexity: designData.metadata.complexity
      }
    };

    console.log("✓ Schema Generation Completed", {
      pages: schemas.uiSchema.pages.length,
      endpoints: schemas.apiSchema.endpoints.length,
      tables: schemas.dbSchema.tables.length
    });

    return schemas;

  } catch (error) {
    throw new Error(`Schema generation failed: ${error.message}`);
  }
};

function generateUISchema(designData) {
  const pages = designData.pages.map(page => ({
    name: page,
    id: page.toLowerCase().replace(/ /g, "-"),
    components: getComponentsForPage(page, designData),
    layout: "default",
    requiresAuth: page !== "Home" && page !== "Login" && page !== "Register",
    roles: page === "Admin" ? ["admin"] : ["user", "admin"]
  }));

  return {
    pages: pages,
    theme: {
      primary: "#007bff",
      secondary: "#6c757d",
      success: "#28a745"
    },
    navigation: {
      type: "sidebar",
      pages: pages.filter(p => !["Login", "Register"].includes(p.name))
    }
  };
}

function getComponentsForPage(page, designData) {
  const commonComponents = ["Header", "Footer", "Navigation"];
  
  const pageComponents = {
    "Home": ["Hero", "CTA", "Features"],
    "Login": ["Form", "SocialLogin"],
    "Register": ["Form", "TermsCheckbox"],
    "Profile": ["ProfileCard", "EditForm"],
    "Contacts": ["Table", "SearchBar", "CreateButton", "Modal"],
    "Products": ["Grid", "FilterSidebar", "SearchBar", "SortDropdown"],
    "Cart": ["ItemList", "PriceSummary", "CheckoutButton"],
    "Checkout": ["AddressForm", "PaymentForm", "ReviewOrder"],
    "Admin": ["DashboardChart", "UserList", "SettingsPanel"],
    "Analytics": ["Chart", "KPICard", "DatePicker"],
    "Feed": ["PostCard", "CreatePostCard", "CommentSection"],
    "Messages": ["ChatList", "ChatWindow", "InputField"]
  };

  return [...commonComponents, ...(pageComponents[page] || ["Card", "Container"])];
}

function generateAPISchema(designData) {
  return {
    version: "1.0.0",
    baseUrl: "/api",
    endpoints: designData.apis.map(api => ({
      method: api.method,
      path: api.path,
      description: api.description,
      authentication: api.path !== "/api/auth/login" && api.path !== "/api/auth/register" && api.path !== "/api/health",
      requestBody: api.method !== "GET" && api.method !== "DELETE" ? {} : null,
      responses: {
        200: { description: "Success" },
        400: { description: "Bad Request" },
        401: { description: "Unauthorized" },
        500: { description: "Server Error" }
      },
      rateLimit: {
        requests: 100,
        window: "1h"
      }
    })),
    errorHandling: {
      returnFormat: "json",
      errorFields: ["error", "message", "code", "details"]
    }
  };
}

function generateDBSchema(designData) {
  const tables = [];

  // User table
  tables.push({
    name: "users",
    fields: [
      { name: "id", type: "uuid", primaryKey: true },
      { name: "email", type: "string", unique: true, required: true },
      { name: "password", type: "string", required: true },
      { name: "firstName", type: "string" },
      { name: "lastName", type: "string" },
      { name: "role", type: "string", enum: ["user", "admin", "manager"], default: "user" },
      { name: "createdAt", type: "timestamp", default: "now" },
      { name: "updatedAt", type: "timestamp", default: "now" }
    ],
    indexes: ["email", "role"]
  });

  // Entity-specific tables
  designData.entities.forEach(entity => {
    if (entity !== "User") {
      tables.push({
        name: entity.toLowerCase() + "s",
        fields: [
          { name: "id", type: "uuid", primaryKey: true },
          { name: "name", type: "string", required: true },
          { name: "description", type: "text" },
          { name: "userId", type: "uuid", foreignKey: "users.id" },
          { name: "createdAt", type: "timestamp", default: "now" },
          { name: "updatedAt", type: "timestamp", default: "now" }
        ],
        indexes: ["userId", "createdAt"]
      });
    }
  });

  // Audit table
  tables.push({
    name: "audit_logs",
    fields: [
      { name: "id", type: "uuid", primaryKey: true },
      { name: "userId", type: "uuid", foreignKey: "users.id" },
      { name: "action", type: "string" },
      { name: "entity", type: "string" },
      { name: "changes", type: "json" },
      { name: "createdAt", type: "timestamp", default: "now" }
    ],
    indexes: ["userId", "createdAt"]
  });

  return { tables, version: "1.0", driver: "postgresql" };
}

function generateAuthSchema(designData) {
  if (!designData.auth.enabled) {
    return { enabled: false };
  }

  return {
    enabled: true,
    type: designData.auth.method,
    roles: designData.auth.roles.map(role => ({
      name: role,
      permissions: getPermissionsForRole(role)
    })),
    sessionConfig: {
      expiresIn: designData.auth.sessionTimeout,
      algorithm: "HS256"
    },
    mfa: {
      enabled: false,
      methods: ["email", "totp"]
    }
  };
}

function getPermissionsForRole(role) {
  const permissions = {
    user: ["read:own_profile", "update:own_profile", "read:public_data"],
    manager: ["read:team_data", "update:team_data", "read:reports"],
    admin: ["*"]
  };

  return permissions[role] || ["read:public_data"];
}

function generateValidationSchema(designData) {
  return {
    email: {
      pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
      required: true,
      message: "Valid email required"
    },
    password: {
      minLength: 8,
      pattern: "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$",
      required: true,
      message: "Password must contain uppercase, lowercase, number, and special character"
    },
    url: {
      pattern: "^https?://",
      required: false
    }
  };
}

module.exports = schemaGenerator;
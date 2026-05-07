/**
 * Stage 2: System Design
 * Converts intent into system architecture
 */

const systemDesigner = async (intentData) => {
  try {
    const design = {
      appName: generateAppName(intentData),
      appType: intentData.appType,
      pages: designPages(intentData),
      apis: designAPIs(intentData),
      entities: designEntities(intentData),
      auth: designAuthSystem(intentData),
      workflows: designWorkflows(intentData),
      metadata: {
        complexity: intentData.complexity,
        designedAt: new Date().toISOString()
      }
    };

    console.log("✓ System Design Completed", { 
      pages: design.pages.length, 
      apis: design.apis.length,
      entities: design.entities.length
    });
    
    return design;

  } catch (error) {
    throw new Error(`System design failed: ${error.message}`);
  }
};

function generateAppName(intentData) {
  const types = {
    crm: "CRM Platform",
    ecommerce: "E-Commerce Store",
    social: "Social Network",
    productivity: "Productivity Suite",
    analytics: "Analytics Dashboard",
    saas: "SaaS Application"
  };
  
  return types[intentData.appType] || "Application";
}

function designPages(intentData) {
  const basePages = ["Home"];
  
  if (intentData.requirements.hasAuth) {
    basePages.push("Login", "Register", "Profile");
  }
  
  if (intentData.appType === "crm") {
    basePages.push("Contacts", "Deals", "Activities");
  } else if (intentData.appType === "ecommerce") {
    basePages.push("Products", "Cart", "Checkout", "Orders");
  } else if (intentData.appType === "social") {
    basePages.push("Feed", "Explore", "Messages", "Profile");
  } else if (intentData.appType === "productivity") {
    basePages.push("Tasks", "Projects", "Calendar");
  }
  
  if (intentData.requirements.hasRoles) {
    basePages.push("Admin");
  }
  
  if (intentData.requirements.needsAnalytics) {
    basePages.push("Analytics", "Reports");
  }
  
  return [...new Set(basePages)]; // Remove duplicates
}

function designAPIs(intentData) {
  const apis = [
    { method: "GET", path: "/api/health", description: "Health check" }
  ];
  
  if (intentData.requirements.hasAuth) {
    apis.push(
      { method: "POST", path: "/api/auth/login", description: "User login" },
      { method: "POST", path: "/api/auth/register", description: "User registration" },
      { method: "POST", path: "/api/auth/logout", description: "User logout" },
      { method: "GET", path: "/api/auth/me", description: "Get current user" }
    );
  }
  
  if (intentData.appType === "crm") {
    apis.push(
      { method: "GET", path: "/api/contacts", description: "List contacts" },
      { method: "POST", path: "/api/contacts", description: "Create contact" },
      { method: "PUT", path: "/api/contacts/:id", description: "Update contact" },
      { method: "DELETE", path: "/api/contacts/:id", description: "Delete contact" }
    );
  } else if (intentData.appType === "ecommerce") {
    apis.push(
      { method: "GET", path: "/api/products", description: "List products" },
      { method: "GET", path: "/api/products/:id", description: "Get product" },
      { method: "POST", path: "/api/orders", description: "Create order" },
      { method: "GET", path: "/api/orders", description: "List orders" }
    );
  }
  
  if (intentData.requirements.hasPayments) {
    apis.push(
      { method: "POST", path: "/api/payments/create", description: "Create payment" },
      { method: "GET", path: "/api/payments/:id", description: "Get payment status" }
    );
  }
  
  return apis;
}

function designEntities(intentData) {
  const entities = ["User"];
  
  intentData.entities.forEach(entity => {
    if (!entities.includes(entity)) {
      entities.push(entity);
    }
  });
  
  if (intentData.appType === "ecommerce") {
    entities.push("Product", "Order", "Payment");
  } else if (intentData.appType === "crm") {
    entities.push("Contact", "Deal", "Activity");
  }
  
  return entities;
}

function designAuthSystem(intentData) {
  if (!intentData.requirements.hasAuth) {
    return { enabled: false };
  }
  
  const roles = intentData.requirements.hasRoles 
    ? ["admin", "manager", "user"] 
    : ["user"];
  
  return {
    enabled: true,
    method: "JWT",
    roles: roles,
    defaultRole: "user",
    sessionTimeout: 86400 // 24 hours
  };
}

function designWorkflows(intentData) {
  const workflows = [];
  
  if (intentData.requirements.hasAuth) {
    workflows.push({
      name: "User Registration",
      steps: ["Email validation", "Password set", "Profile creation", "Email confirmation"]
    });
  }
  
  if (intentData.appType === "ecommerce") {
    workflows.push({
      name: "Purchase Flow",
      steps: ["Browse", "Add to cart", "Checkout", "Payment", "Order confirmation"]
    });
  }
  
  return workflows;
}

module.exports = systemDesigner;
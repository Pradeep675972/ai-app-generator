/**
 * Stage 1: Intent Extraction
 * Analyzes user prompt and extracts structured intent
 */

const extractIntent = async (prompt) => {
  try {
    // TODO: Replace with OpenAI/Claude API call
    // For now: Pattern-based extraction
    
    const intent = {
      appType: detectAppType(prompt),
      features: extractFeatures(prompt),
      entities: extractEntities(prompt),
      requirements: extractRequirements(prompt),
      complexity: calculateComplexity(prompt),
      description: prompt,
      metadata: {
        extractedAt: new Date().toISOString(),
        method: "pattern-based"
      }
    };

    console.log("✓ Intent Extraction Completed", intent);
    return intent;

  } catch (error) {
    throw new Error(`Intent extraction failed: ${error.message}`);
  }
};

function detectAppType(prompt) {
  const types = {
    crm: ["crm", "customer", "relation", "sales", "leads", "contacts"],
    ecommerce: ["ecommerce", "shop", "store", "product", "cart", "checkout", "payment", "shopping"],
    social: ["social", "feed", "post", "like", "comment", "media", "sharing"],
    productivity: ["todo", "task", "note", "schedule", "calendar", "project"],
    analytics: ["analytics", "dashboard", "metrics", "report", "insight", "data"],
    saas: ["saas", "subscription", "billing", "user", "account", "plan"]
  };

  for (let [type, keywords] of Object.entries(types)) {
    if (keywords.some(kw => prompt.toLowerCase().includes(kw))) {
      return type;
    }
  }
  return "application";
}

function extractFeatures(prompt) {
  const features = [];
  const featureKeywords = {
    authentication: ["login", "signup", "auth", "password", "register", "oauth"],
    authorization: ["admin", "role", "permission", "access control"],
    dashboard: ["dashboard", "analytics", "overview", "stats", "insight"],
    payments: ["payment", "stripe", "razorpay", "billing", "premium", "subscription"],
    notifications: ["notification", "alert", "email", "sms", "push"],
    search: ["search", "filter", "find", "query"],
    export: ["export", "download", "csv", "pdf", "report"],
    api: ["api", "integration", "webhook", "rest"],
    realtime: ["realtime", "live", "socket", "websocket"]
  };

  for (let [feature, keywords] of Object.entries(featureKeywords)) {
    if (keywords.some(kw => prompt.toLowerCase().includes(kw))) {
      features.push(feature);
    }
  }

  return features.length > 0 ? features : ["basic"];
}

function extractEntities(prompt) {
  const entities = [];
  
  // Common business entities
  const commonEntities = ["user", "product", "order", "contact", "customer", "post", "comment", "task", "project"];
  commonEntities.forEach(entity => {
    if (prompt.toLowerCase().includes(entity)) {
      entities.push(entity);
    }
  });

  return entities.length > 0 ? entities : ["item"];
}

function extractRequirements(prompt) {
  const requirements = {
    hasAuth: /login|signin|register|auth/i.test(prompt),
    hasPayments: /payment|stripe|razorpay|billing|premium/i.test(prompt),
    hasRoles: /admin|user|role|permission/i.test(prompt),
    hasNotifications: /notification|alert|email|sms/i.test(prompt),
    needsSearch: /search|filter|find/i.test(prompt),
    needsAnalytics: /analytics|dashboard|metrics|report/i.test(prompt),
    multiTenant: /multi|tenant|organization|workspace/i.test(prompt)
  };

  return requirements;
}

function calculateComplexity(prompt) {
  const wordCount = prompt.split(" ").length;
  const featureCount = extractFeatures(prompt).length;
  
  if (wordCount < 15 || featureCount <= 2) return "low";
  if (wordCount < 40 || featureCount <= 5) return "medium";
  return "high";
}

module.exports = extractIntent;
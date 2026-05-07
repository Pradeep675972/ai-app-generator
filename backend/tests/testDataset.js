/**
 * Test Dataset for AI App Generator
 * 10 Real Product Prompts + 10 Edge Cases
 */

const testDataset = {
  realProducts: [
    {
      id: "test_1",
      category: "CRM",
      prompt: "Build a CRM with login, contacts management, dashboard, and role-based access for admins and users",
      expectedAppType: "crm",
      expectedFeatures: ["authentication", "dashboard", "roles"],
      expectedPages: 5,
      expectedAPIs: 8
    },
    {
      id: "test_2",
      category: "E-Commerce",
      prompt: "Online shopping app with product catalog, cart, checkout, payment processing using Stripe, and order tracking",
      expectedAppType: "ecommerce",
      expectedFeatures: ["payments", "dashboard"],
      expectedPages: 6,
      expectedAPIs: 10
    },
    {
      id: "test_3",
      category: "Social",
      prompt: "Social media platform with user authentication, feed, posts, comments, likes, and user profiles",
      expectedAppType: "social",
      expectedFeatures: ["authentication"],
      expectedPages: 5,
      expectedAPIs: 12
    },
    {
      id: "test_4",
      category: "Productivity",
      prompt: "Task management app with project boards, kanban views, task assignments, and team collaboration features",
      expectedAppType: "productivity",
      expectedFeatures: ["authentication"],
      expectedPages: 4,
      expectedAPIs: 9
    },
    {
      id: "test_5",
      category: "Analytics",
      prompt: "Analytics dashboard for tracking user metrics, revenue, engagement with real-time charts and export to CSV",
      expectedAppType: "analytics",
      expectedFeatures: ["export", "analytics"],
      expectedPages: 3,
      expectedAPIs: 7
    },
    {
      id: "test_6",
      category: "SaaS",
      prompt: "SaaS subscription platform with plans, billing, recurring payments, API keys for developers, and usage tracking",
      expectedAppType: "saas",
      expectedFeatures: ["payments", "authentication", "api"],
      expectedPages: 6,
      expectedAPIs: 11
    },
    {
      id: "test_7",
      category: "Healthcare",
      prompt: "Patient management system with appointment booking, medical records, doctor profiles, and notification alerts",
      expectedAppType: "application",
      expectedFeatures: ["notifications", "authentication"],
      expectedPages: 6,
      expectedAPIs: 10
    },
    {
      id: "test_8",
      category: "Education",
      prompt: "Online learning platform with courses, video lessons, quizzes, progress tracking, and student dashboards",
      expectedAppType: "application",
      expectedFeatures: ["dashboard", "authentication"],
      expectedPages: 7,
      expectedAPIs: 11
    },
    {
      id: "test_9",
      category: "Marketplace",
      prompt: "Multi-vendor marketplace with seller dashboard, product listings, buyer reviews, ratings, and escrow payments",
      expectedAppType: "ecommerce",
      expectedFeatures: ["payments", "ratings"],
      expectedPages: 8,
      expectedAPIs: 13
    },
    {
      id: "test_10",
      category: "Booking",
      prompt: "Appointment booking system for salons with calendars, payments, SMS reminders, and staff management",
      expectedAppType: "application",
      expectedFeatures: ["payments", "notifications"],
      expectedPages: 5,
      expectedAPIs: 9
    }
  ],

  edgeCases: [
    {
      id: "edge_1",
      category: "vague",
      prompt: "Build an app",
      expectedError: true,
      description: "Extremely vague - no details"
    },
    {
      id: "edge_2",
      category: "conflicting",
      prompt: "Build a simple admin-only app for 1000 users with real-time collaboration for millions",
      expectedError: false,
      shouldRepair: true,
      description: "Conflicting requirements (simple vs million users)"
    },
    {
      id: "edge_3",
      category: "incomplete",
      prompt: "Authentication system",
      expectedError: false,
      shouldRepair: true,
      description: "Underspecified - no frontend/API details"
    },
    {
      id: "edge_4",
      category: "contradictory",
      prompt: "Admin-only app that allows all users. No database needed but with persistence",
      expectedError: false,
      shouldRepair: true,
      description: "Contradictory requirements"
    },
    {
      id: "edge_5",
      category: "technical_jargon",
      prompt: "GraphQL API with REST endpoints, WebSocket subscriptions, gRPC microservices, and serverless functions",
      expectedError: false,
      description: "Too much technical jargon"
    },
    {
      id: "edge_6",
      category: "empty",
      prompt: "",
      expectedError: true,
      description: "Empty prompt"
    },
    {
      id: "edge_7",
      category: "too_long",
      prompt: "Build an app that has all possible features ever conceived: " + "x".repeat(1000),
      expectedError: false,
      shouldRepair: true,
      description: "Unreasonably long with too many features"
    },
    {
      id: "edge_8",
      category: "impossible_requirements",
      prompt: "App that works offline and in real-time with no latency and no storage",
      expectedError: false,
      shouldRepair: true,
      description: "Impossible technical requirements"
    },
    {
      id: "edge_9",
      category: "vague_security",
      prompt: "Build an app that is very secure and very fast but I don't know what it should do",
      expectedError: true,
      description: "Security/performance focus but no functional requirements"
    },
    {
      id: "edge_10",
      category: "ambiguous_scope",
      prompt: "Make something cool",
      expectedError: true,
      description: "Completely ambiguous"
    }
  ],

  evaluation: {
    metrics: {
      successRate: 0,
      averageLatency: 0,
      averageRetries: 0,
      failureTypes: {}
    }
  }
};

module.exports = testDataset;

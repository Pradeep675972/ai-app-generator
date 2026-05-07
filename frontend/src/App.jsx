import { useState } from "react";
import "./App.css";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("intent");
  const [executionStatus, setExecutionStatus] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt!");
      return;
    }

    setLoading(true);
    setExecutionStatus(null);

    try {
      const response = await fetch(
        "http://localhost:3001/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            prompt: prompt
          })
        }
      );

      const data = await response.json();

      setResult(data.data);
      setExecutionStatus({
        success: data.data.execution?.simulationSuccess,
        readiness: data.data.execution?.executableStatus?.readiness,
        errors: data.data.execution?.errors?.length || 0
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate. Check console.");
    } finally {
      setLoading(false);
    }
  };

  const renderTabContent = () => {
    if (!result) return null;

    switch (activeTab) {
      case "intent":
        return <PrettyJSON data={result.intent} />;
      case "design":
        return <PrettyJSON data={result.design} />;
      case "schemas":
        return (
          <div className="tab-content">
            <h3>UI Schema</h3>
            <PrettyJSON data={result.schemas.uiSchema} />
            <h3>API Schema</h3>
            <PrettyJSON data={result.schemas.apiSchema} />
            <h3>DB Schema</h3>
            <PrettyJSON data={result.schemas.dbSchema} />
            <h3>Auth Schema</h3>
            <PrettyJSON data={result.schemas.authSchema} />
          </div>
        );
      case "validation":
        return (
          <div className="tab-content">
            <h3>Validation Result</h3>
            <PrettyJSON data={result.validation} />
            {result.repair?.repaired && (
              <>
                <h3>Repair Details</h3>
                <PrettyJSON data={result.repair} />
              </>
            )}
          </div>
        );
      case "execution":
        return (
          <div className="tab-content">
            <h3>Execution Simulation</h3>
            <div className={`status ${result.execution?.simulationSuccess ? 'success' : 'error'}`}>
              {result.execution?.simulationSuccess ? "✓ Executable" : "✗ Issues Found"}
            </div>
            <p>Readiness: {result.execution?.executableStatus?.readiness || 0}%</p>
            <PrettyJSON data={result.execution} />
          </div>
        );
      default:
        return <PrettyJSON data={result} />;
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>🤖 AI App Generator</h1>
        <p>Convert natural language prompts into complete app configurations</p>
      </header>

      <div className="input-section">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your app idea in natural language...
Example: Build a CRM system for managing customer relationships with authentication, dashboard, and contact management"
          className="textarea"
          disabled={loading}
        ></textarea>
        <button 
          onClick={handleGenerate} 
          disabled={loading} 
          className="button primary"
        >
          {loading ? "🔄 Generating..." : "✨ Generate App Config"}
        </button>
      </div>

      {executionStatus && (
        <div className={`execution-summary ${executionStatus.success ? 'success' : 'warning'}`}>
          <span>
            {executionStatus.success ? "✓ Executable" : "⚠ Needs Review"} | 
            Readiness: {executionStatus.readiness}% | 
            Issues: {executionStatus.errors}
          </span>
        </div>
      )}

      {result && (
        <div className="result">
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'intent' ? 'active' : ''}`}
              onClick={() => setActiveTab('intent')}
            >
              1️⃣ Intent
            </button>
            <button 
              className={`tab ${activeTab === 'design' ? 'active' : ''}`}
              onClick={() => setActiveTab('design')}
            >
              2️⃣ Design
            </button>
            <button 
              className={`tab ${activeTab === 'schemas' ? 'active' : ''}`}
              onClick={() => setActiveTab('schemas')}
            >
              3️⃣ Schemas
            </button>
            <button 
              className={`tab ${activeTab === 'validation' ? 'active' : ''}`}
              onClick={() => setActiveTab('validation')}
            >
              4️⃣ Validation
            </button>
            <button 
              className={`tab ${activeTab === 'execution' ? 'active' : ''}`}
              onClick={() => setActiveTab('execution')}
            >
              5️⃣ Execution
            </button>
          </div>

          <div className="tab-panel">
            {renderTabContent()}
          </div>
        </div>
      )}
    </div>
  );
}

function PrettyJSON({ data }) {
  return (
    <pre className="json-display">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}
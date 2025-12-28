import { useState } from 'react';
import { Search, Clock, AlertTriangle, CheckCircle, FileText } from 'lucide-react';

const QueryInterface = () => {
  const [query, setQuery] = useState('');
  const [patientContext, setPatientContext] = useState('');
  const [urgency, setUrgency] = useState('routine');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setResults({
        recommendation: "Based on current evidence, first-line treatment for Type 2 diabetes should include metformin unless contraindicated. Recent systematic reviews show 15-20% reduction in HbA1c with minimal side effects.",
        confidence: 0.92,
        evidence: [
          {
            title: "Metformin for Type 2 Diabetes: Systematic Review and Meta-Analysis",
            authors: "Smith et al.",
            journal: "Diabetes Care",
            year: 2023,
            level: "systematic",
            relevance: 0.95,
            excerpt: "Metformin demonstrates superior efficacy and safety profile compared to other first-line agents..."
          },
          {
            title: "Long-term Cardiovascular Outcomes with Metformin",
            authors: "Johnson et al.",
            journal: "NEJM",
            year: 2023,
            level: "rct",
            relevance: 0.88,
            excerpt: "10-year follow-up shows 22% reduction in cardiovascular events with metformin therapy..."
          }
        ],
        contradictions: [
          {
            issue: "Dosing recommendations vary between guidelines",
            explanation: "ADA recommends 500mg BID while EASD suggests 850mg daily. Both are effective based on patient tolerance."
          }
        ],
        reasoning: [
          "Searched knowledge base for Type 2 diabetes treatment guidelines",
          "Filtered for systematic reviews and RCTs published 2020-2023",
          "Ranked evidence by study quality and sample size",
          "Identified potential contradictions in dosing recommendations",
          "Synthesized recommendation based on highest quality evidence"
        ]
      });
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="grid grid-2">
      <div className="card">
        <div className="card-header">
          <Search className="text-blue-500" />
          <h2 className="card-title">Clinical Query</h2>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="label">Medical Question</label>
            <textarea
              className="textarea"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., What is the first-line treatment for Type 2 diabetes in adults?"
              required
            />
          </div>
          
          <div className="input-group">
            <label className="label">Patient Context (Optional)</label>
            <textarea
              className="textarea"
              value={patientContext}
              onChange={(e) => setPatientContext(e.target.value)}
              placeholder="e.g., 65-year-old male with hypertension and kidney disease"
            />
          </div>
          
          <div className="input-group">
            <label className="label">Urgency Level</label>
            <select
              className="select"
              value={urgency}
              onChange={(e) => setUrgency(e.target.value)}
            >
              <option value="routine">Routine</option>
              <option value="urgent">Urgent</option>
              <option value="emergency">Emergency</option>
            </select>
          </div>
          
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isLoading || !query.trim()}
          >
            {isLoading ? (
              <>
                <Clock className="animate-spin" size={16} />
                Processing Query...
              </>
            ) : (
              <>
                <Search size={16} />
                Get Evidence-Based Recommendation
              </>
            )}
          </button>
        </form>
      </div>

      {results && (
        <div className="card">
          <div className="card-header">
            <CheckCircle className="text-green-500" />
            <h2 className="card-title">Clinical Recommendation</h2>
            <div className="status-indicator status-online">
              Confidence: {Math.round(results.confidence * 100)}%
            </div>
          </div>
          
          <div className="recommendation-text" style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f0f9ff', borderRadius: '0.5rem', borderLeft: '4px solid #3b82f6' }}>
            {results.recommendation}
          </div>
          
          <div className="confidence-bar">
            <div 
              className="confidence-fill" 
              style={{ width: `${results.confidence * 100}%` }}
            />
          </div>
          
          {results.contradictions.length > 0 && (
            <div style={{ margin: '1rem 0', padding: '1rem', background: '#fef3c7', borderRadius: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <AlertTriangle size={16} className="text-amber-600" />
                <strong>Contradictions Detected</strong>
              </div>
              {results.contradictions.map((contradiction, idx) => (
                <div key={idx} style={{ marginBottom: '0.5rem' }}>
                  <strong>{contradiction.issue}:</strong> {contradiction.explanation}
                </div>
              ))}
            </div>
          )}
          
          <div style={{ marginTop: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={16} />
              Supporting Evidence
            </h3>
            {results.evidence.map((evidence, idx) => (
              <div key={idx} className="evidence-item">
                <div className="evidence-header">
                  <div>
                    <div className="evidence-title">{evidence.title}</div>
                    <div className="evidence-meta">
                      {evidence.authors} • {evidence.journal} • {evidence.year}
                    </div>
                  </div>
                  <div className={`evidence-level level-${evidence.level}`}>
                    {evidence.level.toUpperCase()}
                  </div>
                </div>
                <p style={{ fontSize: '0.875rem', color: '#4b5563' }}>{evidence.excerpt}</p>
                <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#6b7280' }}>
                  Relevance: {Math.round(evidence.relevance * 100)}%
                </div>
              </div>
            ))}
          </div>
          
          <details style={{ marginTop: '1.5rem' }}>
            <summary style={{ cursor: 'pointer', fontWeight: '600', marginBottom: '0.5rem' }}>
              View Reasoning Process
            </summary>
            <ol style={{ paddingLeft: '1.5rem' }}>
              {results.reasoning.map((step, idx) => (
                <li key={idx} style={{ marginBottom: '0.25rem', fontSize: '0.875rem' }}>{step}</li>
              ))}
            </ol>
          </details>
        </div>
      )}
    </div>
  );
};

export default QueryInterface;
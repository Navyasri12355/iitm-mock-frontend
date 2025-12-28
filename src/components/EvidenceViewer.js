import { useState, useEffect } from 'react';
import { FileText, Filter, Search, TrendingUp, AlertCircle } from 'lucide-react';

const EvidenceViewer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [evidenceData, setEvidenceData] = useState([]);

  useEffect(() => {
    // Mock evidence data
    setEvidenceData([
      {
        id: 1,
        title: "SGLT2 Inhibitors in Heart Failure: Updated Meta-Analysis",
        authors: "Chen et al.",
        journal: "Circulation",
        year: 2023,
        type: "systematic",
        category: "Cardiology",
        lastUpdated: "2023-12-15",
        confidence: 0.94,
        citations: 156,
        abstract: "Comprehensive meta-analysis of 15 RCTs involving 23,000 patients demonstrates significant reduction in heart failure hospitalizations...",
        keyFindings: [
          "32% reduction in heart failure hospitalizations",
          "Consistent benefit across ejection fraction ranges",
          "Low risk of serious adverse events"
        ],
        contradictions: []
      },
      {
        id: 2,
        title: "Anticoagulation in Atrial Fibrillation: Real-World Evidence",
        authors: "Rodriguez et al.",
        journal: "JAMA Cardiology",
        year: 2023,
        type: "observational",
        category: "Cardiology",
        lastUpdated: "2023-12-10",
        confidence: 0.78,
        citations: 89,
        abstract: "Large cohort study of 45,000 patients comparing DOACs vs warfarin in routine clinical practice...",
        keyFindings: [
          "DOACs associated with 25% lower bleeding risk",
          "Similar efficacy for stroke prevention",
          "Better medication adherence with DOACs"
        ],
        contradictions: [
          "Conflicts with 2022 European guidelines on dosing"
        ]
      },
      {
        id: 3,
        title: "COVID-19 Vaccination in Immunocompromised Patients",
        authors: "Thompson et al.",
        journal: "NEJM",
        year: 2023,
        type: "rct",
        category: "Infectious Disease",
        lastUpdated: "2023-12-20",
        confidence: 0.91,
        citations: 234,
        abstract: "Randomized trial evaluating additional vaccine doses in immunocompromised populations...",
        keyFindings: [
          "Third dose increases antibody response by 400%",
          "Significant reduction in breakthrough infections",
          "Well-tolerated safety profile"
        ],
        contradictions: []
      }
    ]);
  }, []);

  const filteredEvidence = evidenceData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.authors.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || item.type === filterType;
    return matchesSearch && matchesFilter;
  });

  const getTypeColor = (type) => {
    switch (type) {
      case 'systematic': return 'level-systematic';
      case 'rct': return 'level-rct';
      case 'observational': return 'level-observational';
      default: return 'level-observational';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'systematic': return 'Systematic Review';
      case 'rct': return 'RCT';
      case 'observational': return 'Observational';
      default: return type;
    }
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <FileText className="text-blue-500" />
          <h2 className="card-title">Evidence Knowledge Base</h2>
          <div className="status-indicator status-online">
            {evidenceData.length} Documents Indexed
          </div>
        </div>
        
        <div className="grid grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="input-group">
            <label className="label">Search Evidence</label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
              <input
                type="text"
                className="input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Search by title, category, or author..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="input-group">
            <label className="label">Filter by Type</label>
            <select
              className="select"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="all">All Evidence Types</option>
              <option value="systematic">Systematic Reviews</option>
              <option value="rct">Randomized Controlled Trials</option>
              <option value="observational">Observational Studies</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginBottom: '1.5rem' }}>
        <div className="metric">
          <div className="metric-value">{evidenceData.filter(e => e.type === 'systematic').length}</div>
          <div className="metric-label">Systematic Reviews</div>
        </div>
        <div className="metric">
          <div className="metric-value">{evidenceData.filter(e => e.type === 'rct').length}</div>
          <div className="metric-label">RCTs</div>
        </div>
        <div className="metric">
          <div className="metric-value">{evidenceData.filter(e => e.contradictions.length > 0).length}</div>
          <div className="metric-label">With Contradictions</div>
        </div>
      </div>

      {filteredEvidence.map(evidence => (
        <div key={evidence.id} className="card">
          <div className="evidence-header">
            <div>
              <div className="evidence-title">{evidence.title}</div>
              <div className="evidence-meta">
                {evidence.authors} • {evidence.journal} • {evidence.year} • {evidence.citations} citations
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <div className={`evidence-level ${getTypeColor(evidence.type)}`}>
                {getTypeLabel(evidence.type)}
              </div>
              <div className="status-indicator status-online">
                {evidence.category}
              </div>
            </div>
          </div>
          
          <p style={{ margin: '1rem 0', color: '#4b5563' }}>{evidence.abstract}</p>
          
          <div className="confidence-bar">
            <div 
              className="confidence-fill" 
              style={{ width: `${evidence.confidence * 100}%` }}
            />
          </div>
          <div style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '1rem' }}>
            Confidence: {Math.round(evidence.confidence * 100)}%
          </div>
          
          <div style={{ marginBottom: '1rem' }}>
            <h4 style={{ marginBottom: '0.5rem', fontWeight: '600' }}>Key Findings:</h4>
            <ul style={{ paddingLeft: '1.5rem' }}>
              {evidence.keyFindings.map((finding, idx) => (
                <li key={idx} style={{ marginBottom: '0.25rem', fontSize: '0.875rem' }}>{finding}</li>
              ))}
            </ul>
          </div>
          
          {evidence.contradictions.length > 0 && (
            <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: '0.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <AlertCircle size={16} className="text-amber-600" />
                <strong>Known Contradictions</strong>
              </div>
              {evidence.contradictions.map((contradiction, idx) => (
                <div key={idx} style={{ fontSize: '0.875rem' }}>{contradiction}</div>
              ))}
            </div>
          )}
          
          <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#6b7280' }}>
            Last updated: {evidence.lastUpdated}
          </div>
        </div>
      ))}
      
      {filteredEvidence.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <FileText size={48} style={{ color: '#d1d5db', margin: '0 auto 1rem' }} />
          <h3 style={{ color: '#6b7280', marginBottom: '0.5rem' }}>No Evidence Found</h3>
          <p style={{ color: '#9ca3af' }}>Try adjusting your search terms or filters</p>
        </div>
      )}
    </div>
  );
};

export default EvidenceViewer;
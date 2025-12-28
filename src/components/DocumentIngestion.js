import { useState, useEffect } from 'react';
import { Database, Upload, FileText, CheckCircle, AlertCircle, Clock, Folder } from 'lucide-react';

const DocumentIngestion = () => {
  const [monitoredFolders, setMonitoredFolders] = useState([
    { path: '/medical-literature/cardiology', status: 'active', lastScan: new Date(), documentCount: 1247 },
    { path: '/medical-literature/endocrinology', status: 'active', lastScan: new Date(), documentCount: 892 },
    { path: '/clinical-guidelines/ada', status: 'active', lastScan: new Date(), documentCount: 156 },
    { path: '/research-papers/covid19', status: 'scanning', lastScan: new Date(), documentCount: 2341 }
  ]);

  const [recentIngestions, setRecentIngestions] = useState([
    {
      id: 1,
      filename: 'diabetes-management-2023.pdf',
      status: 'completed',
      timestamp: new Date(Date.now() - 120000),
      size: '2.4 MB',
      pages: 45,
      processingTime: 23,
      confidence: 0.96,
      extractedEntities: ['Type 2 Diabetes', 'Metformin', 'HbA1c', 'Cardiovascular Risk']
    },
    {
      id: 2,
      filename: 'hypertension-guidelines-aha.xml',
      status: 'processing',
      timestamp: new Date(Date.now() - 60000),
      size: '1.8 MB',
      pages: 32,
      processingTime: null,
      confidence: null,
      extractedEntities: []
    },
    {
      id: 3,
      filename: 'covid-vaccine-effectiveness.html',
      status: 'failed',
      timestamp: new Date(Date.now() - 300000),
      size: '856 KB',
      pages: 12,
      processingTime: null,
      confidence: null,
      extractedEntities: [],
      error: 'Invalid document structure - missing metadata'
    }
  ]);

  const [ingestionStats, setIngestionStats] = useState({
    totalDocuments: 4636,
    processedToday: 127,
    averageProcessingTime: 18.5,
    successRate: 94.2
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setIngestionStats(prev => ({
        ...prev,
        processedToday: prev.processedToday + Math.floor(Math.random() * 2),
        averageProcessingTime: prev.averageProcessingTime + (Math.random() - 0.5) * 0.5
      }));
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircle className="text-green-500" />;
      case 'processing': return <Clock className="text-blue-500 animate-spin" />;
      case 'failed': return <AlertCircle className="text-red-500" />;
      case 'active': return <CheckCircle className="text-green-500" />;
      case 'scanning': return <Clock className="text-blue-500 animate-spin" />;
      default: return <Clock className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
      case 'active': return 'status-online';
      case 'processing':
      case 'scanning': return 'status-warning';
      case 'failed': return 'status-error';
      default: return 'status-warning';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <Database className="text-blue-500" />
          <h2 className="card-title">Document Ingestion Pipeline</h2>
          <div className="status-indicator status-online">
            Pipeline Active
          </div>
        </div>
        
        <div className="grid grid-2">
          <div className="metric">
            <div className="metric-value">{ingestionStats.totalDocuments.toLocaleString()}</div>
            <div className="metric-label">Total Documents</div>
          </div>
          <div className="metric">
            <div className="metric-value">{ingestionStats.processedToday}</div>
            <div className="metric-label">Processed Today</div>
          </div>
          <div className="metric">
            <div className="metric-value">{ingestionStats.averageProcessingTime.toFixed(1)}s</div>
            <div className="metric-label">Avg Processing Time</div>
          </div>
          <div className="metric">
            <div className="metric-value">{ingestionStats.successRate}%</div>
            <div className="metric-label">Success Rate</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <Folder className="text-blue-500" />
          <h2 className="card-title">Monitored Folders</h2>
          <button className="btn btn-secondary">
            <Upload size={16} />
            Add Folder
          </button>
        </div>
        
        {monitoredFolders.map((folder, idx) => (
          <div key={idx} className="evidence-item">
            <div className="evidence-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {getStatusIcon(folder.status)}
                <div>
                  <div className="evidence-title">{folder.path}</div>
                  <div className="evidence-meta">
                    {folder.documentCount.toLocaleString()} documents • Last scan: {formatTimeAgo(folder.lastScan)}
                  </div>
                </div>
              </div>
              <div className={`status-indicator ${getStatusColor(folder.status)}`}>
                {folder.status}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <FileText className="text-blue-500" />
          <h2 className="card-title">Recent Document Processing</h2>
        </div>
        
        {recentIngestions.map(doc => (
          <div key={doc.id} className="evidence-item">
            <div className="evidence-header">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                {getStatusIcon(doc.status)}
                <div>
                  <div className="evidence-title">{doc.filename}</div>
                  <div className="evidence-meta">
                    {doc.size} • {doc.pages} pages • {formatTimeAgo(doc.timestamp)}
                  </div>
                </div>
              </div>
              <div className={`status-indicator ${getStatusColor(doc.status)}`}>
                {doc.status}
              </div>
            </div>
            
            {doc.status === 'completed' && (
              <>
                <div style={{ margin: '0.75rem 0' }}>
                  <div style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                    <strong>Processing Time:</strong> {doc.processingTime}s • 
                    <strong> Confidence:</strong> {Math.round(doc.confidence * 100)}%
                  </div>
                  <div className="confidence-bar">
                    <div 
                      className="confidence-fill" 
                      style={{ width: `${doc.confidence * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                    Extracted Entities:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {doc.extractedEntities.map((entity, idx) => (
                      <span key={idx} style={{
                        padding: '0.25rem 0.5rem',
                        background: '#e0f2fe',
                        color: '#0369a1',
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem'
                      }}>
                        {entity}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
            
            {doc.status === 'processing' && (
              <div style={{ margin: '0.75rem 0', padding: '1rem', background: '#f0f9ff', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={16} className="text-blue-500 animate-spin" />
                  <span style={{ fontSize: '0.875rem' }}>Parsing document structure and extracting metadata...</span>
                </div>
              </div>
            )}
            
            {doc.status === 'failed' && (
              <div style={{ margin: '0.75rem 0', padding: '1rem', background: '#fee2e2', borderRadius: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                  <AlertCircle size={16} className="text-red-500" />
                  <strong style={{ color: '#dc2626' }}>Processing Failed</strong>
                </div>
                <div style={{ fontSize: '0.875rem', color: '#7f1d1d' }}>{doc.error}</div>
                <div style={{ marginTop: '0.75rem' }}>
                  <button className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>
                    Retry Processing
                  </button>
                  <button className="btn btn-secondary">
                    Manual Review
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <Upload className="text-blue-500" />
          <h2 className="card-title">Manual Document Upload</h2>
        </div>
        
        <div style={{ 
          border: '2px dashed #d1d5db', 
          borderRadius: '0.5rem', 
          padding: '3rem', 
          textAlign: 'center',
          background: '#f9fafb'
        }}>
          <Upload size={48} style={{ color: '#9ca3af', margin: '0 auto 1rem' }} />
          <h3 style={{ marginBottom: '0.5rem', color: '#374151' }}>Upload Medical Documents</h3>
          <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
            Drag and drop PDF, XML, or HTML files here, or click to browse
          </p>
          <button className="btn btn-primary">
            Choose Files
          </button>
          <div style={{ marginTop: '1rem', fontSize: '0.75rem', color: '#9ca3af' }}>
            Supported formats: PDF, XML, HTML • Max file size: 50MB
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentIngestion;
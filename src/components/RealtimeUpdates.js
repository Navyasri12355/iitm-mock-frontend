import { useState, useEffect } from 'react';
import { Activity, Bell, RefreshCw, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

const RealtimeUpdates = ({ notifications }) => {
  const [liveStats, setLiveStats] = useState({
    documentsProcessed: 1247,
    activeQueries: 23,
    recommendationsUpdated: 8,
    contradictionsDetected: 3
  });

  const [recentUpdates, setRecentUpdates] = useState([
    {
      id: 1,
      type: 'recommendation_update',
      title: 'Hypertension Treatment Guidelines Updated',
      description: 'New systematic review changes first-line therapy recommendations',
      timestamp: new Date(Date.now() - 300000),
      affectedQueries: 12,
      confidence: 0.89,
      status: 'active'
    },
    {
      id: 2,
      type: 'contradiction_detected',
      title: 'Conflicting Evidence on Statin Dosing',
      description: 'New RCT contradicts previous meta-analysis on optimal statin dosing',
      timestamp: new Date(Date.now() - 600000),
      affectedQueries: 8,
      confidence: 0.76,
      status: 'review_needed'
    },
    {
      id: 3,
      type: 'document_indexed',
      title: 'COVID-19 Vaccine Effectiveness Study',
      description: 'Large cohort study on vaccine effectiveness in elderly populations',
      timestamp: new Date(Date.now() - 900000),
      affectedQueries: 15,
      confidence: 0.92,
      status: 'completed'
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        documentsProcessed: prev.documentsProcessed + Math.floor(Math.random() * 3),
        activeQueries: Math.max(0, prev.activeQueries + Math.floor(Math.random() * 5) - 2),
        recommendationsUpdated: prev.recommendationsUpdated + (Math.random() > 0.8 ? 1 : 0),
        contradictionsDetected: prev.contradictionsDetected + (Math.random() > 0.9 ? 1 : 0)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getUpdateIcon = (type) => {
    switch (type) {
      case 'recommendation_update': return <TrendingUp className="text-blue-500" />;
      case 'contradiction_detected': return <AlertTriangle className="text-amber-500" />;
      case 'document_indexed': return <CheckCircle className="text-green-500" />;
      default: return <Activity className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'status-online';
      case 'review_needed': return 'status-warning';
      case 'completed': return 'status-online';
      default: return 'status-warning';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <Activity className="text-blue-500" />
          <h2 className="card-title">Real-time System Activity</h2>
          <div className="status-indicator status-online">
            <RefreshCw size={12} className="animate-spin" />
            Live Updates Active
          </div>
        </div>
        
        <div className="grid grid-2">
          <div className="metric">
            <div className="metric-value">{liveStats.documentsProcessed.toLocaleString()}</div>
            <div className="metric-label">Documents Processed Today</div>
          </div>
          <div className="metric">
            <div className="metric-value">{liveStats.activeQueries}</div>
            <div className="metric-label">Active Queries</div>
          </div>
          <div className="metric">
            <div className="metric-value">{liveStats.recommendationsUpdated}</div>
            <div className="metric-label">Recommendations Updated</div>
          </div>
          <div className="metric">
            <div className="metric-value">{liveStats.contradictionsDetected}</div>
            <div className="metric-label">Contradictions Detected</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <Bell className="text-blue-500" />
          <h2 className="card-title">Recent Updates</h2>
        </div>
        
        {recentUpdates.map(update => (
          <div key={update.id} className="evidence-item">
            <div className="evidence-header">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                {getUpdateIcon(update.type)}
                <div>
                  <div className="evidence-title">{update.title}</div>
                  <div className="evidence-meta">
                    {formatTimeAgo(update.timestamp)} • {update.affectedQueries} queries affected
                  </div>
                </div>
              </div>
              <div className={`status-indicator ${getStatusColor(update.status)}`}>
                {update.status.replace('_', ' ')}
              </div>
            </div>
            
            <p style={{ margin: '0.75rem 0', fontSize: '0.875rem', color: '#4b5563' }}>
              {update.description}
            </p>
            
            <div className="confidence-bar">
              <div 
                className="confidence-fill" 
                style={{ width: `${update.confidence * 100}%` }}
              />
            </div>
            <div style={{ fontSize: '0.75rem', color: '#6b7280', marginTop: '0.25rem' }}>
              Confidence: {Math.round(update.confidence * 100)}%
            </div>
            
            {update.status === 'review_needed' && (
              <div style={{ marginTop: '1rem' }}>
                <button className="btn btn-secondary" style={{ marginRight: '0.5rem' }}>
                  Review Changes
                </button>
                <button className="btn btn-primary">
                  Approve Update
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <Bell className="text-blue-500" />
          <h2 className="card-title">Live Notifications</h2>
        </div>
        
        {notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
            <Bell size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <p>No new notifications</p>
          </div>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {notifications.slice().reverse().map(notif => (
              <div key={notif.id} style={{ 
                padding: '0.75rem', 
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <Activity size={16} className="text-blue-500" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.875rem' }}>{notif.message}</div>
                  <div style={{ fontSize: '0.75rem', color: '#6b7280' }}>
                    {formatTimeAgo(notif.timestamp)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RealtimeUpdates;
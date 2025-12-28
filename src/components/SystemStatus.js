import { useState, useEffect } from 'react';
import { CheckCircle, AlertTriangle, Activity, Server, Database, Wifi, Users, Shield } from 'lucide-react';

const SystemStatus = () => {
  const [systemHealth, setSystemHealth] = useState({
    overall: 'healthy',
    services: [
      { name: 'Query Processing Engine', status: 'healthy', uptime: '99.8%', responseTime: '1.2s' },
      { name: 'Document Ingestion Pipeline', status: 'healthy', uptime: '99.9%', responseTime: '18.5s' },
      { name: 'Vector Knowledge Store', status: 'healthy', uptime: '99.7%', responseTime: '0.3s' },
      { name: 'Real-time Updates', status: 'healthy', uptime: '99.6%', responseTime: '0.1s' },
      { name: 'Authentication Service', status: 'warning', uptime: '98.2%', responseTime: '2.1s' },
      { name: 'EHR Integration', status: 'healthy', uptime: '99.4%', responseTime: '1.8s' }
    ],
    performance: {
      avgQueryTime: 1.2,
      documentsIndexed: 4636,
      activeUsers: 127,
      cacheHitRate: 94.2,
      errorRate: 0.8
    }
  });

  const [propertyTests, setPropertyTests] = useState([
    { 
      id: 1, 
      name: 'Query Response Time Compliance', 
      description: 'All queries respond within 30 seconds',
      status: 'passing', 
      lastRun: new Date(Date.now() - 300000),
      iterations: 100,
      passRate: 100
    },
    { 
      id: 2, 
      name: 'Citation Completeness', 
      description: 'All responses contain specific literature sources',
      status: 'passing', 
      lastRun: new Date(Date.now() - 180000),
      iterations: 100,
      passRate: 98.5
    },
    { 
      id: 3, 
      name: 'Evidence-based Ranking', 
      description: 'Recommendations ranked by evidence hierarchy',
      status: 'passing', 
      lastRun: new Date(Date.now() - 240000),
      iterations: 100,
      passRate: 96.8
    },
    { 
      id: 4, 
      name: 'Document Indexing Performance', 
      description: 'New documents indexed within 60 seconds',
      status: 'warning', 
      lastRun: new Date(Date.now() - 120000),
      iterations: 100,
      passRate: 89.2
    },
    { 
      id: 5, 
      name: 'Security Compliance', 
      description: 'HIPAA privacy requirements maintained',
      status: 'passing', 
      lastRun: new Date(Date.now() - 360000),
      iterations: 100,
      passRate: 100
    }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time updates to system metrics
      setSystemHealth(prev => ({
        ...prev,
        performance: {
          ...prev.performance,
          avgQueryTime: prev.performance.avgQueryTime + (Math.random() - 0.5) * 0.1,
          activeUsers: Math.max(0, prev.performance.activeUsers + Math.floor(Math.random() * 10) - 5),
          cacheHitRate: Math.min(100, Math.max(90, prev.performance.cacheHitRate + (Math.random() - 0.5) * 2))
        }
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'healthy': return <CheckCircle className="text-green-500" />;
      case 'warning': return <AlertTriangle className="text-amber-500" />;
      case 'error': return <AlertTriangle className="text-red-500" />;
      case 'passing': return <CheckCircle className="text-green-500" />;
      default: return <Activity className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
      case 'passing': return 'status-online';
      case 'warning': return 'status-warning';
      case 'error': return 'status-error';
      default: return 'status-warning';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <Server className="text-blue-500" />
          <h2 className="card-title">System Health Overview</h2>
          <div className={`status-indicator ${getStatusColor(systemHealth.overall)}`}>
            {systemHealth.overall}
          </div>
        </div>
        
        <div className="grid grid-3">
          <div className="metric">
            <div className="metric-value">{systemHealth.performance.avgQueryTime.toFixed(1)}s</div>
            <div className="metric-label">Avg Query Time</div>
          </div>
          <div className="metric">
            <div className="metric-value">{systemHealth.performance.activeUsers}</div>
            <div className="metric-label">Active Users</div>
          </div>
          <div className="metric">
            <div className="metric-value">{systemHealth.performance.cacheHitRate.toFixed(1)}%</div>
            <div className="metric-label">Cache Hit Rate</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <Database className="text-blue-500" />
          <h2 className="card-title">Service Status</h2>
        </div>
        
        {systemHealth.services.map((service, idx) => (
          <div key={idx} className="evidence-item">
            <div className="evidence-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {getStatusIcon(service.status)}
                <div>
                  <div className="evidence-title">{service.name}</div>
                  <div className="evidence-meta">
                    Uptime: {service.uptime} • Response: {service.responseTime}
                  </div>
                </div>
              </div>
              <div className={`status-indicator ${getStatusColor(service.status)}`}>
                {service.status}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <Shield className="text-blue-500" />
          <h2 className="card-title">Property-Based Tests</h2>
          <div className="status-indicator status-online">
            Continuous Validation
          </div>
        </div>
        
        {propertyTests.map(test => (
          <div key={test.id} className="evidence-item">
            <div className="evidence-header">
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                {getStatusIcon(test.status)}
                <div>
                  <div className="evidence-title">{test.name}</div>
                  <div className="evidence-meta">
                    {test.iterations} iterations • Last run: {formatTimeAgo(test.lastRun)}
                  </div>
                </div>
              </div>
              <div className={`status-indicator ${getStatusColor(test.status)}`}>
                {test.passRate}% pass rate
              </div>
            </div>
            
            <p style={{ margin: '0.75rem 0', fontSize: '0.875rem', color: '#4b5563' }}>
              {test.description}
            </p>
            
            <div className="confidence-bar">
              <div 
                className="confidence-fill" 
                style={{ width: `${test.passRate}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <Users className="text-blue-500" />
          <h2 className="card-title">Integration Status</h2>
        </div>
        
        <div className="grid grid-2">
          <div className="evidence-item">
            <div className="evidence-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Wifi className="text-green-500" />
                <div>
                  <div className="evidence-title">Hospital Authentication</div>
                  <div className="evidence-meta">Active Directory Integration</div>
                </div>
              </div>
              <div className="status-indicator status-online">Connected</div>
            </div>
          </div>
          
          <div className="evidence-item">
            <div className="evidence-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Database className="text-green-500" />
                <div>
                  <div className="evidence-title">EHR Systems</div>
                  <div className="evidence-meta">Epic, Cerner Integration</div>
                </div>
              </div>
              <div className="status-indicator status-online">Synced</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemStatus;
import { useState, useEffect } from 'react';
import { Search, FileText, Activity, AlertTriangle, Clock, CheckCircle, Users, Database } from 'lucide-react';
import QueryInterface from './components/QueryInterface';
import EvidenceViewer from './components/EvidenceViewer';
import RealtimeUpdates from './components/RealtimeUpdates';
import SystemStatus from './components/SystemStatus';
import DocumentIngestion from './components/DocumentIngestion';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('query');
  const [notifications, setNotifications] = useState([]);

  const tabs = [
    { id: 'query', label: 'Clinical Query', icon: Search },
    { id: 'evidence', label: 'Evidence Base', icon: FileText },
    { id: 'updates', label: 'Live Updates', icon: Activity },
    { id: 'ingestion', label: 'Document Ingestion', icon: Database },
    { id: 'status', label: 'System Status', icon: CheckCircle }
  ];

  useEffect(() => {
    // Simulate real-time notifications
    const interval = setInterval(() => {
      const mockNotifications = [
        'New systematic review on diabetes treatment indexed',
        'Contradiction detected in hypertension guidelines',
        'Updated recommendation for COVID-19 protocols'
      ];
      
      setNotifications(prev => [
        ...prev.slice(-4),
        {
          id: Date.now(),
          message: mockNotifications[Math.floor(Math.random() * mockNotifications.length)],
          timestamp: new Date(),
          type: 'info'
        }
      ]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <Activity className="logo-icon" />
            <h1>Clinical Evidence Copilot</h1>
          </div>
          <div className="notifications">
            {notifications.slice(-1).map(notif => (
              <div key={notif.id} className="notification">
                <AlertTriangle size={16} />
                <span>{notif.message}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <nav className="nav">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={20} />
              {tab.label}
            </button>
          );
        })}
      </nav>

      <main className="main">
        {activeTab === 'query' && <QueryInterface />}
        {activeTab === 'evidence' && <EvidenceViewer />}
        {activeTab === 'updates' && <RealtimeUpdates notifications={notifications} />}
        {activeTab === 'ingestion' && <DocumentIngestion />}
        {activeTab === 'status' && <SystemStatus />}
      </main>
    </div>
  );
}

export default App;
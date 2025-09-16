import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Flows from './components/Flows';
import Protocols from './components/Protocols';
import Portfolio from './components/Portfolio';
import Alerts from './components/Alerts';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'flows':
        return <Flows />;
      case 'protocols':
        return <Protocols />;
      case 'portfolio':
        return <Portfolio />;
      case 'alerts':
        return <Alerts />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-lg">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
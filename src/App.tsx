import React, { useState } from 'react';
import LocationRequest from './pages/LocationRequest';
import LocationAnalysis from './pages/LocationAnalysis';

type AppState = 'request' | 'analysis';

function App() {
  const [currentPage, setCurrentPage] = useState<AppState>('request');
  const [analysisData, setAnalysisData] = useState<{
    location: string;
    businessType: string;
  } | null>(null);

  const handleLocationSubmit = (location: string, businessType: string) => {
    setAnalysisData({ location, businessType });
    setCurrentPage('analysis');
  };

  const handleBackToRequest = () => {
    setCurrentPage('request');
    setAnalysisData(null);
  };

  return (
    <div className="App">
      {currentPage === 'request' && (
        <LocationRequest onSubmit={handleLocationSubmit} />
      )}
      
      {currentPage === 'analysis' && analysisData && (
        <LocationAnalysis
          location={analysisData.location}
          businessType={analysisData.businessType}
          onBack={handleBackToRequest}
        />
      )}
    </div>
  );
}

export default App;
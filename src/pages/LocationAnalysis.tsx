import React, { useState } from 'react';
import { Menu, X, MessageCircle, Download, ArrowLeft } from 'lucide-react';
import GoogleMap from '../components/GoogleMap';
import SeasonalDemandChart from '../components/charts/SeasonalDemandChart';
import DemographicChart from '../components/charts/DemographicChart';
import CompetitorChart from '../components/charts/CompetitorChart';
import LocationProfileChart from '../components/charts/LocationProfileChart';
import CompetitionDensityChart from '../components/charts/CompetitionDensityChart';
import SuccessScoreChart from '../components/charts/SuccessScoreChart';
import BusinessCard from '../components/BusinessCard';
import BusinessDetail from '../components/BusinessDetail';
import AIAssistant from '../components/AIAssistant';
import KPICards from '../components/KPICards';
import { LocationAnalysis as LocationAnalysisType, Business } from '../types';
import { mockAnalysis, mockBusinesses } from '../data/mockData';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface LocationAnalysisProps {
  location: string;
  businessType: string;
  onBack: () => void;
}

const LocationAnalysis: React.FC<LocationAnalysisProps> = ({ location, businessType, onBack }) => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'businesses'>('overview');
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const analysis: LocationAnalysisType = {
    ...mockAnalysis,
    location: { ...mockAnalysis.location, address: location },
    businessType,
  };

  const handleBusinessClick = (business: Business) => {
    setSelectedBusiness(business);
  };

  const handleRecenterMap = (business: Business) => {
    setSelectedBusiness(null);
    // Map will automatically update with the business location
  };

  const downloadPDF = async () => {
    setIsDownloading(true);
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 10;

      // Title page
      pdf.setFontSize(24);
      pdf.text('Location Analysis Report', margin, 30);
      pdf.setFontSize(16);
      pdf.text(`Location: ${location}`, margin, 50);
      pdf.text(`Business Type: ${businessType}`, margin, 60);
      pdf.text(`Generated: ${new Date().toLocaleDateString()}`, margin, 70);

      // Success Score
      pdf.setFontSize(18);
      pdf.text('Overall Success Score', margin, 90);
      pdf.setFontSize(48);
      pdf.text(`${analysis.successScore}/100`, margin, 110);

      // KPIs
      pdf.addPage();
      pdf.setFontSize(18);
      pdf.text('Key Performance Indicators', margin, 30);
      pdf.setFontSize(12);
      
      let yPos = 50;
      pdf.text(`Average Rating: ${analysis.kpis.avgRating}/5`, margin, yPos);
      yPos += 10;
      pdf.text(`Monthly Demand: ${analysis.kpis.monthlyDemand.toLocaleString()}`, margin, yPos);
      yPos += 10;
      pdf.text(`Competitor Count: ${analysis.kpis.competitorCount}`, margin, yPos);
      yPos += 10;
      pdf.text(`Revenue Potential: RM ${analysis.kpis.revenuePotential.toLocaleString()}`, margin, yPos);

      // Demographics
      pdf.addPage();
      pdf.setFontSize(18);
      pdf.text('Demographics', margin, 30);
      pdf.setFontSize(12);
      pdf.text(`Office Workers: ${analysis.demographics.office}%`, margin, 50);
      pdf.text(`Residents: ${analysis.demographics.residents}%`, margin, 60);

      pdf.save('location-analysis-report.pdf');
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Go back to location request"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsPanelOpen(!isPanelOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
            aria-label={isPanelOpen ? 'Close analysis panel' : 'Open analysis panel'}
          >
            {isPanelOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="hidden lg:block">
            <h1 className="text-xl font-semibold text-gray-900">Location Analysis</h1>
            <p className="text-sm text-gray-600">{location} • {businessType}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={downloadPDF}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            {isDownloading ? 'Generating...' : 'Download PDF'}
          </button>
          <button
            onClick={() => setShowAIAssistant(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            aria-label="Open AI Assistant"
          >
            <MessageCircle className="w-4 h-4" />
            Ask AI Assistant
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Analysis Panel */}
        <div
          className={`bg-white border-r border-gray-200 transition-all duration-300 ease-in-out overflow-hidden ${
            isPanelOpen
              ? 'w-full lg:w-1/2 xl:w-2/5'
              : 'w-0 lg:w-1/2 xl:w-2/5'
          }`}
        >
          <div className="h-full flex flex-col">
            {/* Panel Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between lg:justify-start gap-4">
                <button
                  onClick={() => setIsPanelOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors lg:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="flex-1 lg:flex-none">
                  <h2 className="text-lg font-semibold text-gray-900">Analysis Dashboard</h2>
                  <p className="text-sm text-gray-600">{businessType} in {location}</p>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex mt-4 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'overview'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('businesses')}
                  className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === 'businesses'
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Nearby Businesses
                </button>
              </div>
            </div>

            {/* Panel Content */}
            <div className="flex-1 overflow-y-auto">
              {activeTab === 'overview' ? (
                <div className="p-6 space-y-8">
                  <KPICards kpis={analysis.kpis} />
                  <SuccessScoreChart score={analysis.successScore} />
                  <SeasonalDemandChart data={analysis.seasonalDemand} />
                  <DemographicChart data={analysis.demographics} />
                  <CompetitorChart data={analysis.competitors} />
                  <LocationProfileChart data={analysis.locationProfile} />
                  <CompetitionDensityChart data={analysis.competitionDensity} />
                </div>
              ) : (
                <div className="p-6 space-y-4">
                  <div className="text-sm text-gray-600 mb-4">
                    {mockBusinesses.length} businesses found within 5km radius
                  </div>
                  {mockBusinesses.map((business) => (
                    <BusinessCard
                      key={business.id}
                      business={business}
                      onClick={handleBusinessClick}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Map */}
        <div
          className={`flex-1 transition-all duration-300 ease-in-out ${
            isPanelOpen ? 'lg:flex-1' : 'flex-1'
          }`}
        >
          <GoogleMap
            location={analysis.location}
            businesses={mockBusinesses}
            onBusinessClick={handleBusinessClick}
            className="w-full h-full"
          />
        </div>
      </div>

      {/* Hamburger Button for Mobile */}
      {!isPanelOpen && (
        <button
          onClick={() => setIsPanelOpen(true)}
          className="fixed top-20 left-4 z-10 p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all lg:hidden"
          aria-label="Open analysis panel"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}

      {/* Modals */}
      {selectedBusiness && (
        <BusinessDetail
          business={selectedBusiness}
          onClose={() => setSelectedBusiness(null)}
          onRecenter={handleRecenterMap}
        />
      )}

      {showAIAssistant && <AIAssistant onClose={() => setShowAIAssistant(false)} />}
    </div>
  );
};

export default LocationAnalysis;
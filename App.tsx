
import React, { useState } from 'react';
import Header from './components/Layout/Header';
import Hub from './components/Layout/Hub';
import ChatInterface from './components/Chat/ChatInterface';
import HeritageGallery from './components/Heritage/HeritageGallery';
import SourceList from './components/About/SourceList';
import RadioExplorer from './components/Radios/RadioExplorer';
import NewsTicker from './components/Layout/NewsTicker';
import FloatingNav from './components/Layout/FloatingNav';
import DidYouKnow from './components/FunFact/DidYouKnow';
import PharmacyFinder from './components/Services/PharmacyFinder';
import ArtisanList from './components/Services/ArtisanList';
import GovServiceList from './components/Services/GovServiceList';
import UserProfileView from './components/Services/UserProfileView';
import EmergencyCenter from './components/Services/EmergencyCenter';
import MarketPriceTracker from './components/Services/MarketPriceTracker';
import EducationHub from './components/Services/EducationHub';
import KnowledgeContribution from './components/Services/KnowledgeContribution';
import QuizFaso from './components/Game/QuizFaso';
import { ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.HUB);

  const renderView = () => {
    // Simple container for view transitions
    const content = (() => {
      switch (currentView) {
        case ViewState.HUB:
          return <Hub onNavigate={setCurrentView} />;
        case ViewState.CHAT:
          return <ChatInterface />;
        case ViewState.HERITAGE:
          return <HeritageGallery />;
        case ViewState.RADIOS:
          return <RadioExplorer />;
        case ViewState.ABOUT:
          return <SourceList />;
        case ViewState.PHARMACIES:
          return <PharmacyFinder />;
        case ViewState.QUIZ:
          return <QuizFaso />;
        case ViewState.ARTISANS:
          return <ArtisanList />;
        case ViewState.GOV_SERVICES:
          return <GovServiceList />;
        case ViewState.PROFILE:
          return <UserProfileView />;
        case ViewState.EMERGENCY:
          return <EmergencyCenter />;
        case ViewState.MARKET:
          return <MarketPriceTracker />;
        case ViewState.EDUCATION:
          return <EducationHub />;
        case ViewState.KNOWLEDGE:
          return <KnowledgeContribution />;
        default:
          return <Hub onNavigate={setCurrentView} />;
      }
    })();

    return (
        <div className="animate-in fade-in duration-500 w-full h-full flex flex-col">
            {content}
        </div>
    );
  };

  return (
    // Background handling with high transparency for flag visibility
    // Use 100dvh (dynamic viewport height) to fix mobile browser bar issues
    <div className="h-[100dvh] bg-white/80 backdrop-blur-md flex flex-col transition-all duration-500 overflow-hidden relative">
      <Header currentView={currentView} onNavigate={setCurrentView} />
      
      {/* News Ticker Bar - Fixed height */}
      <div className="shrink-0">
        <NewsTicker />
      </div>
      
      {/* Main Content Area - Scrollable */}
      <main className="flex-1 w-full flex flex-col overflow-hidden relative pb-24">
        {renderView()}
      </main>

      {/* Modern Floating Navigation */}
      <FloatingNav currentView={currentView} onNavigate={setCurrentView} />

      {/* Floating Fun Fact Widget - Moved higher to avoid overlap with nav if needed, 
          or we can keep it as is if it doesn't clash */}
      <div className="fixed bottom-24 right-4 z-[90]">
        <DidYouKnow />
      </div>
    </div>
  );
};


export default App;


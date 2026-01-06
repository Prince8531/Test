
import React, { useState, useEffect, useCallback } from 'react';
import MapView from './components/MapView';
import SidePanel from './components/SidePanel';
import DetailView from './components/DetailView';
import HandCursor from './components/HandCursor';
import AIAssistant from './components/AIAssistant';
import { useHandTracking } from './hooks/useHandTracking';
import { CONTENT_DATA } from './constants';
import { Region, Project } from './types';

const App: React.FC = () => {
  const { handData, isReady } = useHandTracking();
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isReady) {
      setTimeout(() => setIsLoading(false), 1500);
    }
  }, [isReady]);

  const activeRegion = selectedRegionId ? CONTENT_DATA[selectedRegionId] : null;

  // Global Hand Interaction Handling
  useEffect(() => {
    if (!handData || !handData.isPinching) return;

    const el = document.elementFromPoint(handData.x, handData.y);
    if (!el) return;

    // Check for button clicks via pinch
    const clickable = el.closest('button, .project-card') as HTMLElement;
    if (clickable) {
      clickable.click();
    }
  }, [handData]);

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden select-none">
      {/* Loading Screen */}
      {isLoading && (
        <div className="fixed inset-0 bg-black z-[10000] flex flex-col items-center justify-center transition-opacity duration-700">
          <div className="w-20 h-20 border-4 border-amber-400/10 border-t-amber-400 rounded-full animate-spin mb-8 shadow-2xl"></div>
          <h1 className="header-font text-amber-400 text-xs tracking-[0.5em] uppercase font-bold">Initializing Digital Archive</h1>
        </div>
      )}

      {/* Persistent UI elements */}
      <div className="fixed top-12 left-12 z-50 pointer-events-none">
        <h1 className="header-font text-4xl md:text-5xl font-bold text-amber-400 uppercase tracking-tighter mb-2 leading-none">พระราชกรณียกิจจดหมายเหตุ</h1>
        <p className="text-white/30 text-[10px] tracking-[0.5em] font-medium border-l border-amber-400/20 pl-4">ROYAL GEOSPATIAL ARCHIVE | INTERACTIVE EXPERIENCE</p>
      </div>

      {/* Main Map Content */}
      <MapView 
        onRegionSelect={(id) => setSelectedRegionId(id)}
        isPanelOpen={!!selectedRegionId}
      />

      {/* Hand Interaction Overlay */}
      <HandCursor data={handData} />

      {/* Side Panel for Region Projects */}
      <SidePanel 
        region={activeRegion}
        onClose={() => setSelectedRegionId(null)}
        onProjectSelect={(proj) => setSelectedProject(proj)}
        handX={handData?.x || 0}
        handY={handData?.y || 0}
      />

      {/* Detail View for Projects */}
      <DetailView 
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* AI Assistant Chat */}
      <AIAssistant currentProjectTitle={selectedProject?.title || null} />

      {/* Calibration Guide */}
      {!isLoading && !selectedRegionId && (
        <div className="fixed bottom-10 left-12 z-50 p-6 bg-black/40 backdrop-blur-md rounded-2xl border border-white/5 animate-pulse">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border-2 border-amber-400 rounded-full flex items-center justify-center text-amber-400">👋</div>
            <div className="text-white/50 text-[10px] tracking-widest uppercase leading-relaxed">
              <span className="text-amber-400">Interaction Guide:</span><br/>
              Point to aim | Pinch to select
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;


import React from 'react';
import { Region, Project } from '../types';
import { COLORS } from '../constants';

interface Props {
  region: Region | null;
  onClose: () => void;
  onProjectSelect: (project: Project) => void;
  handX: number;
  handY: number;
}

const SidePanel: React.FC<Props> = ({ region, onClose, onProjectSelect, handX, handY }) => {
  if (!region) return null;

  return (
    <div className={`fixed right-0 top-0 bottom-0 w-full md:w-[500px] lg:w-[650px] bg-black/95 backdrop-blur-xl border-l border-amber-400/20 z-[1000] view-transition flex flex-col p-10 ${region ? 'translate-x-0' : 'translate-x-full'}`}>
      <button 
        onClick={onClose}
        className="back-btn header-font self-start px-6 py-2 border border-amber-400 text-amber-400 rounded-full text-xs hover:bg-amber-400 hover:text-black transition-all mb-8"
      >
        ← กลับสู่แผนที่
      </button>

      <h2 className="header-font text-5xl font-bold text-amber-400 mb-2">{region.name}</h2>
      <p className="text-white/30 text-[10px] uppercase tracking-[0.4em] mb-12">Select Repository</p>

      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar space-y-6">
        {region.projects.map((project) => (
          <div
            key={project.id}
            onClick={() => onProjectSelect(project)}
            className="group cursor-pointer bg-white/5 border border-white/5 p-6 rounded-2xl hover:border-amber-400/50 hover:bg-amber-400/5 transition-all"
          >
            <div className="flex items-center gap-6">
              <span className="text-4xl filter drop-shadow-lg group-hover:scale-110 transition-transform">{project.icon}</span>
              <div>
                <h4 className="font-bold text-xl text-white group-hover:text-amber-400 transition-colors">{project.title}</h4>
                <p className="text-white/40 text-sm mt-1 leading-relaxed">{project.short}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SidePanel;

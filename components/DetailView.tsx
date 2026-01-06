
import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { getProjectInsights } from '../services/geminiService';

interface Props {
  project: Project | null;
  onClose: () => void;
}

const DetailView: React.FC<Props> = ({ project, onClose }) => {
  const [insights, setInsights] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  const [selectedQuizIndex, setSelectedQuizIndex] = useState<number | null>(null);

  useEffect(() => {
    if (project) {
      setLoadingAI(true);
      getProjectInsights(project.title, project.full).then((res) => {
        setInsights(res || null);
        setLoadingAI(false);
      });
      setSelectedQuizIndex(null);
    }
  }, [project]);

  if (!project) return null;

  return (
    <div className={`fixed inset-0 bg-black z-[1100] view-transition p-6 md:p-12 flex flex-col ${project ? 'translate-y-0' : 'translate-y-full'}`}>
      <button 
        onClick={onClose}
        className="header-font self-start px-8 py-3 border border-amber-400 text-amber-400 rounded-full text-sm hover:bg-amber-400 hover:text-black transition-all mb-10"
      >
        ← ย้อนกลับ
      </button>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-4xl mx-auto pb-32">
          <div className="text-center mb-16">
            <span className="text-8xl block mb-6 animate-pulse">{project.icon}</span>
            <h2 className="header-font text-5xl md:text-6xl text-amber-400 font-bold mb-6 tracking-tight">{project.title}</h2>
            <div className="h-1 w-32 bg-amber-400/30 mx-auto rounded-full"></div>
          </div>

          <div className="mb-20">
            <p className="text-2xl leading-relaxed text-white/90 text-justify font-light border-l-4 border-amber-400/20 pl-8">
              {project.full}
            </p>
          </div>

          {/* AI Insights Section */}
          <div className="mb-20 p-8 bg-amber-400/5 rounded-3xl border border-amber-400/20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-ping"></div>
              <h3 className="header-font text-amber-400 uppercase tracking-widest text-xs font-bold">เกร็ดความรู้จาก AI หอจดหมายเหตุ</h3>
            </div>
            {loadingAI ? (
              <div className="flex items-center gap-4 text-white/30 text-sm">
                <div className="w-4 h-4 border-2 border-amber-400/20 border-t-amber-400 rounded-full animate-spin"></div>
                กำลังวิเคราะห์ข้อมูลประวัติศาสตร์...
              </div>
            ) : (
              <div className="text-white/80 leading-relaxed text-lg whitespace-pre-line">
                {insights}
              </div>
            )}
          </div>

          {/* Quiz Section */}
          <div className="p-10 bg-white/5 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-xs text-black font-black">?</div>
              <h4 className="header-font text-amber-400 uppercase tracking-[0.3em] text-[10px] font-bold">แบบทดสอบความรู้</h4>
            </div>
            <p className="text-2xl font-bold mb-10 leading-snug">{project.quiz.q}</p>
            <div className="grid grid-cols-1 gap-4">
              {project.quiz.options.map((opt, i) => {
                const isCorrect = i === project.quiz.answer;
                const isSelected = selectedQuizIndex === i;
                
                let btnStyle = "bg-white/5 border-white/5";
                if (isSelected) {
                   btnStyle = isCorrect ? "bg-green-600/20 border-green-500 text-green-400" : "bg-red-600/20 border-red-500 text-red-400";
                }

                return (
                  <button 
                    key={i}
                    onClick={() => setSelectedQuizIndex(i)}
                    className={`text-left p-6 rounded-2xl border transition-all text-lg font-medium hover:bg-white/10 ${btnStyle}`}
                  >
                    <span className="text-amber-400/40 mr-4 font-mono font-bold">{String.fromCharCode(65 + i)}</span> 
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;

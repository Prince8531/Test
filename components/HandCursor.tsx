
import React from 'react';
import { HandData } from '../types';
import { COLORS } from '../constants';

interface Props {
  data: HandData | null;
}

const HandCursor: React.FC<Props> = ({ data }) => {
  if (!data) return null;

  const { x, y, isPinching } = data;

  return (
    <div
      className="fixed pointer-events-none z-[9999] rounded-full transition-all duration-75 border-2 flex items-center justify-center"
      style={{
        left: x,
        top: y,
        width: isPinching ? '16px' : '32px',
        height: isPinching ? '16px' : '32px',
        borderColor: isPinching ? '#10b981' : COLORS.royalGold,
        backgroundColor: isPinching ? 'rgba(16, 185, 129, 0.4)' : 'rgba(251, 191, 36, 0.1)',
        transform: 'translate(-50%, -50%)',
        boxShadow: isPinching ? '0 0 20px #10b981' : '0 0 10px rgba(251, 191, 36, 0.5)',
      }}
    >
      {isPinching && (
        <div className="w-1 h-1 bg-white rounded-full animate-ping" />
      )}
    </div>
  );
};

export default HandCursor;

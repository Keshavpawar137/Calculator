
import React from 'react';

interface DisplayProps {
  previousOperand: string;
  operation: string | null;
  currentOperand: string;
}

const Display: React.FC<DisplayProps> = ({ previousOperand, operation, currentOperand }) => {
  return (
    <div className="bg-slate-900/50 p-6 text-right break-words break-all">
      <div className="text-gray-400 text-2xl h-8">
        {previousOperand} {operation}
      </div>
      <div className="text-white text-5xl font-bold h-14" style={{ minHeight: '3.5rem' }}>
        {currentOperand || '0'}
      </div>
    </div>
  );
};

export default Display;


import React from 'react';

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
  operation?: boolean;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ label, onClick, className = '', operation = false }) => {
  const baseClasses = "flex items-center justify-center h-20 text-2xl font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500";
  
  const typeClasses = operation 
    ? "bg-slate-800 text-cyan-400 hover:bg-slate-700" 
    : "bg-slate-800/50 text-white hover:bg-slate-700/70";

  return (
    <button onClick={onClick} className={`${baseClasses} ${typeClasses} ${className}`}>
      {label}
    </button>
  );
};

export default CalculatorButton;

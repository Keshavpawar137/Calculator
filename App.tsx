
import React from 'react';
import Calculator from './components/Calculator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-slate-800 flex items-center justify-center font-sans p-4">
      <div className="w-full max-w-sm">
        <header className="mb-6 text-center">
            <h1 className="text-4xl font-bold text-white tracking-wider">
                Gemini Calculator
            </h1>
            <p className="text-gray-400 mt-2">Powered by React & Tailwind</p>
        </header>
        <Calculator />
      </div>
    </div>
  );
};

export default App;

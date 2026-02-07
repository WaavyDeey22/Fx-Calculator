import React from 'react';
import Masthead from './components/Masthead';
import TradeForm from './components/TradeForm';
import Sidebar from './components/Sidebar';
import Ticker from './components/Ticker';
import { useForexCalculator } from './hooks/useForexCalculator';
import './App.css';

function App() {
  const {
    formData,
    results,
    showResults,
    handleInputChange,
    handleSubmit,
    resetForm
  } = useForexCalculator();

  return (
    <div className="newspaper">
      <Masthead />

      <div className="content">
        <TradeForm
          formData={formData}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          showResults={showResults}
        />

        <Sidebar results={results} />
      </div>

      <Ticker />
    </div>
  );
}

export default App;

import React from 'react';

function TradeForm({ formData, handleInputChange, handleSubmit, showResults }) {
  return (
    <div className="main-column">
      <h2 className="section-header">Trade Parameters</h2>

      <form onSubmit={handleSubmit}>
        <div className="input-field">
          <label className="field-label" htmlFor="tradePair">Trading Instrument</label>
          <select
            id="tradePair"
            name="tradePair"
            value={formData.tradePair}
            onChange={handleInputChange}
          >
            <optgroup label="Currency Pairs">
              <option value="EURUSD">EUR/USD</option>
              <option value="GBPUSD">GBP/USD</option>
              <option value="USDJPY">USD/JPY</option>
              <option value="USDCHF">USD/CHF</option>
              <option value="AUDUSD">AUD/USD</option>
              <option value="NZDUSD">NZD/USD</option>
              <option value="USDCAD">USD/CAD</option>
            </optgroup>
            <optgroup label="Indices">
              <option value="US30">US 30 (Dow Jones)</option>
              <option value="NAS100">NAS 100 (Nasdaq)</option>
              <option value="SPX500">S&P 500</option>
              <option value="UK100">UK 100 (FTSE)</option>
              <option value="GER40">GER 40 (DAX)</option>
            </optgroup>
            <optgroup label="Commodities">
              <option value="XAUUSD">Gold (XAU/USD)</option>
              <option value="XAGUSD">Silver (XAG/USD)</option>
              <option value="USOIL">US Oil (WTI)</option>
              <option value="UKOIL">UK Oil (Brent)</option>
            </optgroup>
          </select>
        </div>

        <div className="input-field">
          <label className="field-label" htmlFor="capital">Account Balance ($)</label>
          <input
            type="number"
            id="capital"
            name="capital"
            placeholder="10,000.00"
            step="0.01"
            max="200000"
            value={formData.capital}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="input-field">
          <label className="field-label" htmlFor="exposure">Risk Amount ($)</label>
          <input
            type="number"
            id="exposure"
            name="exposure"
            placeholder="100.00"
            step="0.01"
            value={formData.exposure}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="input-field">
          <label className="field-label" htmlFor="entryLevel">Entry Level</label>
          <input
            type="number"
            id="entryLevel"
            name="entryLevel"
            placeholder="1.08500"
            step="0.00001"
            value={formData.entryLevel}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="input-field">
          <label className="field-label" htmlFor="stopLevel">Stop Level</label>
          <input
            type="number"
            id="stopLevel"
            name="stopLevel"
            placeholder="1.08000"
            step="0.00001"
            value={formData.stopLevel}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="input-field">
          <label className="field-label" htmlFor="targetLevel">Target Level</label>
          <input
            type="number"
            id="targetLevel"
            name="targetLevel"
            placeholder="1.09500"
            step="0.00001"
            value={formData.targetLevel}
            onChange={handleInputChange}
            required
          />
        </div>

        <button type="submit" className="calculate-btn">Compute Position</button>
      </form>

      {showResults && (
        <div className="results-area">
          <h2 className="section-header">Analysis Results</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-label">Calculated Lot Size</div>
              <div className="stat-value">{formData.lotSize} lots</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TradeForm;

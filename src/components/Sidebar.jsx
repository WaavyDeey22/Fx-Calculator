import React from 'react';

function Sidebar({ results }) {
  return (
    <div className="sidebar">
      <div className="quote-box">
        <div className="quote-label">Recommended Lot</div>
        <div className="quote-value">{results?.lotSize || '—'}</div>
      </div>

      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-label">Risk Capital</div>
          <div className="stat-value down">
            {results ? `$${results.riskCapital}` : '—'}
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-label">Profit Target</div>
          <div className="stat-value up">
            {results ? `$${results.profitTarget}` : '—'}
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-label">R:R Ratio</div>
          <div className="stat-value">
            {results ? `1:${results.rrRatio}` : '—'}
          </div>
        </div>

        <div className="stat-item">
          <div className="stat-label">Per Pip Value</div>
          <div className="stat-value">
            {results ? `$${results.perPipValue}` : '—'}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;

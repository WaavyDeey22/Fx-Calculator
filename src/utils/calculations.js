// Forex calculation utilities

export const getPipSize = (pair) => {
  if (pair.includes('JPY')) return 0.01;
  if (pair === 'XAUUSD') return 0.01;
  if (pair === 'XAGUSD') return 0.001;
  if (['US30', 'NAS100', 'SPX500', 'UK100', 'GER40'].includes(pair)) return 1;
  if (pair.includes('OIL')) return 0.01;
  return 0.0001; // Default for forex pairs
};

export const calculatePosition = (formData) => {
  const { capital, exposure, entryLevel, stopLevel, targetLevel, tradePair } = formData;

  const balance = parseFloat(capital);
  const riskAmt = parseFloat(exposure);
  const entry = parseFloat(entryLevel);
  const sl = parseFloat(stopLevel);
  const tp = parseFloat(targetLevel);

  const pipSize = getPipSize(tradePair);

  // Calculate pips
  const slPips = Math.abs(entry - sl) / pipSize;
  const tpPips = Math.abs(tp - entry) / pipSize;

  // Calculate lot size and profit
  const pipVal = riskAmt / slPips;
  const lot = pipVal / 10;
  const profit = pipVal * tpPips;
  const rr = tpPips / slPips;

  return {
    lotSize: lot.toFixed(2),
    riskCapital: riskAmt.toFixed(2),
    profitTarget: profit.toFixed(2),
    rrRatio: rr.toFixed(2),
    perPipValue: pipVal.toFixed(2)
  };
};
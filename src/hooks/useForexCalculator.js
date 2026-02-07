import { useState } from 'react';
import { calculatePosition } from '../utils/calculations';

export const useForexCalculator = () => {
  const [formData, setFormData] = useState({
    tradePair: 'EURUSD',
    capital: '',
    exposure: '',
    entryLevel: '',
    stopLevel: '',
    targetLevel: ''
  });

  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      const calculatedResults = calculatePosition(formData);
      setResults(calculatedResults);
      setShowResults(true);
    } catch (error) {
      console.error('Calculation error:', error);
      alert('Please check your input values');
    }
  };

  const resetForm = () => {
    setFormData({
      tradePair: 'EURUSD',
      capital: '',
      exposure: '',
      entryLevel: '',
      stopLevel: '',
      targetLevel: ''
    });
    setResults(null);
    setShowResults(false);
  };

  return {
    formData,
    results,
    showResults,
    handleInputChange,
    handleSubmit,
    resetForm
  };
};
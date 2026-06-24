import React, { useState } from 'react';
import './App.css';

function App() {
  const [inputNumber, setInputNumber] = useState('');
  const [result, setResult] = useState(null);

  // Function to check if a number is prime using a loop
  const checkPrime = (num) => {
    if (num <= 1) return false;
    if (num === 2) return true;
    if (num % 2 === 0) return false;

    // Loop to check for divisors from 3 to sqrt(num)
    for (let i = 3; i * i <= num; i += 2) {
      if (num % i === 0) {
        return false;
      }
    }
    return true;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseInt(inputNumber);

    if (isNaN(num)) {
      setResult({
        isPrime: null,
        message: 'Please enter a valid number',
        number: null,
      });
      return;
    }

    const isPrime = checkPrime(num);
    setResult({
      isPrime,
      message: isPrime
        ? `${num} is a PRIME number!`
        : `${num} is NOT a prime number.`,
      number: num,
    });
  };

  // Handle input change
  const handleInputChange = (e) => {
    setInputNumber(e.target.value);
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Prime Number Checker</h1>
        <p className="subtitle">Check if a number is prime</p>

        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <input
              type="number"
              value={inputNumber}
              onChange={handleInputChange}
              placeholder="Enter a number"
              className="input-field"
            />
            <button type="submit" className="submit-btn">
              Check
            </button>
          </div>
        </form>

        {result && (
          <div
            className={`result ${
              result.isPrime === null
                ? 'error'
                : result.isPrime
                ? 'prime'
                : 'not-prime'
            }`}
          >
            <h2>{result.message}</h2>
            {result.number !== null && (
              <p className="result-detail">
                Number checked: <strong>{result.number}</strong>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";

const CounterChallenge = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(0);

  const handleIncrement = () => {
    setCount(count + step);
  };

  const handleDecrement = () => {
    setCount(count - step);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-red-100 to-red-300 p-4">
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 w-full max-w-md text-center">
        
        {/* Title */}
        <h1 className="text-2xl sm:text-3xl font-bold text-red-600 mb-6">
          useState Challenge
        </h1>

        {/* Counter Display */}
        <p className="text-lg sm:text-xl font-medium mb-4">
          Count: <span className="text-red-500 font-bold">{count}</span>
        </p>

        {/* Step Input */}
        <div className="mb-6 flex flex-col sm:flex-row items-center justify-center gap-2">
          <label className="text-base sm:text-lg font-medium">Step:</label>
          <input
            type="number"
            min="0"
            max="100"
            onChange={(e) => setStep(Number(e.target.value))}
            className="border border-gray-300 rounded px-3 py-1 text-center w-20 focus:outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={handleIncrement}
            disabled={count >= 100}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Increment
          </button>
          <button
            onClick={handleDecrement}
            disabled={count <= 0}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Decrement
          </button>
          <button
            onClick={handleReset}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default CounterChallenge;

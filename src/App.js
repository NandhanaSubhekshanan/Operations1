import React, { useState } from "react";
import "./App.css";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("15"); // default value 15
  const [result, setResult] = useState("");

  // Addition
  const handleAdd = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult("Please enter valid numbers");
      return;
    }

    setResult(`Addition: ${numA + numB}`);
  };

  // Subtraction
  const handleSubtract = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult("Please enter valid numbers");
      return;
    }

    setResult(`Subtraction: ${numA - numB}`);
  };

  // Multiplication
  const handleMultiply = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult("Please enter valid numbers");
      return;
    }

    setResult(`Multiplication: ${numA * numB}`);
  };

  // Division
  const handleDivide = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult("Please enter valid numbers");
      return;
    }

    if (numB === 0) {
      setResult("Division by zero error!");
      return;
    }

    setResult(`Division: ${numA / numB}`);
  };

  // Expression Calculation
  const handleCalculateExpression = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (isNaN(numA) || isNaN(numB)) {
      setResult("Please enter valid numbers");
      return;
    }

    if (numA - numB === 0) {
      setResult("Division by zero error!");
      return;
    }

    const expressionResult = ((numA + numB) / (numA - numB)) * (numA + numB);
    setResult(`Expression Result = ${expressionResult}`);
  };

  // Sum of squares of digits
  const handleSumSquare = () => {
    const numA = parseInt(a);
    if (isNaN(numA)) {
      setResult("Enter a valid number for A");
      return;
    }

    const sumSquares = numA
      .toString()
      .split("")
      .map((digit) => parseInt(digit) ** 2)
      .reduce((acc, val) => acc + val, 0);

    setResult(`Sum of squares of digits = ${sumSquares}`);
  };

  // Odd or Even check
  const handleOddEven = () => {
    const numA = parseInt(a);
    if (isNaN(numA)) {
      setResult("Enter a valid number for A");
      return;
    }

    if (numA % 2 === 0) {
      setResult(`${numA} is Even`);
    } else {
      setResult(`${numA} is Odd`);
    }
  };

  return (
    <div className="app">
      <div className="card">
        <h2>ReactJS Calculator</h2>

        <div className="form">
          <input
            type="number"
            placeholder="Enter value of A"
            value={a}
            onChange={(e) => setA(e.target.value)}
          />
          <input
            type="number"
            placeholder="Enter value of B"
            value={b}
            onChange={(e) => setB(e.target.value)}
          />
          <div className="buttons">
              <button onClick={handleAdd}>Addition</button>
              <button onClick={handleSubtract}>Subtraction</button>
              <button onClick={handleMultiply}>Multiplication</button>
              <button onClick={handleDivide}>Division</button>
              <button onClick={handleSumSquare}>MoD_Sum_square</button>
              <button onClick={handleOddEven}>Even_ODD</button>
              <button className="expression-btn" onClick={handleCalculateExpression}>Expression  <br/> (a+b)/(a-b)*(a+b)</button>
          </div>
        </div>

        <div className="result">
          <p>{result}</p>
        </div>
      </div>
    </div>
  );
}

export default App;

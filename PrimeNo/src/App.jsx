import { useState } from 'react';
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


function App() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  function checkPrime() {
    let n = Number(num);

    if (n <= 1) {
      setResult("Not Prime Number");
      return;
    }

    let isPrime = true;

    for (let i = 2; i < n; i++) {
      if (n % i === 0) {
        isPrime = false;
        break;
      }
    }

    setResult(isPrime ? "Prime Number" : "Not Prime Number");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "120px", fontFamily: "Arial" }}>
      <h2>Prime Number Checker</h2>

      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
        style={{
          padding: "8px 10px",
          border: "1px solid #aaa",
          borderRadius: "5px",
          marginRight: "10px"
        }}
      />

      <button
        onClick={checkPrime}
        style={{
          padding: "8px 12px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#4a90e2",
          color: "white",
          cursor: "pointer"
        }}
      >
        Check
      </button>

      <h3 style={{ marginTop: "15px" }}>{result}</h3>
    </div>
  );
}

export default App;
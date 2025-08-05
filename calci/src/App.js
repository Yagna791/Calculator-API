import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');

  const callAPI = (operation) => {
    axios.post(`http://localhost:5000/${operation}`, {
      a: Number(a),
      b: Number(b)
    })
    .then(res => setResult(res.data.result))
    .catch(err => {
      setResult("Error: " + (err.response?.data?.error || err.message));
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>HTTP Calculator</h2>
      <input type="number" value={a} onChange={(e) => setA(e.target.value)} placeholder="Enter A" />
      <input type="number" value={b} onChange={(e) => setB(e.target.value)} placeholder="Enter B" />
      <br /><br />
      <button onClick={() => callAPI("add")}>Add</button>
      <button onClick={() => callAPI("subtract")}>Subtract</button>
      <button onClick={() => callAPI("multiply")}>Multiply</button>
      <button onClick={() => callAPI("divide")}>Divide</button>
      <h3>Result: {result}</h3>
    </div>
  );
}

export default App;

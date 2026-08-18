import { useState } from 'react';
import './App.css';

function BalanceCard(){
  const [balance, setBalance] = useState(0);


  return (
    <div className="balance-card">
      <h2>Current Balance</h2>
      <p>${balance}</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="App">
      <h1>Hello, Giovana Mendoza</h1>
      <p> here is your blooming budget</p>
      <BalanceCard />
    </div>
  );
}
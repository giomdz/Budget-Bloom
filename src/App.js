import { useState } from "react";
import './App.css';


// reusable card that displays the users calculated balance
function BalanceCard({balance}) {
  return (
    <div className="balance-card">
      <h2> Current Balance</h2>
      <p>${balance.toFixed(2)}</p>
    </div>
  )
}

// reusable card for displaying different budget categories
function SummaryCard ({ title, amount, type }) {
  return (
    <div className={`summary-card  ${type}`}>
      <p className="summary-title">{title}</p>
      <h3> ${amount}</h3>
    </div>
  );
}


export default function App() {

  // temporary transaction data
  // later this will be replaced with user created transaction state
  const [transactions, setTransactions] = useState([
    {id: 1, name: "Paycheck", amount: 1500, type: "income" },
    {id: 2, name: "Target", amount: 80, type: "spending" },
    {id: 3, name: "Starbucks", amount: 7, type: "spending" }
    ]);

    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("spending");

    function addTransaction() {
      const newTransaction = {
        id: Date.now(),
        name: name,
        amount: Number(amount),
        type: type
      };
      setTransactions([...transactions, newTransaction]);
    }

  // calculated total income from income transactions
  const income = transactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // calculate total spending from spending transactions
  const spending = transactions
    .filter(transaction => transaction.type === "spending")
    .reduce((total, transaction) => total + transaction.amount, 0);

  // balance is derived from the transaction totals
  const balance = income - spending;
  
  return (    
    <div className="App">
      <h1>Hello, Giovana Mendoza</h1>
      <p> here is your blooming budget</p>

      <BalanceCard balance={balance} />

      <div className="summary-grid">
       <SummaryCard
        title="Income"
        amount={income.toFixed(2)}
        type="income"
        />

        <SummaryCard
        title="Bills"
        amount="0.00"
        type="bills"
        />

        <SummaryCard
        title="Spending"
        amount={spending.toFixed(2)}
        type="spending"

        />
      </div>

    <div className="transaction-form">
  <h2>Add Transaction</h2>

  
  <input
    type="text"
    placeholder="Transaction name"
    value={name}
    onChange={(event) => setName(event.target.value)}
  />

  <input
    type="number"
    placeholder="Amount"
    value={amount}
    onChange={(event) => setAmount(event.target.value)}
  />

  <select
    value = {type}
    onChange={(event) => setType(event.target.value)}
  >
    <option value="spending">Spending</option>
    <option value="income">Income</option>
  </select>

  <button onClick={addTransaction}>
    Add Transaction
  </button>
</div>


    <div className="transactions-section">
      <h2>Recent Transactions</h2>

      <div className="transactions-list">
        {transactions.map(transaction => (
          <div className="transaction-item" key={transaction.id}>
            <span>{transaction.name}</span>

            <span>
              {transaction.type === "income" ? "+" : "-"}$
              {transaction.amount.toFixed(2)}
            </span>
          </div>
        ))}

        </div>
      </div>
    </div>
  );
}
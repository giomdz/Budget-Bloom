
import './App.css';

function BalanceCard({balance}) {
  return (
    <div className="balance-card">
      <h2> Current Balance</h2>
      <p>${balance.toFixed(2)}</p>
    </div>
  )
}
function SummaryCard ({ title, amount, type }) {
  return (
    <div className={`summary-card  ${type}`}>
      <p className="summary-title">{title}</p>
      <h3> ${amount}</h3>
    </div>
  );
}


export default function App() {
  const transactions = [
    { id: 1, name: "Paycheck", amount: 1500, type: "income" },
    { id: 2, name: "Target", amount: 80, type: "spending" },
    { id: 3, name: "Starbucks", amount: 7, type: "spending" }
  ];

  const income = transactions
    .filter(transaction => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);

  const spending = transactions
    .filter(transaction => transaction.type === "spending")
    .reduce((total, transaction) => total + transaction.amount, 0);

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
    </div>
  );
}
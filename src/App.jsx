import { useState, useEffect } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [expenses, setExpenses] = useState(() => {
  const savedExpenses = localStorage.getItem("expenses");
  return savedExpenses ? JSON.parse(savedExpenses) : [];
});
  const total = expenses.reduce(
  (sum, expense) => sum + Number(expense.amount),
  0
);

useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);

  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
  id: Date.now(),
  title,
  amount,
  category,
};

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
    setCategory("");
  };

  return (
  <div className="container">

      <h1>Expense Tracker</h1>

      <input
        type="text"
        placeholder="Expense Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
  type="number"
  placeholder="Amount"
  value={amount}
  onChange={(e) => setAmount(e.target.value)}
/>

<br />
<br />

<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
>
  <option value="">Select Category</option>
  <option value="Food">Food</option>
  <option value="Travel">Travel</option>
  <option value="Shopping">Shopping</option>
  <option value="Other">Other</option>
</select>

<br />
<br />

<button onClick={addExpense}>
  Add Expense
</button>

      <h2>Total: ₹ {total}</h2>

      <hr />

    {expenses.map((expense) => (
  <div key={expense.id} className="expense-card">
    <h3>{expense.title}</h3>
    <p>₹ {expense.amount}</p>
    <p>Category: {expense.category}</p>

    <button
      onClick={() =>
        setExpenses(
          expenses.filter((item) => item.id !== expense.id)
        )
      }
    >
      Delete
    </button>

    <hr />
  </div>
))}
    </div>
  );
}

export default App;
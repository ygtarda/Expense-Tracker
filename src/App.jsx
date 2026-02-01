import { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import "./style.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [dark, setDark] = useState(true);

  // LocalStorage'dan oku
  useEffect(() => {
    const stored = localStorage.getItem("expenses");
    if (stored) {
      setExpenses(JSON.parse(stored));
    }
  }, []);

  // LocalStorage'a yaz
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (index) => {
    setExpenses(expenses.filter((_, i) => i !== index));
  };

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
    return acc;
  }, {});

  return (
    <div className={`container ${dark ? "dark" : "light"}`}>
      <h1>💸 Expense Tracker</h1>

      <button
        onClick={() => setDark(!dark)}
        className="toggle-btn"
      >
        {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      <ExpenseForm onAdd={addExpense} />

      <div className="total">Toplam: {total} ₺</div>

      <ul className="expense-list">
        {expenses.map((e, i) => (
          <li key={i} className="expense-item">
            <div>
              <strong>{e.title}</strong>
              <br />
              <small>{e.category}</small>
            </div>
            <div>
              <span>{e.amount} ₺</span>
              <button onClick={() => deleteExpense(i)}>Sil</button>
            </div>
          </li>
        ))}
      </ul>

      {expenses.length > 0 && (
        <>
          <h3>Kategori Dağılımı</h3>
          {Object.entries(categoryTotals).map(([cat, val]) => (
            <div key={cat} className="category-bar">
              <small>{cat} ({val} ₺)</small>
              <div
                className="bar"
                style={{ width: `${(val / total) * 100}%` }}
              />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

export default App;

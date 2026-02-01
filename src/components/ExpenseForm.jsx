import { useState } from "react";

function ExpenseForm({ onAdd }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Genel");

    const submitHandler = (e) => {
        e.preventDefault();
        if (!title || !amount) return;

        onAdd({
            title,
            amount: Number(amount),
            category,
        });

        setTitle("");
        setAmount("");
        setCategory("Genel");
    };

    return (
        <form onSubmit={submitHandler} className="expense-form">
            <input
                type="text"
                placeholder="Harcama adı"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <input
                type="number"
                placeholder="Tutar (₺)"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option>Genel</option>
                <option>Yemek</option>
                <option>Ulaşım</option>
                <option>Eğlence</option>
                <option>Fatura</option>
            </select>

            <button type="submit">➕ Ekle</button>
        </form>
    );
}

export default ExpenseForm;

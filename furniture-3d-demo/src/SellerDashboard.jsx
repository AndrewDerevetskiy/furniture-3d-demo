import React, { useState } from "react";

export function SellerDashboard() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Товар додано:", { name, price });
    setSubmitted(true);
    setName("");
    setPrice("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Додати товар</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Назва товару"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Ціна"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <button type="submit">Додати</button>
      </form>
      {submitted && <p>Товар успішно додано!</p>}
    </div>
  );
}

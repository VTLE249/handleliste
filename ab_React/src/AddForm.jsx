import { useState } from "react";

export default function AddForm({ addItem }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    
    if (name === "" || quantity === "") {
      setError("må fylle ut både navn og antall.");
      return;
    }

    
    if (Number(quantity) <= 0) {
      setError("Antall må være større enn 0.");
      return;
    }
    addItem(name, Number(quantity));

    
    setName("");
    setQuantity("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Vare"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Antall"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      />

      <button type="submit">Legg til</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default function ShoppingItem({ item, toggleBought, updateQuantity }) {
  return (
    <li>
      <input
        type="checkbox"
        checked={item.bought}
        onChange={() => toggleBought(item.id)}
      />
      <span style={{ textDecoration: item.bought ? "line-through" : "none" }}>
        {item.name}
      </span>
      <input
        type="number"
        value={item.quantity}
        onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
        min="1"
      />
    </li>
  );
}

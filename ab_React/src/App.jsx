import { useState } from "react";
import AddForm from "./AddForm";
import ShoppingList from "./ShoppingList";
import "./App.css"; 

// Jeg har fått litt hjelp fra AI (ChatGPT) for å forstå bruk av state og props,
// og for å hente inspirasjon til komponentstruktur. 
// lenke til chatlogg, https://chatgpt.com/c/6996d731-a85c-8395-9433-a8f2372b9f63


export default function App() {
 
  const [items, setItems] = useState([
    { id: 1, name: "Melk", quantity: 2, bought: true },
    { id: 2, name: "Brød", quantity: 1, bought: false },
  ]);

  
  function addItem(name, quantity) {
    const newItem = {
      id: Date.now(), 
      name,
      quantity,
      bought: false,
    };
    
    setItems([newItem, ...items]);
  }

  
  function toggleBought(id) {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, bought: !item.bought } : item
      )
    );
  }

  
  function updateQuantity(id, quantity) {
    if (quantity < 1) return; 
    setItems(
      items.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  }

  return (
    <>
      <h1>Handleliste</h1>
      <AddForm addItem={addItem} />
      <ShoppingList
        items={items}
        toggleBought={toggleBought}
        updateQuantity={updateQuantity}
      />
    </>
  );
}

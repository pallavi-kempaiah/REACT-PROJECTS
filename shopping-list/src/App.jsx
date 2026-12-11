import { useState, useEffect } from "react";

function List() {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("items");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
  }, [items]);

  function handleAdd() {
    if (item.trim() !== "" && quantity > 0) {
      setItems([
        ...items,
        { item: item.trim(), quantity: Number(quantity), bought: false },
      ]);
      setItem("");
      setQuantity(0);
    }
  }

  function handleUpdate(index) {
    const current = items[index];
    const newItem = window.prompt("Enter the new item name:", current.item);
    if (newItem === null || newItem.trim() === "") return;

    const newQtyInput = window.prompt(
      "Enter the new quantity:",
      current.quantity
    );
    if (newQtyInput === null) return;
    const newQuantity = Number(newQtyInput);
    if (Number.isNaN(newQuantity) || newQuantity < 0) return;

    setItems(
      items.map((it, idx) =>
        idx === index
          ? { ...it, item: newItem.trim(), quantity: newQuantity }
          : it
      )
    );
  }

  function handleToggle(index) {
    setItems(
      items.map((entry, idx) =>
        idx === index ? { ...entry, bought: !entry.bought } : entry
      )
    );
  }

  function handleDelete(indextodelte) {
    setItems(items.filter((_, index) => index !== indextodelte));
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Add item"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />
      <input
        type="number"
        placeholder="quantity"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      />
      <button onClick={handleAdd}>Add Item</button>
      <ul>
        {items.map((it, index) => {
          return (
            <li key={index}>
              <span
                onClick={() => handleToggle(index)}
                style={{
                  textDecoration: it.bought ? "line-through" : "none",
                  cursor: "pointer",
                }}
              >
                {it.item} (x{it.quantity})
              </span>
              <button onClick={() => handleUpdate(index)}>update</button>
              <button onClick={() => handleDelete(index)}>delete</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Shop() {
  return (
    <div>
      <List />
    </div>
  );
}
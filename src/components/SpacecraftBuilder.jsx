import { useState } from "react";
import styles from "./SpacecraftBuilder.module.css";
import ItemForm from "./ItemForm.jsx";
import InventoryDisplay from "./InventoryDisplay.jsx";

export default function SpacecraftBuilder() {
  const [inventory, setInventory] = useState([]);

  function addItem(item) {
    setInventory((prev) => [...prev, item]);
  }

  function deleteItem(id) {
    setInventory((prev) => prev.filter((it) => it.id !== id));
  }

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <h1>Spacecraft Builder</h1>
      </header>

      <section className={styles.panel}>
        <h2>Add an Item to the Inventory</h2>
        <ItemForm onAdd={addItem} />
      </section>

      <section className={styles.panel}>
        <h2>Inventory</h2>
        <InventoryDisplay items={inventory} onDelete={deleteItem} />
      </section>
    </div>
  );
}

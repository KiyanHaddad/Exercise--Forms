import styles from "./InventoryDisplay.module.css";
import ItemCard from "./ItemCard.jsx";
import ItemAction from "./ItemAction.jsx";

export default function InventoryDisplay({ items, onDelete }) {
  if (items.length === 0) {
    return <p className={styles.muted}>No items yet. Add something above.</p>;
  }

  return (
    <ul className={styles.list}>
      {items.map((it) => (
        <li key={it.id} className={styles.row}>
          <ItemCard name={it.name} quantity={it.quantity} purpose={it.purpose} />
          <ItemAction onDeleteItem={() => onDelete(it.id)} />
        </li>
      ))}
    </ul>
  );
}

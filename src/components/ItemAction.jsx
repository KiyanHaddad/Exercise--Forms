import styles from "./ItemAction.module.css";

export default function ItemAction({ onDeleteItem }) {
  return (
    <button className={styles.button} onClick={onDeleteItem} aria-label="Delete item">
      Delete
    </button>
  );
}

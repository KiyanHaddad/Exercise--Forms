import styles from "./ItemCard.module.css";

export default function ItemCard({ name, quantity, purpose }) {
  return (
    <article className={styles.card} aria-label={`${name} item`}>
      <div className={styles.title}>{name}</div>
      <div className={styles.meta}>
        <span>Qty: {quantity}</span>
        <span>•</span>
        <span>{purpose}</span>
      </div>
    </article>
  );
}

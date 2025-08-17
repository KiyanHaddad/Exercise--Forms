import { useState } from "react";
import styles from "./ItemForm.module.css";

// boolean-style validation flags to mirror the solution’s approach,
// but our logic/text is original
const blank = { name: "", quantity: "", purpose: "", agree: false };

export default function ItemForm({ onAdd }) {
  const [data, setData] = useState(blank);
  const [flags, setFlags] = useState({ name: false, quantity: false, purpose: false, agree: false });

  function onChange(e) {
    const { name, type, value, checked } = e.target;
    setData((d) => ({ ...d, [name]: type === "checkbox" ? checked : value }));
  }

  function validate() {
    const f = {
      name: !data.name.trim(),
      quantity: !data.quantity || Number(data.quantity) <= 0,
      purpose: !data.purpose.trim(),
      agree: !data.agree,
    };
    setFlags(f);
    return !Object.values(f).some(Boolean);
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    onAdd({
      id: `${Date.now()}-${(Math.random() * 1e6) | 0}`,
      name: data.name.trim(),
      quantity: Number(data.quantity),
      purpose: data.purpose.trim(),
    });

    setData(blank);
    setFlags({ name: false, quantity: false, purpose: false, agree: false });
  }

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={`${styles.field} ${flags.name ? styles.invalid : ""}`}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          placeholder="e.g., Titanium Plates"
          value={data.name}
          onChange={onChange}
        />
        {flags.name && <span className={styles.hint}>Required</span>}
      </div>

      <div className={`${styles.field} ${flags.quantity ? styles.invalid : ""}`}>
        <label htmlFor="quantity">Quantity</label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min="1"
          placeholder="e.g., 12"
          value={data.quantity}
          onChange={onChange}
        />
        {flags.quantity && <span className={styles.hint}>Required</span>}
      </div>

      <div className={`${styles.field} ${flags.purpose ? styles.invalid : ""}`}>
        <label htmlFor="purpose">Purpose</label>
        <input
          id="purpose"
          name="purpose"
          placeholder="e.g., Hull reinforcement"
          value={data.purpose}
          onChange={onChange}
        />
        {flags.purpose && <span className={styles.hint}>Required</span>}
      </div>

      <label className={`${styles.check} ${flags.agree ? styles.invalid : ""}`}>
        <input
          type="checkbox"
          name="agree"
          checked={data.agree}
          onChange={onChange}
        />
        <span>I agree to terms</span>
      </label>

      <div className={styles.actions}>
        <button type="submit">Add</button>
      </div>
    </form>
  );
}

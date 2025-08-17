import styles from "./App.module.css";
import SpacecraftBuilder from "./components/SpacecraftBuilder.jsx";

export default function App() {
  return (
    <div className={styles.shell}>
      <SpacecraftBuilder />
    </div>
  );
}

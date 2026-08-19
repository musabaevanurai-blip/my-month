import styles from "./StatCard.module.css";

function StatCard({
  icon,
  label,
  value,
}) {
  return (
    <article className={styles.card}>
      <div className={styles.icon}>
        {icon}
      </div>

      <strong className={styles.value}>
        {value}
      </strong>

      <span className={styles.label}>
        {label}
      </span>
    </article>
  );
}

export default StatCard;
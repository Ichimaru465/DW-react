import styles from '../styles/MetricCard.module.css';

/**
 * @param {Object} props
 * @param {string} props.title - Título de la tarjeta.
 * @param {React.ReactNode} props.children - Contenido personalizado.
 */
const MetricCard = ({ title, children }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};

export default MetricCard;
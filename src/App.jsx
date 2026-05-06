import MetricCard from './components/MetricCard';
import styles from './styles/App.module.css';

function App() {
  const metrics = [
    { id: 1, label: "Balance Total", val: "$45,200", trend: "+12%", col: "#3fb950" },
    { id: 2, label: "Gastos", val: "$12,300", trend: "-5%", col: "#f85149" },
    { id: 3, label: "Inversiones", val: "$8,900", trend: "+18%", col: "#3fb950" },
    { id: 4, label: "Ahorro", val: "$5,400", trend: "+2%", col: "#00d4ff" }
  ];

  const chartData = [60, 80, 45, 90, 55, 70, 85]; // Alturas para el gráfico

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <h1>Nexus Dashboard</h1>
      </header>

      <div className={styles.mainGrid}>
        {/* Sección de Tarjetas Rápidas */}
        <div className={styles.metricsGrid}>
          {metrics.map(m => (
            <MetricCard key={m.id} title={m.label}>
              <div className={styles.val}>{m.val}</div>
              <div style={{ color: m.col, fontSize: '0.85rem', fontWeight: 'bold' }}>{m.trend}</div>
            </MetricCard>
          ))}
        </div>

        {/* Sección del Gráfico (Paso 3: Composición compleja) */}
        <div className={styles.chartSection}>
          <MetricCard title="Actividad Semanal (Rendimiento)">
            <div className={styles.chartContainer}>
              {chartData.map((height, i) => (
                <div 
                  key={i} 
                  className={styles.bar} 
                  style={{ height: `${height}%` }}
                >
                  <span className={styles.tooltip}>Día {i+1}</span>
                </div>
              ))}
            </div>
          </MetricCard>
        </div>
      </div>
    </main>
  );
}

export default App;
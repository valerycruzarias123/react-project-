import BeautifulForm from './components/BeautifulForm';
import PhysicsBox from './components/PhysicsBox';

function App() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '4rem',
      flexWrap: 'wrap',
      minHeight: '100vh',
      padding: '2rem'
    }}>
      <div style={{ textAlign: 'center', width: '100%', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: 700, textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
          Proyecto <span style={{ color: 'var(--primary)' }}>Gravedad</span>
        </h1>
      </div>
      <BeautifulForm />
      <PhysicsBox />
    </div>
  );
}

export default App;

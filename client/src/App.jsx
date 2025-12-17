import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState('Ładowanie...')
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:5000')
      .then(res => {
        if (!res.ok) throw new Error('Błąd serwera')
        return res.json()
      })
      .then(data => {
        setCount(data.visits)
        setError(null)
      })
      .catch(err => {
        console.error("Błąd połączenia:", err)
        setError(err.message)
        setCount(0)
      })
  }, [])

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh', 
    width: '100vw',     
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#242424',
    color: 'white'
  }

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: '3rem', marginBottom: '50px' }}>
        Docker Demo 🐳
      </h1>
      
      <div style={{ 
        padding: '40px', 
        // Zmieniamy ramkę na kolor Dockera (jasny niebieski)
        border: '3px solid #0db7ed', 
        borderRadius: '15px',
        textAlign: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.05)', // Lekko przezroczyste tło
        backdropFilter: 'blur(5px)' // Rozmycie tła za boxem (efekt szkła)
      }}>
        <h2>Liczba odwiedzin:</h2>
        
        {error ? (
          <p style={{ color: '#ff6b6b', fontWeight: 'bold' }}>
            Błąd: {error} <br/>
            <small>(Sprawdź konsolę F12)</small>
          </p>
        ) : (
          <p style={{ fontSize: '4rem', margin: '10px 0', fontWeight: 'bold' }}>
            {count}
          </p>
        )}

        <p style={{ opacity: 0.7, marginTop: '20px' }}>
          Dane z Redis - Node.js - React
        </p>
      </div>
    </div>
  )
}

export default App
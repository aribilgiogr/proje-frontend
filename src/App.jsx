import { useState, useEffect } from 'react'

function App() {
  const [message, setMessage] = useState('Yükleniyor...')

  useEffect(() => {
    fetch('http://localhost:8000/api/hello/')
      .then(response => response.json())
      .then(data => setMessage(data.message))
      .catch(error => {
        console.error("API Hatası:", error)
        setMessage("Veri çekilemedi.")
      })
  }, [])

  return (
    <div>
      <h1>React UI</h1>
      <p>Backend'den gelen mesaj: <strong>{message}</strong></p>
    </div>
  )
}

export default App
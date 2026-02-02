import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('')

  return (
    <div className="login-container">
      <div className="content-wrapper">
        {/* Logo Section */}
        <img src="/logo.png" alt="Last Hug Logo" className="main-logo" />

        {/* Input Section */}
        <div className="input-group">
          <label htmlFor="customerName">Customer Name</label>
          <input 
            type="text" 
            id="customerName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
      </div>

      {/* Footer Button */}
      <footer className="footer">
        <button className="proceed-btn" onClick={() => alert(`Hello, ${name}!`)}>
          Proceed <span className="arrow">❯</span>
        </button>
      </footer>
    </div>
  )
}

export default App
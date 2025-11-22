import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Заглушки сторінок (щоб код працював)
const LoginPage = () => <h2>Login Page</h2>;
const TracksPage = () => <h2>Tracks & Player</h2>;
const UploadPage = () => <h2>DJ Upload Panel</h2>;

function App() {
  return (
    <Router>
      <div>
        <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Radio</Link>
          <Link to="/upload" style={{ marginRight: '10px' }}>Upload (DJ)</Link>
          <Link to="/login">Login</Link>
        </nav>

        <div style={{ padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<TracksPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/upload" element={<UploadPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App
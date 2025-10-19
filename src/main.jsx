import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Loggin from './pages/loggin.jsx'
import NewApp from './newApp.jsx'
import Signup from './pages/Signup.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Loggin/>} />
        <Route path="/home" element={<NewApp />} />
        <Route path="/signup" element={<Signup />}/>
      </Routes>
    </Router>
  </StrictMode>,
)

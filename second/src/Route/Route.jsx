// App.jsx or your main router file
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AI from './pages/AI';
import Airesearchassistance from './pages/Airesearchassistance';

function App() {
  return (
    <Router>
      <Routes>
        {/* Your existing routes */}
        <Route path="/ai-assistant" element={<AI />} />
        <Route path="/ai-research-assistance" element={<Airesearchassistance />} />
        {/* Add other routes here */}
      </Routes>
    </Router>
  );
}

export default App;
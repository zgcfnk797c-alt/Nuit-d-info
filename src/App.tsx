import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import QCM from './pages/QCM';
import Results from './pages/Results';
import ExerciseDetail from './pages/ExerciseDetail';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/qcm" element={<QCM />} />
        <Route path="/results" element={<Results />} />
        <Route path="/exercise/:id" element={<ExerciseDetail />} />
      </Routes>
    </Router>
  );
}

export default App;

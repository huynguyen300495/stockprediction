import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { PredictionDetail } from './pages/PredictionDetail';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen text-white">
          <div className="relative">
            <Header />
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/prediction/:id" element={<PredictionDetail />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

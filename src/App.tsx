import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppLayout from './components/AppLayout';
import DashboardPage from './pages/DashboardPage';
import NewSimulationPage from './pages/NewSimulationPage';
import NotFoundPage from './pages/NotFoundPage';
import SimulationsPage from './pages/SimulationsPage';
import VehiclesPage from './pages/VehiclesPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="simular" element={<NewSimulationPage />} />
          <Route path="historico" element={<SimulationsPage />} />
          <Route path="veiculos" element={<VehiclesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

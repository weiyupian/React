import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrdersPage } from './pages/OrdersPage';
import { TrackPage } from './pages/TrackPage';
import './App.css'
import { NotfoundPage } from './pages/NotfoundPage';

function App() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path='checkout' element={<CheckoutPage />} />
      <Route path='orders' element={<OrdersPage />} />
      <Route path='tracking' element={<TrackPage />} />
      <Route path='*' element={<NotfoundPage />} />
    </Routes>
  );
}

export default App

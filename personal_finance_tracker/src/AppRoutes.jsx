import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AddPage from './pages/AddPage.jsx';
import EditPage from './pages/EditPage.jsx';
import DeletePage from './pages/DeletePage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Home from './App.jsx';

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddPage />} />
        <Route path=":id/edit" element={<EditPage />} />
        <Route path=":id/delete" element={<DeletePage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

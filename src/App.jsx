import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SpaProvider } from './context/SpaContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import WishlistPage from './pages/WishlistPage';
import AdminPage from './pages/AdminPage';
import CreateAdPage from './pages/CreateAdPage';
import './App.css';

function App() {
    return (
        <SpaProvider>
            <BrowserRouter>
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/wishlist" element={<WishlistPage />} />
                        <Route path="/admin" element={<AdminPage />} />
                        <Route path="/admin/create" element={<CreateAdPage />} />
                        <Route path="/admin/edit/:id" element={<CreateAdPage />} />
                    </Routes>
                </main>
                <Footer />
            </BrowserRouter>
        </SpaProvider>
    );
}

export default App;

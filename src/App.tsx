import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/admin/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Statistics from './components/Statistics';
import Partners from './components/Partners';
import WhyVisit from './components/WhyVisit';
import Categories from './components/Categories';
import About from './components/About';
import Exhibitors from './components/Exhibitors';
import Awards from './components/Awards';
import Footer from './components/Footer';
import Register from './pages/Register';
import VendorRegistration from './pages/VendorRegistration';
import AwardRegistration from './pages/AwardRegistration';
import AcademicShowcaseRegistration from './pages/AcademicShowcaseRegistration';
import VIPVisitorRegistration from './pages/VIPVisitorRegistration';
import Login from './pages/Login';
import Dashboard from './pages/admin/Dashboard';
import SalesDashboard from './pages/sales/SalesDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import StallBookingsDashboard from './pages/admin/StallBookingsDashboard';
import StaffLogin from './pages/StaffLogin';
import UserDashboard from './pages/UserDashboard';
import ExpoLayout from './components/ExpoLayout';

function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Statistics />
      <Exhibitors />
      <ExpoLayout />
      <Awards />
      <Partners />
      <WhyVisit />
      <Categories />
    </>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Toaster position="top-right" />
        <Routes>
          {/* Public routes with navbar and footer */}
          <Route path="/" element={
            <div className="min-h-screen">
              <Navbar />
              <main>
                <HomePage />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/register" element={
            <div className="min-h-screen">
              <Navbar />
              <main>
                <Register />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/register/vendor" element={
            <div className="min-h-screen">
              <Navbar />
              <main>
                <VendorRegistration />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/register/award" element={
            <div className="min-h-screen">
              <Navbar />
              <main>
                <AwardRegistration />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/register/academic-showcase" element={
            <div className="min-h-screen">
              <Navbar />
              <main>
                <AcademicShowcaseRegistration />
              </main>
              <Footer />
            </div>
          } />
          <Route path="/register/vip-visitor" element={
            <div className="min-h-screen">
              <Navbar />
              <main>
                <VIPVisitorRegistration />
              </main>
              <Footer />
            </div>
          } />
          
          {/* Auth routes - no navbar/footer */}
          <Route path="/login" element={<Login />} />
          <Route path="/staff-login" element={<StaffLogin />} />
          
          {/* User Dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          } />
          
          {/* Sales Dashboard */}
          <Route path="/sales/dashboard" element={
            <ProtectedRoute>
              <SalesDashboard />
            </ProtectedRoute>
          } />
          
          {/* Admin Dashboard */}
          <Route path="/admin/dashboard" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          {/* Legacy admin routes */}
          <Route path="/admin" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/sales" element={
            <ProtectedRoute>
              <SalesDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/stall-bookings" element={
            <ProtectedRoute>
              <StallBookingsDashboard />
            </ProtectedRoute>
          } />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App; 
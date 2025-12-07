import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { Signal, ArrowRight, Wifi, BarChart2, Shield, Menu, X, LogIn, UserPlus, ShoppingCart, Users } from 'lucide-react';
import { Toaster } from 'react-hot-toast';
import HomePage from './components/HomePage';
import LeadForm from './components/LeadForm';
import BlogPage from './components/BlogPage';
import StorePage from './components/StorePage';
import InvestmentPage from './components/InvestmentPage';
import WorkWithUsPage from './components/WorkWithUsPage';
import ThankYouPage from './components/ThankYouPage';
import SignUpPage from './components/SignUpPage';
import LoginPage from './components/LoginPage';
import VerifyEmailPage from './components/VerifyEmailPage';
import AuthCallback from './components/AuthCallback';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import DocsPage from './components/DocsPage';

function App() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleDeployClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // Redirect to JotForm for Location Partners
    window.open('https://form.jotform.com/251408977316161', '_blank');
  };

  const handleWorkWithUsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/work-with-us');
  };

  const handleCoverageClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('coverage-map');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#coverage-map');
    }
  };

  const navItems = [
    { name: 'Coverage Map', href: '#coverage-map', onClick: handleCoverageClick },
    { name: 'Store', href: '/store', isRoute: true },
    { name: 'Investment Opportunities', href: '/investment', isRoute: true },
    // Hidden during development: Blog, Sign Up, Login
    // { name: 'Blog', href: '/blog', isRoute: true },
    { name: 'Info', href: '/docs', isRoute: true }
  ];

  // Development access - check for dev query parameter
  const isDev = new URLSearchParams(location.search).has('dev');

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Only show navigation on public pages */}
      {!location.pathname.includes('/admin') && !location.pathname.includes('/dashboard') && (
        <nav className="bg-[#1a1a1a] border-b border-[#2a2a2a] sticky top-0 z-50">
          <div className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <Link to="/" className="flex items-center space-x-2">
                <Signal className="h-6 w-6 text-blue-500" />
                <span className="font-semibold">SkyYield</span>
              </Link>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {navItems.map((item) => (
                  item.isRoute ? (
                    <Link key={item.name} to={item.href} className="text-gray-400 hover:text-white">
                      {item.name}
                    </Link>
                  ) : (
                    <a 
                      key={item.name} 
                      href={item.href} 
                      onClick={item.onClick}
                      className="text-gray-400 hover:text-white"
                    >
                      {item.name}
                    </a>
                  )
                ))}
                
                {/* Development Links - Only show with ?dev parameter */}
                {isDev && (
                  <>
                    <Link to="/blog" className="text-orange-400 hover:text-orange-300 text-sm">
                      [DEV] Blog
                    </Link>
                    <Link to="/signup" className="text-orange-400 hover:text-orange-300 flex items-center text-sm">
                      <UserPlus className="h-4 w-4 mr-1" />
                      [DEV] Sign Up
                    </Link>
                    <Link to="/login" className="text-orange-400 hover:text-orange-300 flex items-center text-sm">
                      <LogIn className="h-4 w-4 mr-1" />
                      [DEV] Login
                    </Link>
                  </>
                )}
                
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleWorkWithUsClick}
                    className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center"
                  >
                    <Users className="h-4 w-4 mr-1" />
                    Work with Us!
                  </button>
                  <button
                    onClick={handleDeployClick}
                    className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                  >
                    Deploy Your Hotspot Now!
                  </button>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button className="md:hidden" onClick={() => setShowMobileMenu(!showMobileMenu)}>
                {showMobileMenu ? <X /> : <Menu />}
              </button>
            </div>

            {/* Mobile Navigation */}
            {showMobileMenu && (
              <div className="md:hidden pt-4 pb-3 border-t border-[#2a2a2a] mt-4">
                {navItems.map((item) => (
                  item.isRoute ? (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="block py-2 text-gray-400 hover:text-white"
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={item.onClick}
                      className="block py-2 text-gray-400 hover:text-white"
                    >
                      {item.name}
                    </a>
                  )
                ))}
                
                {/* Development Links - Mobile */}
                {isDev && (
                  <>
                    <Link
                      to="/blog"
                      className="block py-2 text-orange-400 hover:text-orange-300 text-sm"
                    >
                      [DEV] Blog
                    </Link>
                    <Link
                      to="/signup"
                      className="block py-2 text-orange-400 hover:text-orange-300 text-sm"
                    >
                      [DEV] Sign Up
                    </Link>
                    <Link
                      to="/login"
                      className="block py-2 text-orange-400 hover:text-orange-300 text-sm"
                    >
                      [DEV] Login
                    </Link>
                  </>
                )}
                
                <button
                  onClick={handleWorkWithUsClick}
                  className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg mt-4 text-center flex items-center justify-center"
                >
                  <Users className="h-4 w-4 mr-1" />
                  Work with Us!
                </button>
                <button
                  onClick={handleDeployClick}
                  className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg mt-2 text-center"
                >
                  Deploy Your Hotspot Now!
                </button>
              </div>
            )}
          </div>
        </nav>
      )}

      {/* Development Access Notice */}
      {isDev && (
        <div className="bg-orange-500/10 border-b border-orange-500/20 px-6 py-2">
          <div className="container mx-auto">
            <p className="text-orange-400 text-sm text-center">
              🔧 Development Mode Active - Hidden links are visible
            </p>
          </div>
        </div>
      )}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/investment" element={<InvestmentPage />} />
        <Route path="/work-with-us" element={<WorkWithUsPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/thank-you" element={<ThankYouPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        <Route 
          path="/dashboard/*" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/*" 
          element={
            <ProtectedRoute requireAdmin>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>

      <Toaster position="bottom-right" />
    </div>
  );
}

export default App;
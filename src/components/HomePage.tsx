import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Wifi, BarChart2, Shield, Users } from 'lucide-react';
import CoverageMap from './CoverageMap';

function HomePage() {
  const navigate = useNavigate();

  const handleDeployClick = () => {
    // Redirect to JotForm for Location Partners
    window.open('https://form.jotform.com/251408977316161', '_blank');
  };

  const handleWorkWithUsClick = () => {
    navigate('/work-with-us');
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-6">
              Power The People's{' '}
              <span className="block">Network</span>
              <span className="text-blue-500 block mt-2">Earn USD</span>
            </h1>
            <p className="text-gray-400 text-lg mb-8">
              Deploy 6G hotspots and earn rewards for providing coverage to the world's first decentralized wireless network.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleDeployClick}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg flex items-center justify-center"
              >
                Deploy Your Hotspot Now!
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={handleWorkWithUsClick}
                className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg flex items-center justify-center"
              >
                <Users className="mr-2 h-5 w-5" />
                Work with Us!
              </button>
            </div>
          </div>
          <div className="bg-[#1a1a1a] rounded-lg p-6">
            <img 
              src="https://images.unsplash.com/photo-1526666923127-b2970f64b422?auto=format&fit=crop&q=80"
              alt="6G Network Coverage"
              className="rounded-lg w-full"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose SkyYield?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <Wifi className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Expand Coverage</h3>
            <p className="text-gray-400">
              Help build the future of decentralized wireless networks while earning passive income.
            </p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <BarChart2 className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Earn Rewards</h3>
            <p className="text-gray-400">
              Get rewarded in USD for providing network coverage.
            </p>
          </div>
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <Shield className="h-12 w-12 text-purple-500 mb-4" />
            <h3 className="text-xl font-semibold mb-3">Secure & Reliable</h3>
            <p className="text-gray-400">
              Built on blockchain technology ensuring transparency and security.
            </p>
          </div>
        </div>
      </section>

      {/* Coverage Map */}
      <section id="coverage-map" className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-4">Network Coverage</h2>
        <p className="text-gray-400 text-center mb-8">View our growing network of hotspots across the globe</p>
        <div className="h-[500px] bg-[#1a1a1a] rounded-lg overflow-hidden">
          <CoverageMap />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-16">
        <div className="bg-[#1a1a1a] rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Join the network of providers earning rewards for expanding 6G coverage, or partner with us to grow the ecosystem.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleDeployClick}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg inline-flex items-center justify-center"
            >
              Deploy Your Hotspot Now!
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            <button 
              onClick={handleWorkWithUsClick}
              className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg inline-flex items-center justify-center"
            >
              <Users className="mr-2 h-5 w-5" />
              Work with Us!
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
import React, { useState } from 'react';
import { TrendingUp, Bell, CheckCircle, DollarSign, Users, BarChart3, Clock } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { supabase } from '../lib/supabase';

function InvestmentPage() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // In development mode, simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In production, you would save to a newsletter/waitlist table
      // const { error } = await supabase
      //   .from('investment_waitlist')
      //   .insert([{ email, created_at: new Date().toISOString() }]);
      
      // if (error) throw error;

      setIsSubscribed(true);
      toast.success('Successfully signed up for investment updates!');
    } catch (error) {
      console.error('Error signing up:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-6 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="flex items-center justify-center mb-6">
          <TrendingUp className="h-16 w-16 text-blue-500" />
        </div>
        <h1 className="text-4xl font-bold mb-6">Investment Opportunities</h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          Decentralized access to wireless infrastructure investments through innovative fractionalization technology
        </p>
      </div>

      {/* Coming Soon Banner */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-8 mb-12 text-center border border-blue-500/20">
        <h2 className="text-3xl font-bold mb-4 text-blue-400">
          Fractionalization Investment Opportunities Coming Soon!
        </h2>
        <p className="text-lg text-gray-300 mb-6">
          Be among the first to invest in fractional ownership of high-performing wireless infrastructure assets
        </p>
        <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 rounded-full mb-4">
          <Bell className="h-5 w-5 text-blue-400 mr-2" />
          <span className="text-blue-400 font-medium">Early Access Program</span>
        </div>
        <div className="flex items-center justify-center">
          <Clock className="h-5 w-5 text-yellow-500 mr-2" />
          <span className="text-yellow-500 font-medium">Expected Launch: Q3 2025</span>
        </div>
      </div>

      {/* Features Preview */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <DollarSign className="h-12 w-12 text-green-500 mb-4" />
          <h3 className="text-xl font-semibold mb-3">Fractional Ownership</h3>
          <p className="text-gray-400">
            Invest in high-value wireless infrastructure with lower capital requirements through tokenized fractional ownership
          </p>
        </div>
        
        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <BarChart3 className="h-12 w-12 text-blue-500 mb-4" />
          <h3 className="text-xl font-semibold mb-3">Performance Analytics</h3>
          <p className="text-gray-400">
            Access detailed performance metrics and earnings data for each investment opportunity
          </p>
        </div>
        
        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <Users className="h-12 w-12 text-purple-500 mb-4" />
          <h3 className="text-xl font-semibold mb-3">Community Driven</h3>
          <p className="text-gray-400">
            Join a community of investors building the future of decentralized wireless infrastructure
          </p>
        </div>
      </div>

      {/* Email Signup */}
      <div className="bg-[#1a1a1a] rounded-lg p-8 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
          <p className="text-gray-400">
            Sign up to receive notifications about investment opportunities, platform updates, and early access invitations
          </p>
        </div>

        {isSubscribed ? (
          <div className="text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h4 className="text-xl font-semibold mb-2">You're all set!</h4>
            <p className="text-gray-400">
              We'll notify you as soon as investment opportunities become available.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Enter your email address"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg flex items-center justify-center ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isSubmitting ? (
                'Signing Up...'
              ) : (
                <>
                  <Bell className="h-5 w-5 mr-2" />
                  Sign Up for Updates
                </>
              )}
            </button>
          </form>
        )}

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-16 text-center">
        <h3 className="text-2xl font-bold mb-6">Why Invest in Wireless Infrastructure?</h3>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h4 className="text-lg font-semibold mb-3 text-blue-400">Growing Market</h4>
            <p className="text-gray-400">
              The global wireless infrastructure market is projected to reach $200+ billion by 2028, driven by 6G deployment and IoT expansion
            </p>
          </div>
          
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <h4 className="text-lg font-semibold mb-3 text-green-400">Passive Income</h4>
            <p className="text-gray-400">
              Generate consistent returns through revenue sharing from high-performing wireless infrastructure assets
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvestmentPage;
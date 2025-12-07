import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';
import { supabase } from '../lib/supabase';
import DeploymentForm from './DeploymentForm';
import LocationSelector from './LocationSelector';

// Development configuration
const DEV_MODE = true;

function LeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    location: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeploymentForm, setShowDeploymentForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // In development mode, skip the actual API call
      if (DEV_MODE) {
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
        setShowDeploymentForm(true);
        return;
      }

      // Only attempt Supabase insert if we have a URL configured
      if (import.meta.env.VITE_SUPABASE_URL) {
        const { error } = await supabase
          .from('leads')
          .insert([formData]);

        if (error) throw error;
      }

      setShowDeploymentForm(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (showDeploymentForm) {
    return <DeploymentForm 
      initialData={formData} 
      onBack={() => setShowDeploymentForm(false)} 
    />;
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="bg-[#1a1a1a] p-6 rounded-lg max-w-md">
        <div className="mb-4">
          <label htmlFor="name" className="block text-sm text-gray-400 mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500 text-white"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm text-gray-400 mb-1">
            Email
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500 text-white"
            required
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-sm text-gray-400 mb-1">
            Location
          </label>
          <LocationSelector
            onChange={(location) => setFormData({ ...formData, location })}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center ${
            isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Submitting...' : 'Continue to Deployment Details'}
          <Send className="ml-2 h-4 w-4" />
        </button>
      </form>
      <Toaster position="bottom-right" />
    </>
  );
}

export default LeadForm;
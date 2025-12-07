import React, { useState } from 'react';
import { ArrowLeft, Send, MapPin, Wifi, Building2, Phone } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { supabase } from '../lib/supabase';
import { useNavigate } from 'react-router-dom';

type DeploymentFormProps = {
  initialData: {
    name: string;
    email: string;
    location: string;
  };
  onBack: () => void;
};

function DeploymentForm({ initialData, onBack }: DeploymentFormProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    ...initialData,
    phone_number: '',
    property_type: '',
    installation_type: '',
    internet_speed: '',
    roof_access: false,
    preferred_date: '',
    notes: '',
    preferred_contact: 'email'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmailNotification = async (data: typeof formData) => {
    try {
      const { error } = await supabase.functions.invoke('send-deployment-notification', {
        body: {
          to: 'smc92589@gmail.com',
          subject: 'New Deployment Request',
          data: {
            name: data.name,
            email: data.email,
            location: data.location,
            phoneNumber: data.phone_number,
            propertyType: data.property_type,
            installationType: data.installation_type,
            internetSpeed: data.internet_speed,
            preferredDate: data.preferred_date,
            preferredContact: data.preferred_contact,
            notes: data.notes
          }
        }
      });

      if (error) throw error;
    } catch (error) {
      console.error('Error sending email notification:', error);
      // Don't show error to user since the form submission was successful
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { error } = await supabase
        .from('deployment_requests')
        .insert([{
          ...formData,
          status: 'pending',
          lead_id: null
        }]);

      if (error) throw error;

      // Send email notification
      await sendEmailNotification(formData);

      // Navigate to thank you page
      navigate('/thank-you');
    } catch (error) {
      console.error('Error submitting deployment form:', error);
      toast.error('Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#1a1a1a] p-6 rounded-lg max-w-2xl mx-auto">
      <div className="mb-6">
        <button
          type="button"
          onClick={onBack}
          className="text-gray-400 hover:text-white flex items-center"
        >
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back
        </button>
      </div>

      <h2 className="text-2xl font-bold mb-6">Deployment Details</h2>

      {/* Contact Information */}
      <div className="space-y-4 mb-8">
        <div>
          <label htmlFor="phone" className="block text-sm text-gray-400 mb-1">
            Phone Number
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="tel"
              id="phone"
              value={formData.phone_number}
              onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
              className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">
            Preferred Contact Method
          </label>
          <div className="flex gap-4">
            <label className="flex items-center">
              <input
                type="radio"
                name="preferred_contact"
                value="email"
                checked={formData.preferred_contact === 'email'}
                onChange={(e) => setFormData({ ...formData, preferred_contact: e.target.value })}
                className="mr-2"
              />
              Email
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="preferred_contact"
                value="phone"
                checked={formData.preferred_contact === 'phone'}
                onChange={(e) => setFormData({ ...formData, preferred_contact: e.target.value })}
                className="mr-2"
              />
              Phone
            </label>
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="space-y-4 mb-8">
        <div>
          <label htmlFor="property_type" className="block text-sm text-gray-400 mb-1">
            Property Type
          </label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              id="property_type"
              value={formData.property_type}
              onChange={(e) => setFormData({ ...formData, property_type: e.target.value })}
              className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Select property type</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="installation_type" className="block text-sm text-gray-400 mb-1">
            Installation Type
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              id="installation_type"
              value={formData.installation_type}
              onChange={(e) => setFormData({ ...formData, installation_type: e.target.value })}
              className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Select installation type</option>
              <option value="indoor">Indoor</option>
              <option value="outdoor">Outdoor</option>
              <option value="rooftop">Rooftop</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="internet_speed" className="block text-sm text-gray-400 mb-1">
            Current Internet Speed
          </label>
          <div className="relative">
            <Wifi className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              id="internet_speed"
              value={formData.internet_speed}
              onChange={(e) => setFormData({ ...formData, internet_speed: e.target.value })}
              className="w-full pl-10 pr-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
              required
            >
              <option value="">Select internet speed</option>
              <option value="less_than_100">Less than 100 Mbps</option>
              <option value="100_500">100-500 Mbps</option>
              <option value="500_1000">500-1000 Mbps</option>
              <option value="more_than_1000">More than 1 Gbps</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.roof_access}
              onChange={(e) => setFormData({ ...formData, roof_access: e.target.checked })}
              className="mr-2"
            />
            <span className="text-sm text-gray-400">I have access to the roof or outdoor mounting location</span>
          </label>
        </div>
      </div>

      {/* Installation Preferences */}
      <div className="space-y-4 mb-8">
        <div>
          <label htmlFor="preferred_date" className="block text-sm text-gray-400 mb-1">
            Preferred Installation Date
          </label>
          <input
            type="date"
            id="preferred_date"
            value={formData.preferred_date}
            onChange={(e) => setFormData({ ...formData, preferred_date: e.target.value })}
            className="w-full px-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm text-gray-400 mb-1">
            Additional Notes
          </label>
          <textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            className="w-full px-3 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500 h-24"
            placeholder="Any additional information you'd like to share..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg flex items-center justify-center ${
          isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {isSubmitting ? 'Submitting...' : 'Submit Deployment Request'}
        <Send className="ml-2 h-4 w-4" />
      </button>
    </form>
  );
}

export default DeploymentForm;
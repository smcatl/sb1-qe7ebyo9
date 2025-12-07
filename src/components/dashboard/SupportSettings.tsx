import React, { useState } from 'react';
import { MessageSquare, FileText, HelpCircle, ExternalLink, Wallet, PenTool as Tool, PlusCircle, Monitor, HelpCircleIcon, Calendar, MapPin, Wifi, AlertTriangle, Upload } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { supabase } from '../../lib/supabase';

type RequestType = 'payout' | 'maintenance' | 'install' | 'portal' | 'general';

interface RequestTypeOption {
  value: RequestType;
  label: string;
  description: string;
  icon: React.ReactNode;
  fields: {
    name: string;
    label: string;
    type: 'text' | 'textarea' | 'select' | 'date' | 'file' | 'number';
    required?: boolean;
    options?: { value: string; label: string }[];
    placeholder?: string;
  }[];
}

function SupportSettings() {
  const [selectedType, setSelectedType] = useState<RequestType | ''>('');
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const requestTypes: RequestTypeOption[] = [
    {
      value: 'payout',
      label: 'Payout Request',
      description: 'Issues with payments or withdrawal requests',
      icon: <Wallet className="h-5 w-5 text-green-500" />,
      fields: [
        {
          name: 'transaction_id',
          label: 'Transaction ID (if applicable)',
          type: 'text',
          placeholder: 'Enter transaction ID'
        },
        {
          name: 'amount',
          label: 'Amount',
          type: 'number',
          required: true
        },
        {
          name: 'payout_type',
          label: 'Payout Type',
          type: 'select',
          required: true,
          options: [
            { value: 'bank', label: 'Bank Transfer' },
            { value: 'crypto', label: 'Cryptocurrency' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          name: 'description',
          label: 'Issue Description',
          type: 'textarea',
          required: true,
          placeholder: 'Describe the payout issue'
        }
      ]
    },
    {
      value: 'maintenance',
      label: 'Device Maintenance',
      description: 'Technical issues with your devices',
      icon: <Tool className="h-5 w-5 text-orange-500" />,
      fields: [
        {
          name: 'device_id',
          label: 'Device ID',
          type: 'text',
          required: true
        },
        {
          name: 'issue_type',
          label: 'Issue Type',
          type: 'select',
          required: true,
          options: [
            { value: 'offline', label: 'Device Offline' },
            { value: 'performance', label: 'Performance Issues' },
            { value: 'hardware', label: 'Hardware Problem' },
            { value: 'connectivity', label: 'Connectivity Issues' }
          ]
        },
        {
          name: 'issue_start_date',
          label: 'When did the issue start?',
          type: 'date',
          required: true
        },
        {
          name: 'description',
          label: 'Issue Description',
          type: 'textarea',
          required: true,
          placeholder: 'Describe the technical issue'
        },
        {
          name: 'attachment',
          label: 'Attach Screenshots/Files',
          type: 'file'
        }
      ]
    },
    {
      value: 'install',
      label: 'New Installation',
      description: 'Request a new device installation',
      icon: <PlusCircle className="h-5 w-5 text-blue-500" />,
      fields: [
        {
          name: 'location',
          label: 'Installation Location',
          type: 'text',
          required: true
        },
        {
          name: 'installation_type',
          label: 'Installation Type',
          type: 'select',
          required: true,
          options: [
            { value: 'indoor', label: 'Indoor' },
            { value: 'outdoor', label: 'Outdoor' },
            { value: 'rooftop', label: 'Rooftop' }
          ]
        },
        {
          name: 'preferred_date',
          label: 'Preferred Installation Date',
          type: 'date',
          required: true
        },
        {
          name: 'internet_speed',
          label: 'Current Internet Speed',
          type: 'select',
          required: true,
          options: [
            { value: 'less_than_100', label: 'Less than 100 Mbps' },
            { value: '100_500', label: '100-500 Mbps' },
            { value: '500_1000', label: '500-1000 Mbps' },
            { value: 'more_than_1000', label: 'More than 1 Gbps' }
          ]
        },
        {
          name: 'additional_info',
          label: 'Additional Information',
          type: 'textarea',
          placeholder: 'Any specific requirements or notes'
        }
      ]
    },
    {
      value: 'portal',
      label: 'Portal Issue',
      description: 'Problems with the dashboard or website',
      icon: <Monitor className="h-5 w-5 text-purple-500" />,
      fields: [
        {
          name: 'issue_type',
          label: 'Issue Type',
          type: 'select',
          required: true,
          options: [
            { value: 'login', label: 'Login Problems' },
            { value: 'data', label: 'Data Not Loading' },
            { value: 'error', label: 'Error Messages' },
            { value: 'feature', label: 'Feature Not Working' }
          ]
        },
        {
          name: 'browser',
          label: 'Browser',
          type: 'select',
          required: true,
          options: [
            { value: 'chrome', label: 'Google Chrome' },
            { value: 'firefox', label: 'Firefox' },
            { value: 'safari', label: 'Safari' },
            { value: 'edge', label: 'Microsoft Edge' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          name: 'description',
          label: 'Issue Description',
          type: 'textarea',
          required: true,
          placeholder: 'Describe what you were trying to do and what happened'
        },
        {
          name: 'screenshot',
          label: 'Attach Screenshot',
          type: 'file'
        }
      ]
    },
    {
      value: 'general',
      label: 'General Question',
      description: 'Other inquiries or support needs',
      icon: <HelpCircleIcon className="h-5 w-5 text-yellow-500" />,
      fields: [
        {
          name: 'category',
          label: 'Question Category',
          type: 'select',
          required: true,
          options: [
            { value: 'billing', label: 'Billing & Payments' },
            { value: 'technical', label: 'Technical Support' },
            { value: 'account', label: 'Account Management' },
            { value: 'other', label: 'Other' }
          ]
        },
        {
          name: 'question',
          label: 'Your Question',
          type: 'textarea',
          required: true,
          placeholder: 'What can we help you with?'
        }
      ]
    }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleInputChange = (name: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const requestData = {
        type: selectedType,
        ...formData,
        status: 'pending',
        created_at: new Date().toISOString()
      };

      // Handle file upload if present
      let fileUrl = null;
      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `support-attachments/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('support-files')
          .upload(filePath, selectedFile);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from('support-files')
          .getPublicUrl(filePath);

        fileUrl = publicUrl;
      }

      // Save support request to database
      const { error } = await supabase
        .from('support_requests')
        .insert([{
          ...requestData,
          attachment_url: fileUrl
        }]);

      if (error) throw error;

      toast.success('Support request submitted successfully');
      setSelectedType('');
      setFormData({});
      setSelectedFile(null);
    } catch (error) {
      console.error('Error submitting support request:', error);
      toast.error('Failed to submit support request');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedTypeData = requestTypes.find(type => type.value === selectedType);

  return (
    <div className="space-y-6">
      {/* Support Resources */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Support Resources</h3>
        <div className="grid md:grid-cols-3 gap-4">
          <a
            href="/docs"
            className="bg-[#2a2a2a] p-4 rounded-lg hover:bg-[#3a3a3a] transition-colors"
          >
            <div className="flex items-start space-x-3">
              <FileText className="h-5 w-5 text-blue-500" />
              <div>
                <h4 className="font-medium">Documentation</h4>
                <p className="text-sm text-gray-400 mt-1">
                  Browse guides and documentation
                </p>
              </div>
            </div>
          </a>

          <a
            href="/docs#faqs"
            className="bg-[#2a2a2a] p-4 rounded-lg hover:bg-[#3a3a3a] transition-colors"
          >
            <div className="flex items-start space-x-3">
              <HelpCircle className="h-5 w-5 text-purple-500" />
              <div>
                <h4 className="font-medium">FAQs</h4>
                <p className="text-sm text-gray-400 mt-1">
                  Find answers to common questions
                </p>
              </div>
            </div>
          </a>

          <a
            href="https://community.skyyield.io"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2a2a2a] p-4 rounded-lg hover:bg-[#3a3a3a] transition-colors"
          >
            <div className="flex items-start space-x-3">
              <MessageSquare className="h-5 w-5 text-green-500" />
              <div>
                <h4 className="font-medium flex items-center">
                  Community Forum
                  <ExternalLink className="h-4 w-4 ml-1" />
                </h4>
                <p className="text-sm text-gray-400 mt-1">
                  Connect with other users
                </p>
              </div>
            </div>
          </a>
        </div>
      </div>

      {/* Support Request Form */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-6">Submit a Support Request</h3>

        {!selectedType ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {requestTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setSelectedType(type.value)}
                className="bg-[#2a2a2a] p-4 rounded-lg hover:bg-[#3a3a3a] transition-colors text-left"
              >
                <div className="flex items-start space-x-3">
                  {type.icon}
                  <div>
                    <h4 className="font-medium">{type.label}</h4>
                    <p className="text-sm text-gray-400 mt-1">
                      {type.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {selectedTypeData?.icon}
                <h4 className="font-medium">{selectedTypeData?.label}</h4>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedType('');
                  setFormData({});
                }}
                className="text-sm text-gray-400 hover:text-white"
              >
                Change Request Type
              </button>
            </div>

            <div className="space-y-4">
              {selectedTypeData?.fields.map((field) => (
                <div key={field.name}>
                  <label className="block text-sm text-gray-400 mb-1">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </label>

                  {field.type === 'textarea' ? (
                    <textarea
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500 h-32 resize-none"
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  ) : field.type === 'select' ? (
                    <select
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                      required={field.required}
                    >
                      <option value="">Select {field.label}</option>
                      {field.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : field.type === 'file' ? (
                    <div className="relative">
                      <input
                        type="file"
                        onChange={handleFileChange}
                        className="hidden"
                        id={field.name}
                        accept="image/*,.pdf,.doc,.docx"
                      />
                      <label
                        htmlFor={field.name}
                        className="flex items-center justify-center w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg cursor-pointer hover:bg-[#3a3a3a]"
                      >
                        <Upload className="h-5 w-5 mr-2" />
                        {selectedFile ? selectedFile.name : 'Choose File'}
                      </label>
                    </div>
                  ) : (
                    <input
                      type={field.type}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleInputChange(field.name, e.target.value)}
                      className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Contact Information */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
        <div className="space-y-3 text-gray-300">
          <p>Email: support@skyyield.io</p>
          <p>Phone: (678) 203-5517</p>
          <p>Hours: Monday - Friday, 9:00 AM - 5:00 PM EST</p>
        </div>
      </div>
    </div>
  );
}

export default SupportSettings;
import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

interface ProfileCompletionProps {
  profile: {
    username?: string;
    email?: string;
    phone_number?: string;
    business_type?: string;
    company_name?: string;
    address_line1?: string;
    address_line2?: string;
    city?: string;
    state?: string;
    postal_code?: string;
    country?: string;
    tax_id_last_four?: string;
    bank_account_last_four?: string;
    bank_routing_number_last_four?: string;
    bank_name?: string;
    bank_account_type?: string;
  };
  onNavigateToSection: (section: string) => void;
}

function ProfileCompletionChecklist({ profile, onNavigateToSection }: ProfileCompletionProps) {
  // Check completion status for each section
  const isBasicInfoComplete = !!(
    profile.username &&
    profile.email
  );

  const isContactInfoComplete = !!(
    profile.phone_number
  );

  const isAddressComplete = !!(
    profile.address_line1 &&
    profile.city &&
    profile.state &&
    profile.postal_code &&
    profile.country
  );

  const isTaxInfoComplete = !!(
    profile.tax_id_last_four &&
    (profile.business_type === 'business' ? profile.company_name : true)
  );

  const isBankInfoComplete = !!(
    profile.bank_name &&
    profile.bank_account_last_four &&
    profile.bank_routing_number_last_four &&
    profile.bank_account_type
  );

  const checklistItems = [
    {
      id: 'basic_info',
      label: 'Basic Information',
      isComplete: isBasicInfoComplete,
      description: 'Username and account details'
    },
    {
      id: 'contact_info',
      label: 'Contact Information',
      isComplete: isContactInfoComplete,
      description: 'Phone number and contact preferences'
    },
    {
      id: 'address',
      label: 'Address Information',
      isComplete: isAddressComplete,
      description: 'Physical address for your account'
    },
    {
      id: 'tax_info',
      label: 'Tax Information',
      isComplete: isTaxInfoComplete,
      description: 'SSN or EIN for tax purposes'
    },
    {
      id: 'bank_info',
      label: 'Banking Information',
      isComplete: isBankInfoComplete,
      description: 'Bank account details for payments'
    }
  ];

  const completedItems = checklistItems.filter(item => item.isComplete).length;
  const totalItems = checklistItems.length;
  const completionPercentage = (completedItems / totalItems) * 100;

  // If all sections are complete, return null to hide the checklist
  if (completedItems === totalItems) {
    return null;
  }

  return (
    <div className="bg-[#1a1a1a] p-6 rounded-lg mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Profile Completion</h3>
        <span className="text-sm text-gray-400">
          {completedItems} of {totalItems} completed
        </span>
      </div>

      <div className="mb-4">
        <div className="h-2 bg-[#2a2a2a] rounded-full">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-300"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {checklistItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigateToSection(item.id)}
            className="flex flex-col p-4 hover:bg-[#2a2a2a] rounded-lg transition-colors text-left h-full"
          >
            <div className="flex items-start space-x-3 mb-2">
              <div className="flex-shrink-0 mt-0.5">
                {item.isComplete ? (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                )}
              </div>
              <div>
                <p className="font-medium leading-tight">{item.label}</p>
                <p className="text-xs text-gray-400 mt-1 leading-tight">{item.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProfileCompletionChecklist;
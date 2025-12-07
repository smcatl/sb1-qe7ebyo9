import React, { useState, useEffect } from 'react';
import { CreditCard, AlertCircle, ExternalLink } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { stripe } from '../../lib/stripe';

interface BankAccountSetupProps {
  userId: string;
}

function BankAccountSetup({ userId }: BankAccountSetupProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [isLinking, setIsLinking] = useState(false);
  const [bankDetails, setBankDetails] = useState<{
    hasLinkedAccount: boolean;
    last4?: string;
    bankName?: string;
    accountType?: string;
  } | null>(null);

  useEffect(() => {
    loadBankDetails();
  }, [userId]);

  const loadBankDetails = async () => {
    try {
      const details = await stripe.getBankAccountDetails(userId);
      setBankDetails(details);
    } catch (error) {
      console.error('Error loading bank details:', error);
      // Don't show error toast in development when using mock data
      if (!stripe.isConfigured()) {
        setBankDetails({
          hasLinkedAccount: true,
          last4: '1234',
          bankName: 'Mock Bank',
          accountType: 'checking'
        });
      } else {
        toast.error('Failed to load bank account details');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLinkBankAccount = async () => {
    setIsLinking(true);
    try {
      const result = await stripe.setupBankAccount(userId);
      if (result.success) {
        toast.success('Bank account linked successfully');
        await loadBankDetails();
      }
    } catch (error) {
      console.error('Error linking bank account:', error);
      // Don't show error toast in development when using mock data
      if (stripe.isConfigured()) {
        toast.error('Failed to link bank account');
      }
    } finally {
      setIsLinking(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {bankDetails?.hasLinkedAccount ? (
        <div className="bg-[#2a2a2a] p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <CreditCard className="h-5 w-5 text-green-500 mt-0.5" />
            <div>
              <p className="font-medium">Bank Account Connected</p>
              <div className="text-sm text-gray-400 space-y-1 mt-1">
                <p>Account ending in {bankDetails.last4}</p>
                {bankDetails.bankName && (
                  <p>{bankDetails.bankName}</p>
                )}
                {bankDetails.accountType && (
                  <p className="capitalize">{bankDetails.accountType}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-[#2a2a2a] p-4 rounded-lg">
          <div className="flex items-start space-x-3 mb-4">
            <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
            <div>
              <p className="font-medium">No Bank Account Connected</p>
              <p className="text-sm text-gray-400">
                Link your bank account to receive payments
              </p>
            </div>
          </div>
          <button
            onClick={handleLinkBankAccount}
            disabled={isLinking}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg ${
              isLinking ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isLinking ? 'Connecting...' : 'Connect Bank Account'}
          </button>
        </div>
      )}

      {!stripe.isConfigured() && (
        <div className="bg-[#2a2a2a] p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-500" />
            <div>
              <p className="font-medium">Development Mode</p>
              <p className="text-sm text-gray-400 mt-1">
                Running with mock data. For production, configure Stripe integration.
              </p>
              <a 
                href="https://stripe.com/docs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:text-blue-400 inline-flex items-center mt-2"
              >
                Stripe Documentation
                <ExternalLink className="h-4 w-4 ml-1" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BankAccountSetup;
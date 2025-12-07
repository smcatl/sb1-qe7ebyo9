import React from 'react';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

function ThankYouPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="bg-[#1a1a1a] p-8 rounded-lg max-w-2xl w-full mx-4">
        <div className="text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Thank You for Your Interest!</h1>
          <p className="text-gray-400 text-lg mb-6">
            Your deployment request has been successfully submitted. Our team will review your information
            and contact you within 1-2 business days through your preferred contact method.
          </p>
          <div className="bg-[#2a2a2a] p-6 rounded-lg mb-6 text-left">
            <h2 className="text-xl font-semibold mb-4">What's Next?</h2>
            <ul className="space-y-3 text-gray-300">
              <li>• Our team will review your deployment request</li>
              <li>• We'll assess the location and technical requirements</li>
              <li>• You'll receive a detailed proposal and timeline</li>
              <li>• We'll schedule a consultation to discuss next steps</li>
            </ul>
          </div>
          <Link 
            to="/" 
            className="inline-flex items-center text-blue-500 hover:text-blue-400"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ThankYouPage;
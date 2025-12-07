import React from 'react';
import { useLocation, Navigate } from 'react-router-dom';
import { Mail, Shield } from 'lucide-react';

function VerifyEmailPage() {
  const location = useLocation();
  const email = location.state?.email;
  const isAdminRequest = location.state?.isAdminRequest;

  if (!email) {
    return <Navigate to="/signup" replace />;
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="bg-[#1a1a1a] p-8 rounded-lg max-w-md w-full mx-4 text-center">
        <Mail className="h-16 w-16 text-blue-500 mx-auto mb-6" />
        <h1 className="text-2xl font-bold mb-4">Verify Your Email</h1>
        <p className="text-gray-400 mb-6">
          We've sent a verification link to:
          <br />
          <span className="text-white font-medium">{email}</span>
        </p>
        
        {isAdminRequest && (
          <div className="bg-blue-500/10 text-blue-500 p-4 rounded-lg mb-6">
            <Shield className="h-6 w-6 mx-auto mb-2" />
            <p className="font-medium">Admin Request Pending</p>
            <p className="text-sm">
              Your admin access request will be reviewed after email verification.
              You'll be notified once it's approved.
            </p>
          </div>
        )}

        <div className="bg-[#2a2a2a] p-6 rounded-lg mb-6">
          <h2 className="text-lg font-semibold mb-4">Next Steps:</h2>
          <ol className="text-left text-gray-300 space-y-2">
            <li>1. Check your email inbox</li>
            <li>2. Click the verification link in the email</li>
            <li>3. You'll be redirected back to log in</li>
            {isAdminRequest && (
              <li>4. Wait for admin approval notification</li>
            )}
          </ol>
        </div>
        <p className="text-sm text-gray-400">
          Didn't receive the email? Check your spam folder or contact support.
        </p>
      </div>
    </div>
  );
}

export default VerifyEmailPage;
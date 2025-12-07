import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Development configuration
const DEV_MODE = true;
const DEV_USER = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  email: 'dev@example.com',
  profile: {
    username: 'DevUser',
    phone_number: '+1234567890',
    business_type: 'company',
    company_name: 'Dev Company',
    notifications_enabled: true,
    role: 'admin'
  }
};

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

function ProtectedRoute({ children, requireAdmin = false }: ProtectedRouteProps) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In dev mode, simulate a successful auth check
    if (DEV_MODE) {
      setIsLoading(false);
      return;
    }

    // Real auth check logic will go here later
    navigate('/login');
  }, [navigate, requireAdmin]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-xl">Loading...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export default ProtectedRoute;
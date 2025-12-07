import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { toast } from 'react-hot-toast';

function AuthCallback() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get the auth code from URL
        const code = searchParams.get('code');
        
        if (!code) {
          throw new Error('No code provided');
        }

        // Exchange code for session
        const { error } = await supabase.auth.exchangeCodeForSession(code);

        if (error) {
          throw error;
        }

        // Get current session
        const { data: { session } } = await supabase.auth.getSession();

        if (session) {
          // Check if user has admin role
          const { data: profile } = await supabase
            .from('profiles')
            .select('role, current_role')
            .eq('id', session.user.id)
            .single();

          if (profile?.current_role === 'admin') {
            navigate('/admin');
          } else {
            navigate('/dashboard');
          }

          toast.success('Successfully signed in');
        } else {
          navigate('/login');
          toast.error('Session expired. Please sign in again.');
        }
      } catch (error) {
        console.error('Auth callback error:', error);
        toast.error('Authentication failed. Please try again.');
        navigate('/login');
      }
    };

    handleCallback();
  }, [navigate, searchParams]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-xl">Completing authentication...</p>
      </div>
    </div>
  );
}

export default AuthCallback;
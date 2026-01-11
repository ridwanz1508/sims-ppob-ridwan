import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { getProfile } from '../../redux/slices/authSlice';

const PrivateRoute = () => {
  const dispatch = useDispatch();
  const { isAuthenticated, loading, token, user } = useSelector((state) => state.auth);
  const hasLoadedProfile = useRef(false);

  useEffect(() => {
    if (token && !user && !hasLoadedProfile.current) {
      console.log('Loading user profile for first time...');
      hasLoadedProfile.current = true;
      dispatch(getProfile());
    }
  }, [token, dispatch, user]);

  console.log('PrivateRoute Status:', { 
    isAuthenticated, 
    loading, 
    hasUser: !!user,
    userName: user?.first_name,
    hasToken: !!token,
    hasLoadedProfile: hasLoadedProfile.current 
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-red-600"></div>
          <p className="text-gray-600 font-medium">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    console.log('Not authenticated or no user, redirecting to login');
    return <Navigate to="/login" replace />;
  }

  console.log('Authenticated, rendering protected routes');
  return <Outlet />;
};

export default PrivateRoute;
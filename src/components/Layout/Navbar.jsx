import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { logout } from '../../redux/slices/authSlice';
import { APP_NAME } from '../../utils/constants';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const getLinkClass = (path) => {
    const baseClass = 'font-semibold transition';
    const activeClass = 'text-red-600';
    const inactiveClass = 'text-gray-700 hover:text-red-600';
    
    return isActive(path) ? `${baseClass} ${activeClass}` : `${baseClass} ${inactiveClass}`;
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">S</span>
          </div>
          <h1 className="text-xl font-bold text-gray-900">{APP_NAME}</h1>
        </div>

        {/* Menu */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => navigate('/')}
            className={getLinkClass('/')}
          >
            Home
          </button>
          <button
            onClick={() => navigate('/topup')}
            className={getLinkClass('/topup')}
          >
            Top Up
          </button>
          <button
            onClick={() => navigate('/history')}
            className={getLinkClass('/history')}
          >
            Transaction
          </button>
          <button
            onClick={() => navigate('/profile')}
            className={getLinkClass('/profile')}
          >
            Akun
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
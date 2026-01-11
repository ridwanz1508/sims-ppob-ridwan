import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Menu, X } from 'lucide-react';
import { logout } from '../../redux/slices/authSlice';
import { APP_NAME } from '../../utils/constants';
import Logo from '../../assets/Website Assets/Logo.png';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useSelector((state) => state.auth);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const getLinkClass = (path) => {
    const baseClass = 'font-semibold transition px-3 py-2 rounded-lg';
    const activeClass = 'text-red-600 bg-red-50';
    const inactiveClass = 'text-gray-700 hover:text-red-600';
    
    return isActive(path) ? `${baseClass} ${activeClass}` : `${baseClass} ${inactiveClass}`;
  };

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Top Up', path: '/topup' },
    { label: 'Transaction', path: '/history' },
    { label: 'Akun', path: '/profile' },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div 
            className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition"
            onClick={() => navigate('/')}
          >
            <img 
              src={Logo} 
              alt="Logo" 
              className="h-8 w-auto md:h-10"
            />
            <h1 className="text-lg md:text-xl font-bold text-gray-900 hidden sm:block">
              {APP_NAME}
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={getLinkClass(item.path)}
              >
                {item.label}
              </button>
            ))}

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold transition px-3 py-2 rounded-lg hover:bg-red-50"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-red-600 transition p-2"
            title={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4">
            <div className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left ${getLinkClass(item.path)}`}
                >
                  {item.label}
                </button>
              ))}

              {/* Mobile Logout Button */}
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="w-full flex items-center gap-2 text-red-600 hover:text-red-700 font-semibold transition px-3 py-2 rounded-lg hover:bg-red-50"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
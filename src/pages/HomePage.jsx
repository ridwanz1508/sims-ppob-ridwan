import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Eye, EyeOff } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import { getBalance } from '../redux/slices/balanceSlice';
import { getServices, getBanners } from '../redux/slices/serviceSlice';
import { formatCurrency } from '../utils/formatter';

import backgroundSaldo from '../assets/Website Assets/Background Saldo.png';
import profilePhoto from '../assets/Website Assets/Profile Photo.png'

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { balance } = useSelector((state) => state.balance);
  const { services, banners } = useSelector((state) => state.service);
  const [showBalance, setShowBalance] = useState(true);
  const bannerScrollRef = useRef(null);
  
  const hasLoadedData = useRef(false);

  useEffect(() => {
    if (!hasLoadedData.current) {
      console.log('Loading homepage data...');
      hasLoadedData.current = true;
      dispatch(getBalance());
      dispatch(getServices());
      dispatch(getBanners());
    }
  }, [dispatch]);

  useEffect(() => {
    console.log('Full user object:', user);
    console.log('User first_name:', user?.first_name);
    console.log('User last_name:', user?.last_name);
    console.log('User profile_image:', user?.profile_image);
    console.log('Balance:', balance);
    console.log('Services:', services);
    console.log('Banners:', banners);
  }, [user, balance, services, banners]);

  const handlePrevBanner = () => {
    if (bannerScrollRef.current) {
      bannerScrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const handleNextBanner = () => {
    if (bannerScrollRef.current) {
      bannerScrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  const handleServiceClick = (serviceCode) => {
    navigate(`/payment/${serviceCode}`);
  };

  // user display name
  const getUserDisplayName = () => {
    if (user?.first_name && user?.last_name) {
      return `${user.first_name} ${user.last_name}`;
    }
    if (user?.first_name) {
      return user.first_name;
    }
    return 'User';
  };

  // user profile image
  const getUserProfileImage = () => {
    return user?.profile_image || null;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Left - Profile Card */}
          <div className="flex items-center gap-4 bg-white p-6 rounded-lg shadow-sm">
            {getUserProfileImage() ? (
              <img
                src={getUserProfileImage()}
                alt="Profile"
                className="w-20 h-20 rounded-full object-cover flex-shrink-0 border-2 border-gray-200"
                onError={(e) => {
                  console.error('Profile image failed to load:', e.target.src);
                  e.target.style.display = 'none';
                  if (e.target.nextElementSibling) {
                    e.target.nextElementSibling.classList.remove('hidden');
                  }
                }}
              />
            ) : null}
            
            <div 
              className={`w-20 h-20 rounded-full bg-gradient-to-br from-red-200 to-red-100 flex items-center justify-center flex-shrink-0 text-3xl ${
                getUserProfileImage() ? 'hidden' : ''
              }`}
            >
              <img src={profilePhoto} alt="Profile" />
            </div>
            
            <div className="flex-1">
              <p className="text-gray-600 text-sm font-medium">Selamat datang,</p>
              <p className="text-2xl font-bold text-gray-900">
                {getUserDisplayName()}
              </p>
            </div>
          </div>

          {/* Right - Balance Card */}
          <div className="md:col-span-2">
            <div
              className="relative rounded-2xl p-8 text-white overflow-hidden shadow-lg"
              style={{
                backgroundImage: `url(${backgroundSaldo})`,
                backgroundSize: 'cover',
                backgroundPosition: 'right',
                backgroundColor: '#F44336',
              }}
            >
              <div className="relative z-10">
                <p className="text-sm opacity-90 mb-2 font-medium">Saldo anda</p>
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-3xl md:text-4xl font-bold tracking-wider">
                    {showBalance ? formatCurrency(balance || 0) : 'Rp .....'}
                  </p>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="text-white hover:opacity-80 transition mt-1"
                    title={showBalance ? 'Sembunyikan saldo' : 'Tampilkan saldo'}
                  >
                    {showBalance ? <Eye size={22} /> : <EyeOff size={22} />}
                  </button>
                </div>
                <button
                  onClick={() => navigate('/profile')}
                  className="text-xs opacity-90 hover:opacity-100 transition font-medium inline-flex items-center gap-1 mt-6"
                >
                  Lihat Saldo
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-4 md:gap-6">
            {services && services.length > 0 ? (
              services.map((service) => (
                <button
                  key={service.service_code}
                  onClick={() => handleServiceClick(service.service_code)}
                  className="flex flex-col items-center gap-2 p-3 hover:opacity-70 transition-opacity group"
                >
                  <div className="w-16 h-16 flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                    <img
                      src={service.service_icon}
                      alt={service.service_name}
                      className="w-14 h-14 object-contain"
                      onError={(e) => {
                        console.error('Service icon failed for:', service.service_code);
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  <p className="text-xs font-semibold text-gray-700 text-center leading-tight line-clamp-2">
                    {service.service_name}
                  </p>
                </button>
              ))
            ) : (
              <div className="col-span-full flex justify-center items-center h-40">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
              </div>
            )}
          </div>
        </div>

        {/* Promo Banner */}
        <div className="mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Temukan promo menarik</h3>
          <div className="relative group">
            {/* Navigation Buttons */}
            <button
              onClick={handlePrevBanner}
              className="absolute left-0 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 p-2.5 rounded-full shadow-lg z-20 -translate-x-6 transition-all hover:shadow-xl"
              title="Scroll ke kiri"
            >
              <ChevronLeft size={24} className="text-gray-800" strokeWidth={3} />
            </button>

            {/* Banner Container */}
            <div
              ref={bannerScrollRef}
              className="flex gap-4 overflow-x-auto px-4 pb-2 scroll-smooth scrollbar-hide"
              style={{
                scrollBehavior: 'smooth',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {banners && banners.length > 0 ? (
                banners.map((banner, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-auto h-46 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer bg-gray-200"
                  >
                    <img
                      src={banner.banner_image}
                      alt={banner.banner_name || `Banner ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        console.error('Banner image failed to load:', banner.banner_image);
                      }}
                    />
                  </div>
                ))
              ) : (
                <div className="flex-shrink-0 w-96 h-56 rounded-xl bg-gray-300 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                </div>
              )}
            </div>

            {/* Right Navigation Button */}
            <button
              onClick={handleNextBanner}
              className="absolute right-0 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 p-2.5 rounded-full shadow-lg z-20 translate-x-6 transition-all hover:shadow-xl"
              title="Scroll ke kanan"
            >
              <ChevronRight size={24} className="text-gray-800" strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import { loginUser, getProfile } from '../redux/slices/authSlice';
import { validateEmail, validateRequired } from '../utils/validation';
import illustrationLogin from '../assets/Website Assets/Illustrasi Login.png';
import { APP_NAME } from '../utils/constants';
import Logo from '../assets/Website Assets/Logo.png';


const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, isAuthenticated, user } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => { 
    if (isAuthenticated && user) {
      console.log('User fully authenticated with profile:', user);
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!validateRequired(formData.email)) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }
    if (!validateRequired(formData.password)) {
      newErrors.password = 'Password tidak boleh kosong';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Attempting login with:', formData.email);
      
      const loginResult = await dispatch(
        loginUser({ email: formData.email, password: formData.password })
      );

      console.log('Login result:', loginResult);

      if (loginResult.payload && loginResult.payload.token) {
        setSuccessMessage('Login berhasil!');
        console.log('Login success, fetching profile...');

        const profileResult = await dispatch(getProfile());
        console.log('Profile result:', profileResult);

      }
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      {/* Left Section - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-12 py-8">
        <div className="max-w-md mx-auto w-full">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center">
                <img 
                  src={Logo} 
                  alt="Logo" 
                  className="h-8 w-10 md:h-10"
                />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">{APP_NAME}</h1>
            </div>
          </div>

          {/* Title */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Masuk atau buat akun untuk memulai</h2>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 animate-fade-in">
              <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
              <div>
                <p className="font-semibold text-red-800">Login Gagal</p>
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {successMessage && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3 animate-fade-in">
              <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
              <p className="text-green-700 font-semibold">{successMessage}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Masukkan email Anda"
                disabled={loading}
                className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition disabled:bg-gray-100 text-gray-900 placeholder-gray-400 ${
                  errors.email
                    ? 'border-red-500 focus:ring-red-300'
                    : 'border-gray-300 focus:ring-blue-400'
                }`}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Masukkan password Anda"
                  disabled={loading}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition disabled:bg-gray-100 text-gray-900 placeholder-gray-400 ${
                    errors.password
                      ? 'border-red-500 focus:ring-red-300'
                      : 'border-gray-300 focus:ring-blue-400'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 disabled:opacity-50"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed mt-6"
            >
              {loading ? 'Loading...' : 'Masuk'}
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              belum punya akun? registrasi{' '}
              <Link
                to="/register"
                className="text-red-600 font-semibold hover:text-red-700"
              >
                di sini
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Illustration */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-pink-50 to-pink-100 items-center justify-center">
        <img
          src={illustrationLogin}
          alt="Login Illustration"
          className="max-w-full h-auto object-contain"
        />
      </div>
    </div>
  );
};

export default LoginPage;
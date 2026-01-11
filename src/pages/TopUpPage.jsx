import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import { topUp, getBalance, clearSuccess, clearError } from '../redux/slices/balanceSlice';
import { formatCurrency } from '../utils/formatter';
import { TOPUP_AMOUNTS } from '../utils/constants';
import backgroundSaldo from '../assets/Website Assets/Background Saldo.png';
import profilePhoto from '../assets/Website Assets/Profile Photo.png'

const TopUpPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { balance, loading, error, successMessage } = useSelector((state) => state.balance);
  const { user } = useSelector((state) => state.auth);
  const [amount, setAmount] = useState('');
  const [errors, setErrors] = useState({});
  const [validationError, setValidationError] = useState('');
  
  useEffect(() => {
    dispatch(getBalance());
  }, [dispatch]);

  useEffect(() => { 
    if (successMessage) {
      const timer = setTimeout(() => {
        dispatch(clearSuccess());
        navigate('/');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, dispatch, navigate]);

  const handleAmountChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setAmount(value);
    setValidationError('');
    
    if (errors.amount) {
      setErrors({});
    }
  };

  const handleQuickAmount = (value) => {
    setAmount(value.toString());
    setValidationError('');
    if (errors.amount) {
      setErrors({});
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!amount) {
      newErrors.amount = 'Nominal tidak boleh kosong';
      setErrors(newErrors);
      return;
    }

    const numValue = parseInt(amount);

    if (numValue < 10000) {
      setValidationError('Gagal, Nominal terlalu kecil. Minimal Rp 10.000');
      return;
    } else if (numValue > 1000000) {
      setValidationError('Gagal, Nominal terlalu besar. Maksimal Rp 1.000.000');
      return;
    }

    setValidationError('');
    setErrors({});
    dispatch(topUp(numValue));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
            <div>
              <p className="font-semibold text-red-800">Top Up Gagal</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {validationError && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3">
            <Info className="text-yellow-600 flex-shrink-0" size={20} />
            <div>
              <p className="text-yellow-800 font-semibold">Peringatan</p>
              <p className="text-yellow-700 text-sm">{validationError}</p>
            </div>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
            <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
            <div>
              <p className="font-semibold text-green-800">Top Up Berhasil!</p>
              <p className="text-green-700 text-sm">{successMessage}</p>
            </div>
          </div>
        )}

        {/* Top Section - Profile & Balance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Left - Profile */}
          <div className="flex items-center gap-4">
            <img
              src={user?.profile_image || profilePhoto}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              onError={(e) => {
                e.target.src = profilePhoto;
              }}
            />
            <div>
              <p className="text-gray-600 text-sm font-medium">Selamat datang,</p>
              <p className="text-2xl font-bold text-gray-900">
                {user?.first_name} {user?.last_name}
              </p>
            </div>
          </div>

          {/* Right - Balance Card */}
          <div className="md:col-span-2">
            <div
              className="relative rounded-2xl p-8 text-white overflow-hidden shadow-md"
              style={{
                backgroundImage: `url(${backgroundSaldo})`,
                backgroundSize: 'cover',
                backgroundPosition: 'right',
                backgroundColor: '#F44336',
              }}
            >
              <div className="relative z-10">
                <p className="text-sm opacity-90 mb-2 font-medium">Saldo anda</p>
                <p className="text-4xl font-bold mb-2">
                  {formatCurrency(balance || 0)}
                </p>
                <button
                  onClick={() => navigate('/profile')}
                  className="text-xs opacity-90 hover:opacity-100 transition font-medium inline-flex items-center gap-1 mt-8"
                >
                  Lihat Saldo
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left - Form */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <p className="text-gray-600 text-sm font-medium mb-2">Silahkan masukan</p>
              <h1 className="text-2xl font-bold text-gray-900 mb-6">Nominal Top Up</h1>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Amount Input */}
                <div>
                  <input
                    type="text"
                    value={amount ? formatCurrency(parseInt(amount)) : ''}
                    onChange={handleAmountChange}
                    placeholder="Masukkan nominal Top Up"
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition text-gray-900 placeholder-gray-400 ${
                      errors.amount 
                        ? 'border-red-500 focus:ring-red-300' 
                        : 'border-gray-300 focus:border-red-600 focus:ring-red-200'
                    }`}
                  />
                  {errors.amount && (
                    <p className="text-red-500 text-sm mt-2">{errors.amount}</p>
                  )}
                </div>

                {/* Info Text */}
                <div className="text-xs text-gray-500 flex justify-between">
                  <span>Minimal: Rp 10.000</span>
                  <span>Maksimal: Rp 1.000.000</span>
                </div>

                {/* Top Up Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full py-3 rounded-lg font-semibold text-white transition text-base ${
                    loading
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {loading ? 'Memproses...' : 'Top Up'}
                </button>
              </form>
            </div>
          </div>

          {/* Right - Quick Amount Buttons */}
          <div className="md:col-span-1">
            <div className="grid grid-cols-2 gap-3">
              {TOPUP_AMOUNTS.map((topupAmount) => (
                <button
                  key={topupAmount}
                  type="button"
                  onClick={() => handleQuickAmount(topupAmount)}
                  className={`py-2.5 px-2 border-2 rounded-lg font-semibold text-xs transition ${
                    amount === topupAmount.toString()
                      ? 'border-red-600 bg-red-50 text-red-600'
                      : 'border-gray-300 text-gray-700 hover:border-gray-400 bg-white'
                  }`}
                >
                  {formatCurrency(topupAmount)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopUpPage;
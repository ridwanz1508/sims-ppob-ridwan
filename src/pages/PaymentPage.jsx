import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { AlertCircle, CheckCircle } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import { transaction, clearSuccess, clearError } from '../redux/slices/historySlice';
import { getServices } from '../redux/slices/serviceSlice';
import { getBalance } from '../redux/slices/balanceSlice';
import { formatCurrency, formatDateTime } from '../utils/formatter';
import backgroundSaldo from '../assets/Website Assets/Background Saldo.png';
import profilePhoto from '../assets/Website Assets/Profile Photo.png'

const PaymentPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate(); 
  const { serviceCode } = useParams();
  const { services } = useSelector((state) => state.service);
  const { user } = useSelector((state) => state.auth);
  const { balance } = useSelector((state) => state.balance);
  const { loading, error, successMessage } = useSelector((state) => state.history);
  const [showConfirm, setShowConfirm] = useState(false);

  const service = services.find((s) => s.service_code === serviceCode);

  useEffect(() => {
    dispatch(getServices());
    dispatch(getBalance());
  }, [dispatch]);

  useEffect(() => {
    if (successMessage) {
      setShowConfirm(false);
      setTimeout(() => {
        dispatch(clearSuccess());
        navigate('/');
      }, 3000);
    }
  }, [successMessage, dispatch, navigate]);

  const handlePayment = async () => {
    if (balance < (service?.service_tariff || 0)) {
      alert('Saldo tidak cukup!');
      return;
    }
    await dispatch(transaction(serviceCode));
    dispatch(getBalance());
  };

  if (!service) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-6xl mx-auto px-4 py-8">
          <p className="text-gray-600">Layanan tidak ditemukan</p>
        </div>
      </div>
    );
  }

  const isBalanceSufficient = balance >= (service?.service_tariff || 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={20} />
            <div>
              <p className="font-semibold text-red-800">Pembayaran Gagal</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {successMessage && !showConfirm && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3">
            <CheckCircle className="text-green-600 flex-shrink-0" size={20} />
            <div>
              <p className="font-semibold text-green-800">Pembayaran Berhasil!</p>
              <p className="text-green-700 text-sm">Transaksi {service.service_name} selesai</p>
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

        {/* Main Content */}
        {!showConfirm ? (
          <div className="bg-white rounded-lg shadow-sm p-8">
            {/* Service Info */}
            <div className="mb-8">
              <h2 className="text-gray-600 text-sm font-medium mb-2">Pembayaran</h2>
              <div className="flex items-center gap-4">
                <img
                  src={service.service_icon}
                  alt={service.service_name}
                  className="w-12 h-12 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div>
                  <p className="text-gray-900 font-bold text-lg">{service.service_name}</p>
                </div>
              </div>
            </div>

            {/* Amount Display */}
            <div className="mb-6">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-600">Rp</span>
                <input
                  type="text"
                  value={formatCurrency(service.service_tariff || 0).replace('Rp ', '')}
                  readOnly
                  className="flex-1 bg-transparent text-2xl font-bold text-gray-900 border-none outline-none"
                />
              </div>
            </div>

            {/* Insufficient Balance Warning */}
            {!isBalanceSufficient && (
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-yellow-700 text-sm flex items-center gap-2">
                  <AlertCircle size={18} />
                  Saldo Anda tidak cukup. Silakan lakukan top up terlebih dahulu.
                </p>
              </div>
            )}

            {/* Payment Button */}
            <button
              onClick={() => setShowConfirm(true)}
              disabled={!isBalanceSufficient || loading}
              className={`w-full py-3 rounded-lg font-semibold text-white transition text-base ${
                !isBalanceSufficient || loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-red-600 hover:bg-red-700'
              }`}
            >
              {loading ? 'Memproses...' : 'Bayar'}
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-8">
            {/* Confirmation Title */}
            <div className="mb-8">
              <h2 className="text-gray-600 text-sm font-medium mb-2">Konfirmasi</h2>
              <p className="text-gray-900 font-bold text-xl">Terima kasih telah menggunakan SIMS PPOB</p>
            </div>

            {/* Transaction Details */}
            <div className="space-y-4 mb-8">
              {/* Service Name */}
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Deskripsi</span>
                <span className="font-semibold text-gray-900">{service.service_name}</span>
              </div>

              {/* Amount */}
              <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Tagihan</span>
                <span className="font-semibold text-gray-900">{formatCurrency(service.service_tariff)}</span>
              </div>

              {/* Remaining Balance */}
              <div className="flex justify-between items-center p-4 bg-red-50 border border-red-200 rounded-lg">
                <span className="text-gray-700">Saldo anda saat ini</span>
                <span className="font-bold text-lg text-red-600">
                  {formatCurrency(Math.max(0, balance - service.service_tariff))}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 bg-gray-400 text-white py-3 rounded-lg font-semibold hover:bg-gray-500 transition"
              >
                Batal
              </button>
              <button
                onClick={handlePayment}
                disabled={loading}
                className="flex-1 bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50"
              >
                {loading ? 'Memproses...' : 'Bayar'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
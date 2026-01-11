import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import { getHistory, clearSuccess, clearError } from '../redux/slices/historySlice';
import { getBalance } from '../redux/slices/balanceSlice';
import { formatCurrency, formatDateTime } from '../utils/formatter';
import backgroundSaldo from '../assets/Website Assets/Background Saldo.png';
import profilePhoto from '../assets/Website Assets/Profile Photo.png'

const HistoryPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { balance } = useSelector((state) => state.balance);
  const { transactions, offset, limit, hasMore, loading } = useSelector((state) => state.history);
  const [showBalance, setShowBalance] = useState(true);

  useEffect(() => {
    dispatch(getBalance());
    dispatch(getHistory({ limit: 5, offset: 0 }));
  }, [dispatch]);

  const handleShowMore = () => {
    const newOffset = offset + limit;
    dispatch(getHistory({ limit, offset: newOffset }));
  };

  const handleShowLess = () => {
    // Reset ke data awal (5 data pertama)
    dispatch(getHistory({ limit: 5, offset: 0 }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 py-8">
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
                <div className="flex items-center gap-3 mb-2">
                  <p className="text-4xl font-bold">
                    {showBalance ? formatCurrency(balance || 0) : 'Rp .....'}
                  </p>
                  <button
                    onClick={() => setShowBalance(!showBalance)}
                    className="text-white hover:opacity-80 transition"
                  >
                    {showBalance ? <Eye size={22} /> : <EyeOff size={22} />}
                  </button>
                </div>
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

        {/* History Section */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Semua Transaksi</h2>

          {transactions.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <p className="text-gray-500 text-lg">Belum ada riwayat transaksi</p>
            </div>
          ) : (
            <div className="space-y-2">
              {transactions.map((transaction, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start">
                    {/* Left - Transaction Info */}
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-base">
                        {transaction.description}
                      </p>
                      <p className="text-gray-500 text-sm mt-1">
                        {formatDateTime(transaction.created_on)}
                      </p>
                    </div>

                    {/* Right - Amount & Type */}
                    <div className="text-right ml-4">
                      <p
                        className={`text-base font-bold ${
                          transaction.transaction_type === 'TOPUP'
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {transaction.transaction_type === 'TOPUP' ? '+' : '-'}
                        {formatCurrency(transaction.total_amount)}
                      </p>
                      <p
                        className={`text-xs font-semibold mt-1 ${
                          transaction.transaction_type === 'TOPUP'
                            ? 'text-green-600'
                            : 'text-red-600'
                        }`}
                      >
                        {transaction.transaction_type === 'TOPUP'
                          ? 'Top Up Saldo'
                          : transaction.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination Buttons */}
          {transactions.length > 0 && (
            <div className="text-center mt-6 flex justify-center gap-4">
              {offset > 0 && (
                <button
                  onClick={handleShowLess}
                  disabled={loading}
                  className="text-red-600 hover:text-red-700 font-semibold transition disabled:opacity-50 px-4 py-2 border-2 border-red-600 rounded-lg hover:bg-red-50"
                >
                  {loading ? 'Loading...' : 'Show less'}
                </button>
              )}
              {hasMore && (
                <button
                  onClick={handleShowMore}
                  disabled={loading}
                  className="text-red-600 hover:text-red-700 font-semibold transition disabled:opacity-50 px-4 py-2 border-2 border-red-600 rounded-lg hover:bg-red-50"
                >
                  {loading ? 'Loading...' : 'Show more'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
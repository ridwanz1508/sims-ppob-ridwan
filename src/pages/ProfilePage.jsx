import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Upload, AlertCircle, CheckCircle, Mail, User } from 'lucide-react';
import Navbar from '../components/Layout/Navbar';
import { updateProfile, updateProfileImage, clearError, clearSuccess } from '../redux/slices/userSlice';
import { logout, getProfile } from '../redux/slices/authSlice';
import { validateRequired, validateEmail, validateImageSize, validateImageType } from '../utils/validation';
import profilePhoto from '../assets/Website Assets/Profile Photo.png'

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { loading, error, successMessage } = useSelector((state) => state.user);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [imageError, setImageError] = useState('');

  useEffect(() => {
    if (user) {
      console.log('Setting form data from user:', user);
      setFormData({
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        email: user?.email || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => {
        dispatch(clearSuccess());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage, dispatch]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const validateForm = () => {
    const newErrors = {};

    if (!validateRequired(formData.first_name)) {
      newErrors.first_name = 'Nama depan tidak boleh kosong';
    }
    if (!validateRequired(formData.last_name)) {
      newErrors.last_name = 'Nama belakang tidak boleh kosong';
    }
    if (!validateRequired(formData.email)) {
      newErrors.email = 'Email tidak boleh kosong';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Format email tidak valid';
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

  const handleEditClick = () => {
    setIsEditing(true);
    setErrors({});
  };

  const handleSave = async () => {
    if (!validateForm()) {
      return;
    }

    console.log('Saving profile with data:', formData);

    try {
      const result = await dispatch(updateProfile(formData));
      console.log('Update profile result:', result);

      if (result.type.includes('fulfilled')) {
        await dispatch(getProfile());
        setIsEditing(false);
        setErrors({});
      }
    } catch (err) {
      console.error('Error saving profile:', err);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    if (user) {
      setFormData({
        first_name: user?.first_name || '',
        last_name: user?.last_name || '',
        email: user?.email || '',
      });
    }
    setErrors({});
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setImageError('');

    if (!validateImageType(file)) {
      setImageError('Format file harus JPG atau PNG');
      return;
    }

    if (!validateImageSize(file)) {
      setImageError('Ukuran file maksimal 100 KB');
      return;
    }

    console.log('Uploading file:', file.name, file.size);

    try {
      const formDataImage = new FormData();
      formDataImage.append('file', file);

      const result = await dispatch(updateProfileImage(formDataImage));
      console.log('Upload image result:', result);

      if (result.type.includes('fulfilled')) {
        await dispatch(getProfile());
        console.log('Profile refreshed after image upload');
      }
    } catch (err) {
      console.error('Error uploading image:', err);
      setImageError('Gagal mengunggah foto');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex gap-3 animate-fade-in">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="font-semibold text-red-800">Error</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {successMessage && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex gap-3 animate-fade-in">
            <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
            <p className="text-green-700 font-semibold">{successMessage}</p>
          </div>
        )}

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <div className="flex flex-col items-center mb-12">
            <div className="relative group">
              <img
                src={user?.profile_image || profilePhoto}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-300"
                onError={(e) => {
                  console.error('Profile image failed to load:', e.target.src);
                  e.target.src = profilePhoto;
                }}
              />
              <label
                htmlFor="imageInput"
                className="absolute bottom-0 right-0 bg-blue-600 text-white p-2.5 rounded-full cursor-pointer hover:bg-blue-700 transition shadow-lg"
                title="Klik untuk mengubah foto"
              >
                <Upload size={18} />
              </label>
              <input
                id="imageInput"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                disabled={loading}
              />
            </div>

            {imageError && (
              <div className="mt-3 text-red-500 text-sm text-center bg-red-50 p-2 rounded">
                {imageError}
              </div>
            )}

            {loading && (
              <p className="text-blue-600 text-sm mt-2">Mengunggah foto...</p>
            )}

            <h1 className="text-3xl font-bold text-gray-900 mt-6">
              {formData.first_name} {formData.last_name}
            </h1>
          </div>

          {/* Form Fields */}
          <div className="space-y-6 mb-8">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={!isEditing || loading}
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition ${
                    isEditing
                      ? 'border-gray-300 focus:border-blue-600 focus:ring-blue-200'
                      : 'bg-gray-50 border-gray-300 cursor-not-allowed'
                  } ${errors.email ? 'border-red-500 focus:ring-red-200' : ''} disabled:opacity-60 text-gray-900 placeholder-gray-400`}
                  placeholder="Masukkan email"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-2">{errors.email}</p>
              )}
            </div>

            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama Depan</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  name="first_name"
                  value={formData.first_name}
                  onChange={handleChange}
                  disabled={!isEditing || loading}
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition ${
                    isEditing
                      ? 'border-gray-300 focus:border-blue-600 focus:ring-blue-200'
                      : 'bg-gray-50 border-gray-300 cursor-not-allowed'
                  } ${errors.first_name ? 'border-red-500 focus:ring-red-200' : ''} disabled:opacity-60 text-gray-900 placeholder-gray-400`}
                  placeholder="Masukkan nama depan"
                />
              </div>
              {errors.first_name && (
                <p className="text-red-500 text-sm mt-2">{errors.first_name}</p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Nama Belakang</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleChange}
                  disabled={!isEditing || loading}
                  className={`w-full pl-12 pr-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 transition ${
                    isEditing
                      ? 'border-gray-300 focus:border-blue-600 focus:ring-blue-200'
                      : 'bg-gray-50 border-gray-300 cursor-not-allowed'
                  } ${errors.last_name ? 'border-red-500 focus:ring-red-200' : ''} disabled:opacity-60 text-gray-900 placeholder-gray-400`}
                  placeholder="Masukkan nama belakang"
                />
              </div>
              {errors.last_name && (
                <p className="text-red-500 text-sm mt-2">{errors.last_name}</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            {!isEditing ? (
              <>
                <button
                  onClick={handleEditClick}
                  disabled={loading}
                  className="w-full border-2 border-red-600 text-red-600 py-3 rounded-lg font-semibold hover:bg-red-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  disabled={loading}
                  className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Menyimpan...' : 'Simpan'}
                </button>
                <button
                  onClick={handleCancel}
                  disabled={loading}
                  className="w-full bg-gray-300 text-gray-900 py-3 rounded-lg font-semibold hover:bg-gray-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Batalkan
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
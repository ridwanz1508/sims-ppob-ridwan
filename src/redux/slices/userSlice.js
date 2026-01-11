import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

export const updateProfile = createAsyncThunk(
  'user/updateProfile',
  async (profileData, { rejectWithValue }) => {
    try {
      console.log('Updating profile with data:', profileData);
      
      const response = await api.put('/profile/update', profileData);
      
      console.log('Update profile response:', response.data);

      const data = response.data?.data || response.data;
      return data;
    } catch (error) {
      console.error('Update profile error:', error.response?.data || error.message);
      return rejectWithValue(
        error.response?.data?.message || 'Gagal memperbarui profile'
      );
    }
  }
);

export const updateProfileImage = createAsyncThunk(
  'user/updateProfileImage',
  async (formData, { rejectWithValue }) => {
    try {
      console.log('Uploading profile image');

      const response = await api.put('/profile/image', formData);
      
      console.log('Update profile image response:', response.data);
      
      const data = response.data?.data || response.data;
      return data;
    } catch (error) {
      console.error('Update profile image error:', error.response?.data || error.message);
      return rejectWithValue(
        error.response?.data?.message || 'Gagal mengunggah foto profil'
      );
    }
  }
);

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.successMessage = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.successMessage = 'Profile berhasil diperbarui!';
        state.error = null;
        console.log('Profile updated successfully:', action.payload);
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.successMessage = null;
        console.log('Profile update failed:', action.payload);
      })
      
      // Update Profile Image
      .addCase(updateProfileImage.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(updateProfileImage.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.successMessage = 'Foto profil berhasil diperbarui!';
        state.error = null;
        console.log('Profile image updated successfully:', action.payload);
      })
      .addCase(updateProfileImage.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.successMessage = null;
        console.log('Profile image update failed:', action.payload);
      });
  },
});

export const { clearError, clearSuccess } = userSlice.actions;
export default userSlice.reducer;
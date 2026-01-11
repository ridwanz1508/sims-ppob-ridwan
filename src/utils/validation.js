export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validatePassword = (password) => {
  return password.length >= 8;
};

export const validatePhoneNumber = (phone) => {
  const regex = /^(\+62|62|0)[0-9]{9,12}$/;
  return regex.test(phone);
};

export const validateTopUpAmount = (amount) => {
  const num = parseInt(amount);
  return num >= 10000 && num <= 1000000;
};

export const validateImageSize = (file) => {
  const maxSize = 100 * 1024;
  return file.size <= maxSize;
};

export const validateImageType = (file) => {
  const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
  return validTypes.includes(file.type);
};

export const validateRequired = (value) => {
  return value && value.trim() !== '';
};

export const validateName = (name) => {
  return name && name.length >= 3;
};
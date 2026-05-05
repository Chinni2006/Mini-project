export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^[0-9]{10}$/;
  return phoneRegex.test(phone);
};

export const validateUniqueId = (uniqueId) => {
  return uniqueId && uniqueId.length >= 3;
};

export const validateAge = (age) => {
  return age > 0 && age < 120;
};

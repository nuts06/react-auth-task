export const validateName = (name) => {
  const trimmedName = name.trim();
  
  if (!trimmedName) {
    return 'Name is required';
  }
  
  const onlyLettersAndSpaces = /^[a-zA-Z\s]+$/;
  if (!onlyLettersAndSpaces.test(trimmedName)) {
    return 'Name should contain only alphabets';
  }
  
  return '';
};

export const validateUsername = (username) => {
  const trimmedUsername = username.trim();
  
  if (!trimmedUsername) {
    return 'Username is required';
  }
  
  const validCharacters = /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
  if (!validCharacters.test(trimmedUsername)) {
    return 'Username should contain alphanumeric values with special characters only';
  }
  
  return '';
};

export const validatePassword = (password, username = '') => {
  const trimmedPassword = password.trim();
  
  if (!trimmedPassword) {
    return 'Password is required';
  }
  
  const validCharacters = /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/;
  if (!validCharacters.test(trimmedPassword)) {
    return 'Password should contain alphanumeric values with special characters only';
  }
  
  if (trimmedPassword === username) {
    return 'Password should not be same as username';
  }
  
  return '';
};

export const validateConfirmPassword = (confirmPassword, password) => {
  const trimmedConfirmPassword = confirmPassword.trim();
  
  if (!trimmedConfirmPassword) {
    return 'Confirm password is required';
  }
  
  if (trimmedConfirmPassword !== password) {
    return 'Password must be same as password';
  }
  
  return '';
};

export const validateEmail = (email) => {
  const trimmedEmail = email.trim();
  
  if (!trimmedEmail) {
    return 'Email is required';
  }
  
  const emailFormat = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailFormat.test(trimmedEmail)) {
    return 'Please enter a valid email address';
  }
  
  return '';
};

export const validatePhone = (phone) => {
  const trimmedPhone = phone.trim();
  
  if (!trimmedPhone) {
    return 'Phone number is required';
  }
  
  const cleanPhone = trimmedPhone.replace(/[\s-]/g, '');
  const phoneFormat = /^\+[1-9]\d{1,14}$/;
  if (!phoneFormat.test(cleanPhone)) {
    return 'Please enter a valid phone number with country code (e.g., +1234567890)';
  }
  
  return '';
};

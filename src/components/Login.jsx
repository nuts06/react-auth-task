import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from './Input';
import Button from './Button';
import { validateUsername, validatePassword } from '../utils/validation';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field) => (e) => {
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    newErrors.username = validateUsername(formData.username);
    newErrors.password = validatePassword(formData.password, formData.username);
    setErrors(newErrors);
    return Object.values(newErrors).every(error => error === '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Login successful:', formData);
      alert('Login successful!');
    }
  };

  const handleSignUpClick = () => {
    navigate('/signup');
  };

  return (
    <div className="min-h-screen bg-teal-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        {/* Header */}
        <div className="bg-teal-700 text-white p-6 rounded-t-lg">
          <h1 className="text-4xl font-bold text-center">Login</h1>
          <p className="text-center text-teal-100 mt-2 text-lg">Sign in to continue</p>
        </div>

        {/* Form */}
        <div className="p-6">
          <form onSubmit={handleSubmit}>
            <Input
              label="USERNAME"
              value={formData.username}
              onChange={handleInputChange('username')}
              error={errors.username}
            />

            <Input
              label="NEW PASSWORD"
              type="password"
              value={formData.password}
              onChange={handleInputChange('password')}
              error={errors.password}
              showPasswordToggle={true}
            />

            <Button
              type="submit"
              className="w-full mb-4 cursor-pointer"
            >
              LOGIN
            </Button>
          </form>

          <div className="text-center">
            <span className="text-gray-600 text-lg">Don't have Account? </span>
            <Button
              variant="link"
              onClick={handleSignUpClick}
              className="p-0 cursor-pointer"
            >
              SignUp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

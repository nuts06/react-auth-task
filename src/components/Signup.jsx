import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from './Input';
import Button from './Button';
import { 
  validateName, 
  validateUsername, 
  validatePassword, 
  validateConfirmPassword, 
  validateEmail, 
  validatePhone 
} from '../utils/validation';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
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

    if (field === 'password' && formData.confirmPassword) {
      const confirmError = validateConfirmPassword(formData.confirmPassword, value);
      setErrors(prev => ({
        ...prev,
        confirmPassword: confirmError
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    newErrors.name = validateName(formData.name);
    newErrors.username = validateUsername(formData.username);
    newErrors.email = validateEmail(formData.email);
    newErrors.phone = validatePhone(formData.phone);
    newErrors.password = validatePassword(formData.password, formData.username);
    newErrors.confirmPassword = validateConfirmPassword(formData.confirmPassword, formData.password);
    setErrors(newErrors);
    return Object.values(newErrors).every(error => error === '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Signup successful:', formData);
      alert('Account created successfully!');
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen bg-teal-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-5xl">
        {/* Header */}
        <div className="bg-teal-700 text-white p-6 rounded-t-lg">
          <h1 className="text-3xl md:text-4xl font-bold text-center">Create new Account</h1>
        </div>

        {/* Form */}
        <div className="p-4 md:p-6">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                <Input
                  label="NAME"
                  value={formData.name}
                  onChange={handleInputChange('name')}
                  error={errors.name}
                />

                <Input
                  label="EMAIL"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange('email')}
                  error={errors.email}
                />

                <Input
                  label="NEW PASSWORD"
                  type="password"
                  value={formData.password}
                  onChange={handleInputChange('password')}
                  error={errors.password}
                  showPasswordToggle={true}
                />
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                <Input
                  label="USERNAME"
                  value={formData.username}
                  onChange={handleInputChange('username')}
                  error={errors.username}
                />

                <Input
                  label="PHONE NO."
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange('phone')}
                  error={errors.phone}
                />

                <Input
                  label="CONFIRM NEW PASSWORD"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange('confirmPassword')}
                  error={errors.confirmPassword}
                  showPasswordToggle={true}
                />
              </div>
            </div>

            <div className="flex justify-end mt-8">
              <Button
                type="submit"
                className="px-8 cursor-pointer"
              >
                SIGN UP
              </Button>
            </div>
          </form>

          <div className="text-center mt-8">
            <span className="text-gray-600 text-lg">Already have Account? </span>
            <Button
              variant="link"
              onClick={() => navigate('/')}
              className="p-0 cursor-pointer"
            >
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;

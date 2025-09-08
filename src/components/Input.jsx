import { useState } from 'react';

const Input = ({ 
  label,
  type = 'text',
  value,
  onChange,
  error,
  showPasswordToggle = false
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  let inputType = type;
  if (showPasswordToggle) {
    inputType = showPassword ? 'text' : 'password';
  }

  let labelClass = 'absolute left-3 transition-all duration-200 pointer-events-none uppercase font-medium';
  if (isFocused || value.length > 0) {
    labelClass += ' top-1 text-sm text-teal-600';
  } else {
    labelClass += ' top-1/2 transform -translate-y-1/2 text-lg text-gray-500';
  }

  let inputClass = 'w-full px-3 py-4 text-lg border-b-2 border-gray-300 bg-gray-50 focus:outline-none focus:border-teal-600 transition-all duration-200';
  if (error) {
    inputClass += ' border-red-500';
  }

  return (
    <div className="mb-4">
      <div className="relative">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder=""
          className={inputClass}
        />
        
        <label className={labelClass}>
          {label}
        </label>

        {showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showPassword ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            )}
          </button>
        )}
      </div>
      
      {error && (
        <p className="text-red-500 text-base mt-1">{error}</p>
      )}
    </div>
  );
};

export default Input;

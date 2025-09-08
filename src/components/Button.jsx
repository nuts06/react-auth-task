const Button = ({ 
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false
}) => {
  let buttonClass = 'px-6 py-3 rounded-lg font-medium text-lg uppercase transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';

  if (variant === 'primary') {
    buttonClass += ' bg-teal-700 text-white hover:bg-teal-800 focus:ring-teal-500';
  } else if (variant === 'secondary') {
    buttonClass += ' bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-500';
  } else if (variant === 'link') {
    buttonClass += ' text-teal-600 hover:text-teal-800 underline focus:ring-teal-500';
  }

  if (disabled) {
    buttonClass += ' opacity-50 cursor-not-allowed';
  }

  if (className) {
    buttonClass += ` ${className}`;
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClass}
    >
      {children}
    </button>
  );
};

export default Button;

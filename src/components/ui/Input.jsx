import { forwardRef } from 'react';

const Input = forwardRef(({
    label,
    error,
    className = '',
    type = 'text',
    ...props
}, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    {label}
                </label>
            )}
            <input
                ref={ref}
                type={type}
                className={`
          w-full px-4 py-2.5 
          bg-nexavvy-dark-card 
          border ${error ? 'border-red-500' : 'border-nexavvy-cyan/30'}
          rounded-lg 
          text-white 
          placeholder-gray-500
          focus:outline-none 
          focus:ring-2 
          focus:ring-nexavvy-cyan 
          focus:border-transparent
          transition-all duration-200
          ${className}
        `}
                {...props}
            />
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

Input.displayName = 'Input';

export default Input;

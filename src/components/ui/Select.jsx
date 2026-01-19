import { forwardRef } from 'react';

const Select = forwardRef(({
    label,
    error,
    options = [],
    className = '',
    placeholder = 'Select an option',
    ...props
}, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    {label}
                </label>
            )}
            <select
                ref={ref}
                className={`
          w-full px-4 py-2.5 
          bg-nexavvy-dark-card 
          border ${error ? 'border-red-500' : 'border-nexavvy-cyan/30'}
          rounded-lg 
          text-white 
          focus:outline-none 
          focus:ring-2 
          focus:ring-nexavvy-cyan 
          focus:border-transparent
          transition-all duration-200
          cursor-pointer
          ${className}
        `}
                {...props}
            >
                {placeholder && (
                    <option value="" disabled>
                        {placeholder}
                    </option>
                )}
                {options.map((option) => (
                    <option
                        key={option.value}
                        value={option.value}
                        className="bg-nexavvy-dark-card text-white"
                    >
                        {option.label}
                    </option>
                ))}
            </select>
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

Select.displayName = 'Select';

export default Select;

import { forwardRef } from 'react';

const Textarea = forwardRef(({
    label,
    error,
    className = '',
    rows = 4,
    ...props
}, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-sm font-medium text-gray-300 mb-2">
                    {label}
                </label>
            )}
            <textarea
                ref={ref}
                rows={rows}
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
          resize-vertical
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

Textarea.displayName = 'Textarea';

export default Textarea;

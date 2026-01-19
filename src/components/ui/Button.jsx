export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    type = 'button',
    onClick,
    ...props
}) {
    const baseStyles = 'font-medium rounded-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
        primary: 'bg-gradient-nexavvy hover:bg-gradient-nexavvy-hover text-white shadow-lg hover:shadow-xl',
        secondary: 'bg-nexavvy-dark-card hover:bg-nexavvy-dark-secondary text-white border border-nexavvy-cyan/30',
        outline: 'border-2 border-nexavvy-cyan text-nexavvy-cyan hover:bg-nexavvy-cyan hover:text-white',
        ghost: 'text-nexavvy-cyan hover:bg-nexavvy-cyan/10',
        danger: 'bg-red-600 hover:bg-red-700 text-white',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-6 py-2.5 text-base',
        lg: 'px-8 py-3 text-lg',
    };

    return (
        <button
            type={type}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
}

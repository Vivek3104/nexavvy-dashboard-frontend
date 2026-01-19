export default function Card({
    children,
    className = '',
    hover = false,
    ...props
}) {
    return (
        <div
            className={`
        bg-nexavvy-dark-card 
        border border-nexavvy-cyan/20 
        rounded-xl 
        p-6 
        ${hover ? 'card-hover' : ''}
        ${className}
      `}
            {...props}
        >
            {children}
        </div>
    );
}

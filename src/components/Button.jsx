import './Button.css';

const Button = ({
    children,
    onClick,
    variant = 'primary',
    loading = false,
    disabled = false,
    type = 'button',
    className = ''
}) => {
    return (
        <button
            type={type}
            className={`btn btn-${variant} ${loading ? 'loading' : ''} ${className}`}
            onClick={onClick}
            disabled={disabled || loading}
        >
            {loading ? (
                <span className="btn-spinner"></span>
            ) : (
                children
            )}
        </button>
    );
};

export default Button;

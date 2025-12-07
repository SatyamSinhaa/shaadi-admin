import './Card.css';

const Card = ({ children, className = '', hover = false }) => {
    return (
        <div className={`card glass ${hover ? 'hover-lift' : ''} ${className}`}>
            {children}
        </div>
    );
};

export default Card;

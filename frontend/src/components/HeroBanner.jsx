import '../css/HeroBanner.css';

function HeroBanner() {
    return (
        <div className="hero-banner">
            <div className="hero-content">
                <h1 className="hero-title">🎵 Encuentra tus eventos favoritos</h1>
                <p className="hero-subtitle">
                    Descubre conciertos, festivales y eventos en vivo cerca de ti
                </p>
                <div className="hero-features">
                    <div className="feature">
                        <span className="feature-icon">🎤</span>
                        <span>Miles de eventos</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">🎫</span>
                        <span>Compra segura</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">⚡</span>
                        <span>Entradas al instante</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HeroBanner;

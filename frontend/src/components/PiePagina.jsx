import '../css/Footer.css';

function PiePagina(){
    return(
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>🎫 Ticketmaster</h3>
                    <p>Tu plataforma de confianza para comprar entradas</p>
                </div>
                
                <div className="footer-section">
                    <h4>Enlaces rápidos</h4>
                    <ul>
                        <li><a href="#eventos">Eventos</a></li>
                        <li><a href="#artistas">Artistas</a></li>
                        <li><a href="#recintos">Recintos</a></li>
                        <li><a href="#ayuda">Ayuda</a></li>
                    </ul>
                </div>
                
                <div className="footer-section">
                    <h4>Contacto</h4>
                    <ul>
                        <li>📧 info@ticketmaster.es</li>
                        <li>📱 +34 900 123 456</li>
                        <li>📍 Madrid, España</li>
                    </ul>
                </div>
                
                <div className="footer-section">
                    <h4>Síguenos</h4>
                    <div className="social-links">
                        <a href="#" aria-label="Facebook">📘</a>
                        <a href="#" aria-label="Twitter">🐦</a>
                        <a href="#" aria-label="Instagram">📷</a>
                        <a href="#" aria-label="YouTube">📺</a>
                    </div>
                </div>
            </div>
            
            <div className="footer-bottom">
                <p>&copy; 2025 Ticketmaster. Todos los derechos reservados.</p>
            </div>
        </footer>
    )
}

export default PiePagina;
import '../css/EventCard.css';

function EventCard({ event }) {
    const getEventImage = () => {
        if (event.images && event.images.length > 0) {
            // Buscar imagen de mejor calidad
            const image = event.images.find(img => img.width > 500) || event.images[0];
            return image.url;
        }
        return 'https://via.placeholder.com/300x200?text=Sin+Imagen';
    };

    const getEventDate = () => {
        if (event.dates?.start?.localDate) {
            const date = new Date(event.dates.start.localDate);
            return date.toLocaleDateString('es-ES', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
        }
        return 'Fecha por confirmar';
    };

    const getEventTime = () => {
        if (event.dates?.start?.localTime) {
            return event.dates.start.localTime;
        }
        return '';
    };

    const getVenue = () => {
        if (event._embedded?.venues && event._embedded.venues.length > 0) {
            const venue = event._embedded.venues[0];
            return `${venue.name}${venue.city?.name ? ', ' + venue.city.name : ''}`;
        }
        return 'Lugar por confirmar';
    };

    const getPriceRange = () => {
        if (event.priceRanges && event.priceRanges.length > 0) {
            const price = event.priceRanges[0];
            if (price.min && price.max) {
                return `${price.min} - ${price.max} ${price.currency || '€'}`;
            } else if (price.min) {
                return `Desde ${price.min} ${price.currency || '€'}`;
            }
        }
        return 'Precio por confirmar';
    };

    const getGenre = () => {
        if (event.classifications && event.classifications.length > 0) {
            const classification = event.classifications[0];
            const genre = classification.genre?.name;
            const subGenre = classification.subGenre?.name;
            return genre && genre !== 'Undefined' ? genre : 
                   subGenre && subGenre !== 'Undefined' ? subGenre : 
                   'General';
        }
        return 'General';
    };

    return (
        <div className="event-card">
            <div className="event-image-container">
                <img src={getEventImage()} alt={event.name} className="event-image" />
                <span className="event-genre-badge">{getGenre()}</span>
            </div>
            
            <div className="event-content">
                <h3 className="event-title">{event.name}</h3>
                
                <div className="event-details">
                    <div className="event-detail-item">
                        <span className="icon">📅</span>
                        <span>{getEventDate()}</span>
                    </div>
                    
                    {getEventTime() && (
                        <div className="event-detail-item">
                            <span className="icon">🕐</span>
                            <span>{getEventTime()}</span>
                        </div>
                    )}
                    
                    <div className="event-detail-item">
                        <span className="icon">📍</span>
                        <span>{getVenue()}</span>
                    </div>
                    
                    <div className="event-detail-item">
                        <span className="icon">💰</span>
                        <span>{getPriceRange()}</span>
                    </div>
                </div>

                <div className="event-actions">
                    <a 
                        href={'evento/'+event.id} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn-details"
                    >
                        Ver detalles
                    </a>
                    <button className="btn-tickets">
                        Comprar entradas
                    </button>
                </div>
            </div>
        </div>
    );
}

export default EventCard;

import { Router } from 'express';
import { EventController } from '../../Controllers/eventController.js';

export const createEventRouter = ({ EventModel }) => {
    const EventRouter = Router();
    const eventController = new EventController({ EventModel });

    // GET /eventos - Obtener todos los eventos
    EventRouter.get('/', eventController.getAll);

    // GET /eventos/generos - Obtener todos los géneros disponibles
    EventRouter.get('/generos', eventController.getAllGenres);
    
    // GET /eventos/generos?genero=xxx - Buscar eventos por género (debe usar query params)
    // Nota: Esta ruta usa el mismo path '/generos' pero detecta si hay query param 'genero'
    
    // GET /eventos/artista - Buscar eventos por artista
    EventRouter.get('/artista', eventController.getByArtist);

    // GET /eventos/tipo/:tipo - Obtener eventos por tipo
    EventRouter.get('/tipo/:tipo', eventController.getByType);

    // GET /eventos/:id - Obtener detalles de un evento
    EventRouter.get('/:id', eventController.getById);

    return EventRouter;
};

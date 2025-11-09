import { Router } from 'express';
import { VenueController } from '../../Controllers/venueController.js';

export const createVenueRouter = ({ VenueModel }) => {
    const VenueRouter = Router();
    const venueController = new VenueController({ VenueModel });

    // GET /eventos/recintos - Obtener todos los recintos
    VenueRouter.get('/', venueController.getAll);

    // GET /eventos/recintos/:id - Obtener detalles de un recinto
    VenueRouter.get('/:id', venueController.getById);

    return VenueRouter;
};

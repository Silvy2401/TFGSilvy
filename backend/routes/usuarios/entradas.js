import { Router } from 'express';
import { TicketController } from '../../Controllers/ticketController.js';

export const createTicketRouter = ({ TicketModel }) => {
    const TicketRouter = Router();
    const ticketController = new TicketController({ TicketModel });

    // GET /usuarios/:userId/entradas - Obtener todas las entradas
    TicketRouter.get('/:userId/entradas', ticketController.getUserTickets);

    // GET /usuarios/:userId/entradas/compradas - Obtener entradas compradas
    TicketRouter.get('/:userId/entradas/compradas', ticketController.getPurchasedTickets);

    // GET /usuarios/:userId/carrito - Obtener carrito
    TicketRouter.get('/:userId/carrito', ticketController.getCart);

    // POST /usuarios/:userId/carrito - Agregar al carrito
    TicketRouter.post('/:userId/carrito', ticketController.addToCart);

    // DELETE /usuarios/:userId/carrito/:itemId - Eliminar del carrito
    TicketRouter.delete('/:userId/carrito/:itemId', ticketController.removeFromCart);

    // POST /usuarios/:userId/comprar - Realizar compra
    TicketRouter.post('/:userId/comprar', ticketController.purchaseTickets);

    return TicketRouter;
};

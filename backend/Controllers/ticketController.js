import axios from 'axios';

const TICKETMASTER_API_KEY = process.env.TICKETMASTER_API_KEY;
const TICKETMASTER_API_URL = 'https://app.ticketmaster.com/discovery/v2/';

export class TicketController {
    constructor({ TicketModel }) {
        this.TicketModel = TicketModel;
    }

    // Función auxiliar para obtener el precio real del evento desde Ticketmaster
    getPriceFromEvent = async (eventoId) => {
        try {
            const response = await axios.get(`${TICKETMASTER_API_URL}events/${eventoId}.json`, {
                params: { apikey: TICKETMASTER_API_KEY }
            });

            const event = response.data;
            
            // Intentar obtener el precio de diferentes lugares
            if (event.priceRanges && event.priceRanges.length > 0) {
                // Usar el precio mínimo como base
                return {
                    min: event.priceRanges[0].min || 0,
                    max: event.priceRanges[0].max || 0,
                    currency: event.priceRanges[0].currency || 'EUR'
                };
            }

            // Si no hay precios disponibles, retornar un precio por defecto
            return { min: 0, max: 0, currency: 'EUR' };
        } catch (error) {
            console.error('Error al obtener precio del evento:', error.message);
            // Retornar precio por defecto si hay error
            return { min: 0, max: 0, currency: 'EUR' };
        }
    }

    // GET /usuarios/:userId/entradas - Obtener todas las entradas del usuario
    getUserTickets = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId } = req.params;
            const tickets = await this.TicketModel.getByUserId({ userId });
            res.status(200).json(tickets);

        } catch (error) {
            console.error('Error al obtener entradas:', error);
            res.status(500).json({ error: 'Error al obtener entradas', detalles: error.message });
        }
    }

    // GET /usuarios/:userId/entradas/compradas - Obtener entradas compradas
    getPurchasedTickets = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId } = req.params;
            const tickets = await this.TicketModel.getPurchasedByUserId({ userId });
            res.status(200).json(tickets);

        } catch (error) {
            console.error('Error al obtener entradas compradas:', error);
            res.status(500).json({ error: 'Error al obtener entradas compradas', detalles: error.message });
        }
    }

    // GET /usuarios/:userId/carrito - Obtener carrito del usuario
    getCart = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId } = req.params;
            const cart = await this.TicketModel.getCartByUserId({ userId });
            res.status(200).json(cart);

        } catch (error) {
            console.error('Error al obtener carrito:', error);
            res.status(500).json({ error: 'Error al obtener carrito', detalles: error.message });
        }
    }

    // POST /usuarios/:userId/carrito - Agregar entrada al carrito
    addToCart = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId } = req.params;
            const { evento_id, evento_nombre, evento_fecha, evento_imagen, cantidad } = req.body;

            if (!evento_id || !evento_nombre || !cantidad) {
                return res.status(400).json({ error: 'Faltan campos obligatorios (evento_id, evento_nombre, cantidad)' });
            }

            // Obtener el precio real del evento desde Ticketmaster
            const priceInfo = await this.getPriceFromEvent(evento_id);
            
            // Usar el precio mínimo como precio de la entrada
            // Si no hay precio disponible, se puede establecer un precio por defecto o retornar error
            const precio = priceInfo.min || 0;

            if (precio === 0) {
                return res.status(400).json({ 
                    error: 'No se pudo obtener el precio del evento',
                    info: 'Este evento no tiene información de precios disponible en Ticketmaster'
                });
            }

            await this.TicketModel.addToCart({ 
                userId, 
                evento_id, 
                evento_nombre, 
                evento_fecha, 
                evento_imagen, 
                precio, 
                cantidad,
                currency: priceInfo.currency
            });

            res.status(201).json({ 
                message: 'Entrada agregada al carrito',
                precio: precio,
                currency: priceInfo.currency,
                precio_rango: `${priceInfo.min} - ${priceInfo.max} ${priceInfo.currency}`
            });

        } catch (error) {
            console.error('Error al agregar al carrito:', error);
            res.status(500).json({ error: 'Error al agregar al carrito', detalles: error.message });
        }
    }

    // DELETE /usuarios/:userId/carrito/:itemId - Eliminar entrada del carrito
    removeFromCart = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId, itemId } = req.params;
            await this.TicketModel.removeFromCart({ userId, itemId });
            res.status(200).json({ message: 'Entrada eliminada del carrito' });

        } catch (error) {
            console.error('Error al eliminar del carrito:', error);
            res.status(500).json({ error: 'Error al eliminar del carrito', detalles: error.message });
        }
    }

    // POST /usuarios/:userId/comprar - Realizar compra de entradas del carrito
    purchaseTickets = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        try {
            const { userId } = req.params;
            const result = await this.TicketModel.purchaseFromCart({ userId });
            
            res.status(200).json({ 
                message: 'Compra realizada exitosamente',
                entradas_compradas: result.ticketsPurchased
            });

        } catch (error) {
            console.error('Error al realizar compra:', error);
            res.status(500).json({ error: 'Error al realizar compra', detalles: error.message });
        }
    }
}

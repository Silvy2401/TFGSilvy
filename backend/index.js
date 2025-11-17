import express, { json } from 'express';
import { createEventRouter } from './routes/eventos/eventos.js';
import { createVenueRouter } from './routes/eventos/recintos.js';
import { createUserRouter } from './routes/usuarios/usuarios.js';
import { createTicketRouter } from './routes/usuarios/entradas.js';
import 'dotenv/config';

export const createApp = ({ EventModel, VenueModel, UserModel, TicketModel }) => {

    const app = express();

    // Configuración de CORS para permitir peticiones del frontend
    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
        
        // Manejar preflight requests
        if (req.method === 'OPTIONS') {
            return res.sendStatus(200);
        }
        
        next();
    });

    app.use((req, res, next) => {
        console.log(`${req.method} - ${req.url}`);
        next();
    });

    app.use(json());

    // IMPORTANTE: Las rutas más específicas deben ir ANTES que las más generales
    
    // Rutas de recintos (venues) - DEBE IR ANTES de /eventos
    app.use('/eventos/recintos', createVenueRouter({ VenueModel }));
    
    // Rutas de eventos
    app.use('/eventos', createEventRouter({ EventModel }));
    
    // Rutas de usuarios
    app.use('/usuarios', createUserRouter({ UserModel }));
    
    // Rutas de entradas (tickets)
    app.use('/usuarios', createTicketRouter({ TicketModel }));



    // Rutas de entradas (tickets)
    app.use('/usuarios', createTicketRouter({ TicketModel }));

    app.listen(1234, () => {
        console.log(`Escuchando en: http://localhost:1234`);
    });
};

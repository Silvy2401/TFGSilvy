// IMPORTANTE: dotenv debe cargarse ANTES de cualquier otro módulo
import 'dotenv/config';

import { createApp } from "./index.js";
import { UserModel } from "./Models/mysql/userModel.js";
import { TicketModel } from "./Models/mysql/ticketModel.js";

// Los modelos de Event y Venue no necesitan archivo específico ya que
// solo hacen llamadas a la API de Ticketmaster, no a la base de datos
createApp({
    EventModel: null,  // No se usa, las llamadas son directas a la API
    VenueModel: null,  // No se usa, las llamadas son directas a la API
    UserModel: UserModel,
    TicketModel: TicketModel
});

import axios from 'axios';

const TICKETMASTER_API_KEY = process.env.TICKETMASTER_API_KEY;
const TICKETMASTER_API_URL = 'https://app.ticketmaster.com/discovery/v2/';

export class VenueController {
    constructor({ VenueModel }) {
        this.VenueModel = VenueModel;
    }

    // GET /eventos/recintos - Obtener todos los recintos
    getAll = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        const { keyword, city, stateCode, countryCode, page, size } = req.query;

        if (!TICKETMASTER_API_KEY) {
            return res.status(500).json({ error: 'Token de Ticketmaster no configurado' });
        }

        try {
            const options = {
                params: {
                    apikey: TICKETMASTER_API_KEY,
                    keyword: keyword,
                    // La API de Ticketmaster para venues usa 'stateCode' en lugar de 'city'
                    // Ejemplo: stateCode=MA (Madrid), stateCode=CA (California)
                    stateCode: stateCode,
                    countryCode: countryCode,
                    page: page || 0,
                    size: size || 20
                }
            };

            // Si se proporciona 'city', lo usamos como 'keyword' si no hay keyword ya
            if (city && !keyword) {
                options.params.keyword = city;
            }

            const response = await axios.get(`${TICKETMASTER_API_URL}venues.json`, options);
            res.status(200).json(response.data);

        } catch (error) {
            console.error('Error al buscar recintos:', error.response ? error.response.data : error.message);
            res.status(error.response ? error.response.status : 500).json({
                error: 'Error al buscar recintos',
                detalles: error.response ? error.response.data : null,
            });
        }
    }

    // GET /eventos/recintos/:id - Obtener detalles de un recinto específico
    getById = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        const { id } = req.params;

        if (!TICKETMASTER_API_KEY) {
            return res.status(500).json({ error: 'Token de Ticketmaster no configurado' });
        }

        try {
            const response = await axios.get(`${TICKETMASTER_API_URL}venues/${id}.json`, {
                params: {
                    apikey: TICKETMASTER_API_KEY
                }
            });

            res.status(200).json(response.data);

        } catch (error) {
            console.error('Error al obtener detalles del recinto:', error.response ? error.response.data : error.message);
            res.status(error.response ? error.response.status : 500).json({
                error: 'Error al obtener detalles del recinto',
                detalles: error.response ? error.response.data : null,
            });
        }
    }
}

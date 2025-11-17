import axios from 'axios';

const TICKETMASTER_API_KEY = process.env.TICKETMASTER_API_KEY;
const TICKETMASTER_API_URL = 'https://app.ticketmaster.com/discovery/v2/';

export class EventController {
    constructor({ EventModel }) {
        this.EventModel = EventModel;
    }

    // GET /eventos - Obtener todos los eventos
    getAll = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        const { keyword, city, classificationName, countryCode, page, size } = req.query;

        if (!TICKETMASTER_API_KEY) {
            return res.status(500).json({ error: 'Token de Ticketmaster no configurado' });
        }

        try {
            // Obtener la fecha y hora actual en formato correcto para Ticketmaster (YYYY-MM-DDTHH:mm:ssZ)
            const fechaActual = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
            
            const options = {
                params: {
                    apikey: TICKETMASTER_API_KEY,
                    sort: 'date,asc',
                    page: page || 0,
                    size: size || 20,
                    keyword: keyword,
                    city: city,
                    classificationName: classificationName,
                    countryCode: countryCode,
                    startDateTime: fechaActual // Filtrar solo eventos desde ahora en adelante
                }
            };

            console.log('Fecha actual para filtro:', fechaActual);
            const response = await axios.get(`${TICKETMASTER_API_URL}events.json`, options);
            res.status(200).json(response.data);

        } catch (error) {
            console.error('Error al buscar eventos en Ticketmaster:', error.response ? error.response.data : error.message);
            res.status(error.response ? error.response.status : 500).json({
                error: 'Error al contactar la API de Ticketmaster',
                detalles: error.response ? error.response.data : null,
            });
        }
    }

    // GET /eventos/:id - Obtener detalles de un evento específico
    getById = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        const { id } = req.params;

        if (!TICKETMASTER_API_KEY) {
            return res.status(500).json({ error: 'Token de Ticketmaster no configurado' });
        }

        try {
            const response = await axios.get(`${TICKETMASTER_API_URL}events/${id}.json`, {
                params: {
                    apikey: TICKETMASTER_API_KEY
                }
            });

            res.status(200).json(response.data);

        } catch (error) {
            console.error('Error al obtener detalles del evento:', error.response ? error.response.data : error.message);
            res.status(error.response ? error.response.status : 500).json({
                error: 'Error al obtener detalles del evento',
                detalles: error.response ? error.response.data : null,
            });
        }
    }

    // GET /eventos/artista - Buscar eventos por artista
    getByArtist = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        const { nombreArtista, city, countryCode, page, size } = req.query;

        if (!TICKETMASTER_API_KEY) {
            return res.status(500).json({ error: 'Token de Ticketmaster no configurado' });
        }

        if (!nombreArtista) {
            return res.status(400).json({ error: 'Se requiere el parámetro "nombreArtista"' });
        }

        let artistId = null;

        // Paso 1: Buscar el ID del artista
        try {
            const attractionOptions = {
                params: {
                    apikey: TICKETMASTER_API_KEY,
                    keyword: nombreArtista,
                    countryCode: countryCode
                }
            };

            const attractionResponse = await axios.get(`${TICKETMASTER_API_URL}attractions.json`, attractionOptions);

            if (attractionResponse.data._embedded && attractionResponse.data._embedded.attractions) {
                artistId = attractionResponse.data._embedded.attractions[0].id;
                console.log(`Artista encontrado: ${nombreArtista}, ID: ${artistId}`);
            } else {
                return res.status(200).json({ 
                    _embedded: { events: [] }, 
                    page: { totalElements: 0, totalPages: 0, number: 0, size: 20 } 
                });
            }

        } catch (error) {
            console.error('Error al buscar el ID del artista:', error.response ? error.response.data : error.message);
            return res.status(500).json({
                error: 'Error al contactar la API de Ticketmaster (Paso 1)',
                detalles: error.response ? error.response.data : null
            });
        }

        // Paso 2: Buscar eventos con el ID del artista
        try {
            // Obtener la fecha y hora actual en formato correcto para Ticketmaster (YYYY-MM-DDTHH:mm:ssZ)
            const fechaActual = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
            
            const eventOptions = {
                params: {
                    apikey: TICKETMASTER_API_KEY,
                    attractionId: artistId,
                    city: city,
                    countryCode: countryCode,
                    sort: 'date,asc',
                    page: page || 0,
                    size: size || 20,
                    startDateTime: fechaActual // Filtrar solo eventos desde ahora en adelante
                }
            };

            const eventResponse = await axios.get(`${TICKETMASTER_API_URL}events.json`, eventOptions);
            res.status(200).json(eventResponse.data);

        } catch (error) {
            console.error('Error al buscar eventos por ID:', error.response ? error.response.data : error.message);
            return res.status(500).json({
                error: 'Error al contactar la API de Ticketmaster (Paso 2)',
                detalles: error.response ? error.response.data : null
            });
        }
    }

    // GET /eventos/tipo/:tipo - Obtener eventos por tipo (música, deportes, etc.)
    getByType = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        const { tipo } = req.params;
        const { city, countryCode, page, size } = req.query;

        if (!TICKETMASTER_API_KEY) {
            return res.status(500).json({ error: 'Token de Ticketmaster no configurado' });
        }

        try {
            // Obtener la fecha y hora actual en formato correcto para Ticketmaster (YYYY-MM-DDTHH:mm:ssZ)
            const fechaActual = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
            
            const options = {
                params: {
                    apikey: TICKETMASTER_API_KEY,
                    classificationName: tipo,
                    city: city,
                    countryCode: countryCode,
                    sort: 'date,asc',
                    page: page || 0,
                    size: size || 20,
                    startDateTime: fechaActual // Filtrar solo eventos desde ahora en adelante
                }
            };

            const response = await axios.get(`${TICKETMASTER_API_URL}events.json`, options);
            res.status(200).json(response.data);

        } catch (error) {
            console.error('Error al buscar eventos por tipo:', error.response ? error.response.data : error.message);
            res.status(error.response ? error.response.status : 500).json({
                error: 'Error al buscar eventos por tipo',
                detalles: error.response ? error.response.data : null,
            });
        }
    }

    // GET /eventos/generos - Obtener todos los géneros disponibles O buscar eventos por género
    getAllGenres = async (req, res) => {
        res.header('Access-Control-Allow-Origin', '*');

        if (!TICKETMASTER_API_KEY) {
            return res.status(500).json({ error: 'Token de Ticketmaster no configurado' });
        }

        const { genero, city, countryCode, page, size } = req.query;

        // Si se proporciona el parámetro 'genero' (nombre del género), buscar eventos por ese género
        if (genero) {
            let genreId = null;

            // Paso 1: Buscar el ID del género por su nombre usando classifications
            try {
                const classificationsResponse = await axios.get(`${TICKETMASTER_API_URL}classifications.json`, {
                    params: {
                        apikey: TICKETMASTER_API_KEY,
                        size: 500
                    }
                });

                // Buscar en todas las clasificaciones y sus géneros
                if (classificationsResponse.data._embedded && classificationsResponse.data._embedded.classifications) {
                    for (const classification of classificationsResponse.data._embedded.classifications) {
                        if (classification.segment && classification.segment._embedded && classification.segment._embedded.genres) {
                            const foundGenre = classification.segment._embedded.genres.find(g => 
                                g.name.toLowerCase() === genero.toLowerCase() || 
                                g.name.toLowerCase().includes(genero.toLowerCase())
                            );

                            if (foundGenre) {
                                genreId = foundGenre.id;
                                console.log(`Género encontrado: ${foundGenre.name}, ID: ${genreId}`);
                                break;
                            }
                        }
                    }

                    if (!genreId) {
                        return res.status(200).json({
                            _embedded: { events: [] },
                            page: { totalElements: 0, totalPages: 0, number: 0, size: 20 },
                            mensaje: `No se encontró el género "${genero}"`
                        });
                    }
                }

            } catch (error) {
                console.error('Error al buscar el género:', error.response ? error.response.data : error.message);
                return res.status(500).json({
                    error: 'Error al buscar el género',
                    detalles: error.response ? error.response.data : null,
                });
            }

            // Paso 2: Buscar eventos con el ID del género encontrado
            if (genreId) {
                try {
                    // Obtener la fecha y hora actual en formato correcto para Ticketmaster (YYYY-MM-DDTHH:mm:ssZ)
                    const fechaActual = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
                    
                    const options = {
                        params: {
                            apikey: TICKETMASTER_API_KEY,
                            classificationId: genreId,
                            city: city,
                            countryCode: countryCode,
                            sort: 'date,asc',
                            page: page || 0,
                            size: size || 20,
                            startDateTime: fechaActual // Filtrar solo eventos desde ahora en adelante
                        }
                    };

                    const response = await axios.get(`${TICKETMASTER_API_URL}events.json`, options);
                    return res.status(200).json(response.data);

                } catch (error) {
                    console.error('Error al buscar eventos por género:', error.response ? error.response.data : error.message);
                    return res.status(error.response ? error.response.status : 500).json({
                        error: 'Error al buscar eventos por género',
                        detalles: error.response ? error.response.data : null,
                    });
                }
            }
        }

        // Si NO se proporciona 'genero', devolver la lista completa de géneros
        try {
            const response = await axios.get(`${TICKETMASTER_API_URL}classifications.json`, {
                params: {
                    apikey: TICKETMASTER_API_KEY,
                    size: 500
                }
            });

            // Extraer todos los géneros de las clasificaciones
            const genres = [];
            if (response.data._embedded && response.data._embedded.classifications) {
                response.data._embedded.classifications.forEach(classification => {
                    if (classification.segment && classification.segment._embedded && classification.segment._embedded.genres) {
                        classification.segment._embedded.genres.forEach(genre => {
                            // Evitar duplicados
                            if (!genres.find(g => g.id === genre.id)) {
                                genres.push({
                                    id: genre.id,
                                    name: genre.name,
                                    _links: genre._links
                                });
                            }
                        });
                    }
                });
            }

            // Devolver en formato similar a la API de Ticketmaster
            res.status(200).json({
                _embedded: {
                    genres: genres
                },
                page: {
                    size: genres.length,
                    totalElements: genres.length,
                    totalPages: 1,
                    number: 0
                }
            });

        } catch (error) {
            console.error('Error al obtener géneros:', error.response ? error.response.data : error.message);
            res.status(error.response ? error.response.status : 500).json({
                error: 'Error al obtener géneros',
                detalles: error.response ? error.response.data : null,
            });
        }
    }
}

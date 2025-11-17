import { useState, useEffect } from 'react';
import EventCard from './EventCard';
import SearchBar from './SearchBar';
import HeroBanner from './HeroBanner';
import '../css/EventsList.css';

function EventsList() {
    const [todosLosEventos, setTodosLosEventos] = useState([]);
    const [eventosDestacados, setEventosDestacados] = useState([]);
    const [cargandoDatos, setCargandoDatos] = useState(true);
    const [hayError, setHayError] = useState(null);
    const [paginaActual, setPaginaActual] = useState(0);
    const [hayMasPaginas, setHayMasPaginas] = useState(true);
    const [busquedaActual, setBusquedaActual] = useState(null);

    const URL_DEL_BACKEND = 'http://localhost:1234';

    // Función para buscar eventos destacados (los primeros 6 eventos populares)
    const buscarEventosDestacados = async () => {
        try {
            const respuesta = await fetch(`${URL_DEL_BACKEND}/eventos?page=0&size=6&countryCode=ES&sort=relevance,desc`);
            
            if (respuesta.ok) {
                const datos = await respuesta.json();
                console.log('Eventos destacados recibidos:', datos);
                
                if (datos._embedded && datos._embedded.events) {
                    setEventosDestacados(datos._embedded.events);
                }
            }
        } catch (error) {
            console.error('Error al cargar eventos destacados:', error);
        }
    };

    // Función principal para buscar eventos
    const buscarEventos = async (parametrosDeBusqueda = null, numeroDePagina = 0) => {
        setCargandoDatos(true);
        setHayError(null);

        try {
            let urlCompleta = `${URL_DEL_BACKEND}/eventos?page=${numeroDePagina}&size=20`;
            
            // Si hay parámetros de búsqueda, construir la URL apropiada
            if (parametrosDeBusqueda) {
                switch (parametrosDeBusqueda.tipoDeBusqueda) {
                    case 'todos':
                        // Mostrar todos, pero permitir filtrar por ciudad y país
                        break;
                    case 'palabraClave':
                        urlCompleta += `&keyword=${encodeURIComponent(parametrosDeBusqueda.valorBuscado)}`;
                        break;
                    case 'artista':
                        urlCompleta = `${URL_DEL_BACKEND}/eventos/artista?nombreArtista=${encodeURIComponent(parametrosDeBusqueda.valorBuscado)}&page=${numeroDePagina}&size=20`;
                        break;
                    case 'genero':
                        urlCompleta = `${URL_DEL_BACKEND}/eventos/generos?genero=${encodeURIComponent(parametrosDeBusqueda.valorBuscado)}&page=${numeroDePagina}&size=20`;
                        break;
                    case 'tipo':
                        urlCompleta = `${URL_DEL_BACKEND}/eventos/tipo/${encodeURIComponent(parametrosDeBusqueda.tipoDeEvento)}?page=${numeroDePagina}&size=20`;
                        break;
                }

                // Añadir ciudad si está presente (para todos los tipos de búsqueda)
                if (parametrosDeBusqueda.ciudad) {
                    const separador = urlCompleta.includes('?') ? '&' : '?';
                    urlCompleta += `${separador}city=${encodeURIComponent(parametrosDeBusqueda.ciudad)}`;
                }

                // Añadir país si está presente (para todos los tipos de búsqueda)
                if (parametrosDeBusqueda.pais) {
                    const separador = urlCompleta.includes('?') ? '&' : '?';
                    urlCompleta += `${separador}countryCode=${encodeURIComponent(parametrosDeBusqueda.pais.toUpperCase())}`;
                }
            }

            console.log('Buscando en:', urlCompleta);
            const respuesta = await fetch(urlCompleta);
            
            if (!respuesta.ok) {
                throw new Error('No se pudieron cargar los eventos');
            }

            const datos = await respuesta.json();
            console.log('Datos recibidos del servidor:', datos);
            console.log('¿Tiene _embedded?:', !!datos._embedded);
            console.log('¿Tiene events?:', !!datos._embedded?.events);
            console.log('Número de eventos:', datos._embedded?.events?.length);
            console.log('Eventos:', datos._embedded?.events);
            
            // La estructura correcta de Ticketmaster es: datos._embedded.events
            if (datos._embedded && datos._embedded.events) {
                const eventosNuevos = datos._embedded.events;
                console.log('✅ Eventos encontrados, estableciendo estado...', eventosNuevos.length, 'eventos');
                
                // Si es la primera página, reemplazar todos los eventos
                if (numeroDePagina === 0) {
                    setTodosLosEventos(eventosNuevos);
                    console.log('Estado actualizado con eventos nuevos (página 0)');
                } else {
                    // Si es una página siguiente, añadir a los existentes
                    setTodosLosEventos(eventosAnteriores => [...eventosAnteriores, ...eventosNuevos]);
                    console.log('Eventos añadidos a los existentes (página', numeroDePagina, ')');
                }
                
                // Verificar si hay más páginas disponibles
                const totalDePaginas = datos.page?.totalPages || 1;
                setHayMasPaginas(numeroDePagina < totalDePaginas - 1);
            } else {
                // Si no hay eventos, limpiar la lista
                console.log('⚠️ No se encontraron eventos en la respuesta');
                if (numeroDePagina === 0) {
                    setTodosLosEventos([]);
                }
                setHayMasPaginas(false);
            }
        } catch (error) {
            setHayError(error.message);
            console.error('Error al buscar eventos:', error);
        } finally {
            setCargandoDatos(false);
        }
    };

    // Cargar eventos y destacados cuando el componente se monta
    useEffect(() => {
        buscarEventos();
        buscarEventosDestacados();
    }, []);

    // Manejar cuando el usuario hace una búsqueda
    const cuandoUsuarioBusca = (parametrosDeBusqueda) => {
        setPaginaActual(0);
        setBusquedaActual(parametrosDeBusqueda);
        
        if (parametrosDeBusqueda === null) {
            // Si no hay búsqueda, mostrar todos los eventos
            buscarEventos(null, 0);
        } else {
            buscarEventos(parametrosDeBusqueda, 0);
        }
    };

    // Cargar más eventos (paginación)
    const cargarMasEventos = () => {
        const siguientePagina = paginaActual + 1;
        setPaginaActual(siguientePagina);
        buscarEventos(busquedaActual, siguientePagina);
    };

    // Log para depuración del estado
    console.log('🔍 Estado actual del componente:', {
        todosLosEventos: todosLosEventos.length,
        cargandoDatos,
        hayError,
        eventosDestacados: eventosDestacados.length
    });

    return (
        <div className="seccion-de-eventos">
            <HeroBanner />
            
            {/* Menú de eventos destacados */}
            {eventosDestacados.length > 0 && (
                <div className="eventos-destacados">
                    <h2 className="titulo-destacados">⭐ Eventos Destacados</h2>
                    <div className="carrusel-destacados">
                        {eventosDestacados.map((evento) => (
                            <div key={evento.id} className="evento-destacado-item">
                                <img 
                                    src={evento.images?.[0]?.url || 'https://via.placeholder.com/200x150'} 
                                    alt={evento.name}
                                />
                                <div className="info-destacado">
                                    <h4>{evento.name}</h4>
                                    <p>{evento._embedded?.venues?.[0]?.city?.name || 'Ciudad'}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            
            <SearchBar alBuscar={cuandoUsuarioBusca} />
            
            {/* Mostrar spinner mientras carga la primera página */}
            {cargandoDatos && paginaActual === 0 && (
                <div className="contenedor-de-carga">
                    <div className="spinner"></div>
                    <p>Cargando eventos increíbles para ti...</p>
                </div>
            )}
            
            {/* Mostrar mensaje de error si algo salió mal */}
            {hayError && (
                <div className="contenedor-de-error">
                    <p>❌ {hayError}</p>
                    <p>Por favor, intenta de nuevo más tarde</p>
                </div>
            )}
            
            {/* Mostrar mensaje cuando no hay resultados */}
            {!cargandoDatos && todosLosEventos.length === 0 && (
                <div className="sin-resultados">
                    <p className="emoji-grande">😕</p>
                    <p className="mensaje-principal">No encontramos eventos</p>
                    <p className="mensaje-secundario">Intenta buscar con otras palabras o filtros</p>
                </div>
            )}
            
            {/* Mostrar la cuadrícula de eventos */}
            {todosLosEventos.length > 0 && (
                <>
                    <div className="cuadricula-de-eventos">
                        {todosLosEventos.map((evento) => (
                            <EventCard key={evento.id} event={evento} />
                        ))}
                    </div>
                    
                    {/* Botón para cargar más eventos */}
                    {hayMasPaginas && (
                        <div className="contenedor-boton-cargar-mas">
                            <button 
                                onClick={cargarMasEventos} 
                                className="boton-cargar-mas"
                                disabled={cargandoDatos}
                            >
                                {cargandoDatos ? 'Cargando más eventos...' : '✨ Ver más eventos increíbles'}
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default EventsList;

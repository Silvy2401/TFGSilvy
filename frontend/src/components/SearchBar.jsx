import { useState, useEffect } from 'react';
import '../css/SearchBar.css';

const URL_DEL_BACKEND = 'http://localhost:1234';

function SearchBar({ alBuscar }) {
    const [tipoDeBusqueda, setTipoDeBusqueda] = useState('todos');
    const [valorBuscado, setValorBuscado] = useState('');
    const [ciudad, setCiudad] = useState('');
    const [pais, setPais] = useState('');
    const [tipoDeEvento, setTipoDeEvento] = useState('Music');
    const [generoMusical, setGeneroMusical] = useState('');
    const [listaDeGeneros, setListaDeGeneros] = useState([]);
    const [cargandoGeneros, setCargandoGeneros] = useState(false);

    // Cargar géneros desde la API cuando se monta el componente
    useEffect(() => {
        const cargarGeneros = async () => {
            setCargandoGeneros(true);
            try {
                const respuesta = await fetch(`${URL_DEL_BACKEND}/eventos/generos`);
                
                if (!respuesta.ok) {
                    throw new Error('Error al cargar los géneros');
                }

                const datos = await respuesta.json();
                console.log('Géneros recibidos:', datos);
                
                // La API devuelve: { _embedded: { genres: [...] } }
                if (datos._embedded && datos._embedded.genres) {
                    // Traducir todos los géneros
                    const generosTraducidos = await Promise.all(
                        datos._embedded.genres.map(async (genero) => {
                            const nombreTraducido = await traducirTexto(genero.name);
                            return {
                                ...genero,
                                nombreOriginal: genero.name,
                                nombreTraducido: nombreTraducido
                            };
                        })
                    );
                    
                    setListaDeGeneros(generosTraducidos);
                    // Establecer el primer género como predeterminado
                    if (generosTraducidos.length > 0) {
                        setGeneroMusical(generosTraducidos[0].nombreOriginal);
                    }
                }
            } catch (error) {
                console.error('Error al cargar géneros:', error);
            } finally {
                setCargandoGeneros(false);
            }
        };

        cargarGeneros();
    }, []);

    // Función para traducir texto usando la API de MyMemory Translation
    const traducirTexto = async (texto) => {
        try {
            // API gratuita de traducción MyMemory
            const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|es`;
            const respuesta = await fetch(url);
            
            if (!respuesta.ok) {
                return texto; // Si falla, devolver texto original
            }

            const datos = await respuesta.json();
            
            if (datos.responseData && datos.responseData.translatedText) {
                return datos.responseData.translatedText;
            }
            
            return texto; // Si no hay traducción, devolver original
        } catch (error) {
            console.error('Error al traducir:', error);
            return texto; // En caso de error, devolver texto original
        }
    };

    const cuandoUsuarioEnvia = (evento) => {
        evento.preventDefault();
        
        const parametrosDeBusqueda = {
            tipoDeBusqueda: tipoDeBusqueda,
            valorBuscado: valorBuscado,
            ciudad: ciudad,
            pais: pais
        };

        if (tipoDeBusqueda === 'tipo') {
            parametrosDeBusqueda.tipoDeEvento = tipoDeEvento;
        }

        if (tipoDeBusqueda === 'genero') {
            parametrosDeBusqueda.valorBuscado = generoMusical;
        }

        alBuscar(parametrosDeBusqueda);
    };

    const limpiarBusqueda = () => {
        setValorBuscado('');
        setCiudad('');
        setPais('');
        setTipoDeBusqueda('todos');
        // Restaurar al primer género de la lista si existe
        if (listaDeGeneros.length > 0) {
            setGeneroMusical(listaDeGeneros[0].nombreOriginal);
        }
        alBuscar({ tipoDeBusqueda: 'todos' }); // Mostrar todos los eventos
    };

    const necesitaInput = tipoDeBusqueda !== 'todos' && tipoDeBusqueda !== 'tipo' && tipoDeBusqueda !== 'genero';

    return (
        <div className="contenedor-de-busqueda">
            <form onSubmit={cuandoUsuarioEnvia} className="formulario-de-busqueda">
                <div className="encabezado-busqueda">
                    <h2>🎵 ¿Qué te gustaría ver?</h2>
                </div>
                
                <div className="opciones-de-busqueda">
                    <label className="opcion-busqueda">
                        <input
                            type="radio"
                            value="todos"
                            checked={tipoDeBusqueda === 'todos'}
                            onChange={(e) => setTipoDeBusqueda(e.target.value)}
                        />
                        <span>✨ Todos los eventos</span>
                    </label>
                    
                    <label className="opcion-busqueda">
                        <input
                            type="radio"
                            value="palabraClave"
                            checked={tipoDeBusqueda === 'palabraClave'}
                            onChange={(e) => setTipoDeBusqueda(e.target.value)}
                        />
                        <span>🔍 Buscar por palabra</span>
                    </label>
                    
                    <label className="opcion-busqueda">
                        <input
                            type="radio"
                            value="artista"
                            checked={tipoDeBusqueda === 'artista'}
                            onChange={(e) => setTipoDeBusqueda(e.target.value)}
                        />
                        <span>🎤 Buscar artista</span>
                    </label>
                    
                    <label className="opcion-busqueda">
                        <input
                            type="radio"
                            value="genero"
                            checked={tipoDeBusqueda === 'genero'}
                            onChange={(e) => setTipoDeBusqueda(e.target.value)}
                        />
                        <span>🎸 Por género</span>
                    </label>
                    
                    <label className="opcion-busqueda">
                        <input
                            type="radio"
                            value="tipo"
                            checked={tipoDeBusqueda === 'tipo'}
                            onChange={(e) => setTipoDeBusqueda(e.target.value)}
                        />
                        <span>🎭 Por tipo de evento</span>
                    </label>
                </div>

                <div className="campos-de-busqueda">
                    {tipoDeBusqueda === 'tipo' ? (
                        <select
                            value={tipoDeEvento}
                            onChange={(e) => setTipoDeEvento(e.target.value)}
                            className="campo-busqueda"
                        >
                            <option value="Music">🎵 Música</option>
                            <option value="Sports">⚽ Deportes</option>
                            <option value="Arts & Theatre">🎭 Arte y Teatro</option>
                            <option value="Family">👨‍👩‍👧 Familia</option>
                            <option value="Film">🎬 Cine</option>
                            <option value="Miscellaneous">📦 Otros</option>
                        </select>
                    ) : tipoDeBusqueda === 'genero' ? (
                        <select
                            value={generoMusical}
                            onChange={(e) => setGeneroMusical(e.target.value)}
                            className="campo-busqueda"
                            disabled={cargandoGeneros}
                        >
                            {cargandoGeneros ? (
                                <option value="">⏳ Cargando y traduciendo géneros...</option>
                            ) : listaDeGeneros.length > 0 ? (
                                listaDeGeneros.map((genero) => (
                                    <option key={genero.id} value={genero.nombreOriginal}>
                                        {genero.nombreTraducido}
                                    </option>
                                ))
                            ) : (
                                <option value="">No hay géneros disponibles</option>
                            )}
                        </select>
                    ) : tipoDeBusqueda === 'todos' ? (
                        <div className="mensaje-info">
                            <p>✨ Se mostrarán todos los eventos disponibles</p>
                        </div>
                    ) : (
                        <input
                            type="text"
                            value={valorBuscado}
                            onChange={(e) => setValorBuscado(e.target.value)}
                            placeholder={
                                tipoDeBusqueda === 'palabraClave' ? 'Ej: concierto, festival, rock...' :
                                tipoDeBusqueda === 'artista' ? 'Ej: Estopa, Rosalía, C. Tangana...' :
                                'Escribe tu búsqueda...'
                            }
                            className="campo-busqueda"
                            required={necesitaInput}
                        />
                    )}
                    
                    {/* Campos de ciudad y país siempre visibles */}
                    <input
                        type="text"
                        value={ciudad}
                        onChange={(e) => setCiudad(e.target.value)}
                        placeholder="¿En qué ciudad? (opcional)"
                        className="campo-busqueda"
                    />
                    <input
                        type="text"
                        value={pais}
                        onChange={(e) => setPais(e.target.value)}
                        placeholder="¿En qué país? Código ISO (ej: ES, US, FR) (opcional)"
                        className="campo-busqueda"
                    />
                </div>

                <div className="botones-de-busqueda">
                    <button type="submit" className="boton-buscar">
                        🔍 Buscar eventos
                    </button>
                    <button type="button" onClick={limpiarBusqueda} className="boton-limpiar">
                        🔄 Limpiar búsqueda
                    </button>
                </div>
            </form>
        </div>
    );
}

export default SearchBar;

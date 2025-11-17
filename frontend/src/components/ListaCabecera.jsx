import { NavLink } from "react-router-dom";
import "../css/Estilo_Index.css"

function ListaCabecera(){

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return(
        <div>
            <ul className="lista__cabecera">
                <li className="item" onClick={scrollToTop}>🏠 Inicio</li>
                <li className="item" >
                    <NavLink to="/eventos">
                        🎵 Eventos
                    </NavLink>    
                </li>
                <li className="item" >
                    <NavLink to="/prueba">
                        Prueba
                    </NavLink>    
                </li>
                <li className="item" >
                    <NavLink to="/contenedor">
                        Contenedor
                    </NavLink>    
                </li>
                <li className="item">🎫 Mis Entradas</li>
                <li className="item">👤 Mi Cuenta</li>
                <li className="item">ℹ️ Ayuda</li>
            </ul>
        </div>
    )
}

export default ListaCabecera;
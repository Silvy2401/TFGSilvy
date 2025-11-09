import ListaCabecera from "./ListaCabecera";
import logocabecera from "../assets/Imagenes/logocabecera(1).jpg"
import "../css/Estilo_Index.css"
function Cabecera(){

    return(
        <header>
            <div className="bloque__cabecera">
                <img src={logocabecera} alt="Logo de Pagina" className="logo" />
                <ListaCabecera />
            </div>
        </header>
    )
}

export default Cabecera;
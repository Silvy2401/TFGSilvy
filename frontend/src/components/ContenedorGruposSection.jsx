import icono1 from "../assets/Imagenes/icono1.png"
import "../css/Estilo_Index.css"
import ListaGrupos from "./ListaGrupos";

function ContenedorGruposSection(){

    return(
        <div className="contenedor">
            <h1 style={{textAlign:"center", margin:0, color: "Red"}}>EVENTOS DESTACADOS</h1>
            <div className="bloque">
                <div className="bloque1">
                    {/* <img src={icono1} alt="Icono1" class="icono1" /> */}
                    <div>
                       
                        <div className="btn">COMPRAR</div>
                    </div>
                </div>
                <ListaGrupos/>
            </div>
        </div>
    )
}

export default ContenedorGruposSection;
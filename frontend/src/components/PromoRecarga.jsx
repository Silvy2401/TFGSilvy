import icono2 from '../assets/Imagenes/icono2.png'
function PromoRecarga(){
    return(
        <div className="contenedor2__1">
            <div>
                <img src={icono2} alt="Icono 2" width="260" className="icono2" />
            </div>
            <div>                      
               <h2 className="titulo1">PROMO RECARGA</h2>
               <p>¡ESTE AÑO TODOS LOS PAGOS CON PULSERA!</p>
               <p>Al recargar te llevas varios <br/>
                 beneficios con tu pulsera
               </p>
            </div>
        </div>
    )
}

export default PromoRecarga;
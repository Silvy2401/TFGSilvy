import imagen4 from "../assets/Imagenes/imagen4.jpg"
import icono2 from "../assets/Imagenes/icono2.png"
import icono3 from "../assets/Imagenes/icono3.png"
import PromoRecarga from "./PromoRecarga";
//import imagen4 from "../assets/Imagenes/imagen4.jpg"

function ContenedorSegundaSeccion(){
    return(
        <div className="fondoD">
            <h1>¡TODO LO QUE NECESITAS PARA VIVIR EL MEJOR VIÑA ROCK!</h1>
            <div className="contenedor2">
                {/* Primer contenedor */}
                <PromoRecarga/>
                {/* Fin primer contenedor
                Inicio segundo contenedor */}
                <div className="contenedor2__2">
                    <div>
                        <h2>PROMO RECARGA 50$</h2>
                        <span style={{color: "#6ac4c9"}}>5$ extra</span> gratis <br/>
                        <h3>HASTA EL 18/02 O FIN DE</h3>
                        <h3>EXISTENCIAS</h3>
                        <div className="btn">COMPRAR</div>
                    </div>
                    <div>
                        <h2>PROMO RECARGA 50$</h2>
                        <span style={{color: "#6ac4c9"}}>5$ extra</span> gratis <br/>
                        <h3>HASTA EL 18/02 O FIN DE</h3>
                        <h3>EXISTENCIAS</h3>
                        <div className="btn">COMPRAR</div>
                    </div>
                    <div>
                        <h2>PROMO RECARGA 50$</h2>
                        <span style={{color: "#6ac4c9"}}>5$ extra</span> gratis <br/>
                        <h3>HASTA EL 18/02 O FIN DE</h3>
                        <h3>EXISTENCIAS</h3>
                        <div className="btn">COMPRAR</div>
                    </div>
                </div>
                {/* Fin segundo contenedor
                ?Inicio tercer contenedor */}
                <div className="contenedor3">
                    <div>
                        {/* <img src={icono3} width="300" srcSet="" /> */}
                        <span style={{color: "crimson"}}>
                            <h2>BONO DUCHAS</h2>
                        </span>
                        <p>Duchas ilimitadas de agua <br/>caliente durante todo el festival</p>
                        <h3>DESDE 7$+GASTOS</h3>
                        <p>HASTA EL 18/02 O FIN DE <br/>EXISTENCIAS</p>
                    </div>
                    <div>
                        {/* <img src="../assets/Imagenes/Icono4.png" width="300" srcSet="" /> */}
                        <span style={{color: "crimson"}}>
                            <h2>BONO DUCHAS</h2>
                        </span>
                        <p>Duchas ilimitadas de agua <br/>caliente durante todo el festival</p>
                        <h3>DESDE 7$+GASTOS</h3>
                        <p>HASTA EL 18/02 O FIN DE <br/>EXISTENCIAS</p>
                    </div>
                    <div>
                        {/* <img src="../assets/Imagenes/icono5.png" width="300" srcSet="" /> */}
                        <span style={{color: "crimson"}}>
                            <h2>BONO DUCHAS</h2>
                        </span>
                        <p>Duchas ilimitadas de agua <br/>caliente durante todo el festival</p>
                        <h3>DESDE 7$+GASTOS</h3>
                        <p>HASTA EL 18/02 O FIN DE <br/>EXISTENCIAS</p>
                    </div>
                    <div>
                        {/* <img src="../assets/Imagenes/icono6.png" width="300" srcSet="" /> */}
                        <span style={{color: "crimson"}}>
                            <h2>BONO DUCHAS</h2>
                        </span>
                        <p>Duchas ilimitadas de agua <br/>caliente durante todo el festival</p>
                        <h3>DESDE 7$+GASTOS</h3>
                        <p>HASTA EL 18/02 O FIN DE <br/>EXISTENCIAS</p>
                    </div>
                </div>
            </div>
            <div className="fondo3">
                <div>
                    <h2>¿INTERESADO EN TOCAR EN LA VIÑA ESTE 2024?</h2>
                    <h3>PARTICIPA EN EL CONCURSO DE BANDAS</h3>
                    <p>Inscríbe a tu banda, comparte en stories y consigue votos.</p>
                    <div className="btn">¡INSCRÍBETE!</div>
                </div>
            </div>
            <div className="imagenes">
                {/* <img src="../assets/Imagenes/imagen1.jpg" alt="" width="355" height="240" />
                <img src="../assets/Imagenes/imagen2.jpg" alt="" width="355" height="240" />
                <img src="../assets/Imagenes/imagen3.jpg" alt="" width="355" />
                <img src="../assets/Imagenes/imagen4.jpg" alt="" width="355" /> */}
            </div>
            <div className="contenedor4">
                <div>
                    <div>
                        <span style={{color: "crimson"}}>
                            <h2>¿QUE ARTISTAS QUIERES VER EN VIÑA ROCK?</h2>
                        </span>
                        <h3>Vota y gana dos abonos para esta edición</h3>
                        <div className="btn">¡AQUÍ!</div>
                    </div>
                    {/* <div><img src="../assets/Imagenes/imagen6.png" alt="" /></div> */}
                </div>
                <div>
                    <div>
                        <span style={{color: "crimson"}}>
                            <h2>¿QUE ARTISTAS QUIERES VER EN VIÑA ROCK?</h2>
                        </span>
                    </div>
                    <div className="musica">
                        <div>
                            <span style={{fontSize:"11px"}}>SLOW DANCING IN THE DARK - JOJI</span><br/>
                            <span style={{fontSize:"11px"}}>HABLARAN LAS CALLES BOIKOT</span><br/>
                            <span style={{fontSize:"11px"}}>INÉS - BOIKOT</span><br/>
                            <span style={{fontSize:"11px"}}>CUALQUIER DÍA</span><br/>
                            <span style={{fontSize:"11px"}}>CUANDO NADA VALE NADA - SOCIEDAD ALCOHOLICA</span>
                        </div>                
                        <div>
                            <audio controls src="../Musica/Joji - SLOW DANCING IN THE DARK (320 kbps).mp3"></audio><br/>
                            <audio controls src="../Musica/BOIKOT _Hablarán Las Calles_ ft. Aspencat, Zoo, Los Chikos del Maíz y Ciudad Jara (Videoclip) (320 kbps).mp3"></audio>
                            <audio controls src="../Musica/BOIKOT _Inés_ (Videoclip) (320 kbps).mp3"></audio>
                            <audio controls src="../Musica/Kualqiier Dia (320 kbps).mp3"></audio>
                            <audio controls src="../Musica/Soziedad Alkoholika - Cuando nada vale nada (Letra) (320 kbps).mp3"></audio>
                        </div>                        
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContenedorSegundaSeccion;
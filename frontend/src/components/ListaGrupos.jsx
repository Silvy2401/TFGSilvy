import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";

function ListaGrupos(){
    const [eventos, setEventos] = useState([])
    useEffect(() => {
        axios.get("http://localhost:1234/eventos").then((res) => {
            console.log(res.data._embedded)
            setEventos(res.data._embedded.events)
            //eventos = res.data._embedded
            console.log("EVENTOS: ", eventos)
        })  
    }, [])

    useEffect(() => {
        console.log("RECARGADA",eventos)
    }, [eventos])


    return(
        <div className="bloque2">
            {
               eventos.map((evento, index) => {
                  return(<div className="event" key={index}>
                            <h1>{evento.name}</h1>
                            <img src={evento.images[0].url} alt="" />
                        </div>
                  )
               }) 
            }
        </div>
    )
}

export default ListaGrupos;
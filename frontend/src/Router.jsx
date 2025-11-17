import { BrowserRouter, Routes, Route, useParams} from 'react-router-dom'
import EventsList from './components/EventsList'
import Prueba from './components/Prueba';
import ContenedorGruposSection from './components/ContenedorGruposSection';
import Cabecera from './components/Cabecera';
import NotFound from './components/NotFound';
import EventDetails from './components/EventDetails';

function Router(){
    const EventDetailsElement = () => {
        let {id} = useParams();
        return <EventDetails id={id} nombre="pablo"/>
    }

    return(
        <BrowserRouter>
            <Cabecera />
            <Routes>
                <Route path="/eventos" element={<EventsList/>} />
                <Route path="/evento/:id" element={<EventDetailsElement/>} />
                <Route path='/prueba' element={<Prueba/>} />
                <Route path='/contenedor' element={<ContenedorGruposSection/>} />
                <Route path='*' element={<NotFound/>}/>
            </Routes>    
        </BrowserRouter>
    )
    
}


export default Router;
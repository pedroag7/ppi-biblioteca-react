import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from "../pages";
import BookPage from '../pages/Book';
import LoginPage from '../pages/Login';
import ControlPanel from '../pages/ControlPanel';


export default function AppRouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route index element={<HomePage/>}/>
                <Route path='/livro' element={<BookPage/>} />
                <Route path='/login' element={<LoginPage/>}/>
                <Route path='/painel' element={<ControlPanel />} />
            </Routes>
        </BrowserRouter>
    )
}
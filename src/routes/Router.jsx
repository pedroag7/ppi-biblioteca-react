import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from "../pages";
import BookPage from '../pages/Book';


export default function AppRouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route index element={<HomePage/>}/>
                <Route path='/livro' element={<BookPage/>} />
            </Routes>
        </BrowserRouter>
    )
}
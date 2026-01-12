import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from "../pages";
import BookPage from '../pages/Book';
import LoginPage from '../pages/Login';
import ControlPanel from '../pages/ControlPanel';
import BookCreatePage from '../pages/BookCreate';
import EditBookPage from '../pages/EditBook';
import UserEditPage from '../pages/UserEdit';
import SearchPage from '../pages/SearchPage';


export default function AppRouter(){
    return(
        <BrowserRouter>
            <Routes>
                <Route index element={<HomePage/>}/>
                <Route path='/livro' element={<BookPage/>}/>
                <Route path='/login' element={<LoginPage/>}/>
                <Route path='/painel' element={<ControlPanel />}/>
                <Route path='/createBook' element={<BookCreatePage/>}/>
                <Route path='/editBook' element={<EditBookPage/>}/>
                <Route path='/editUser' element={<UserEditPage/>}/>
                <Route path='/search' element={<SearchPage/>}/>
            </Routes>
        </BrowserRouter>
    )
}
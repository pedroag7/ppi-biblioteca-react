import {useState} from "react";
import "./App.css";
import { HeaderComponente } from "./components/header";
import { Main } from "./components/main";
import 'swiper/css';
import 'swiper/css/navigation'
import 'swiper/css/pagination'

function App() {
  return (
    <div className="w-full min-h-screen bg-white ">
        <HeaderComponente />
        <Main>

        </Main>
      </div>
  )
}

export default App;

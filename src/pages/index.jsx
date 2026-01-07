import {Main} from "../components/main";
import { HeaderComponente } from "../components/header";
import { SwiperComponente } from "../components/swiper";

export default function HomePage() {
  return (
    <>
    <Main>
      <HeaderComponente />
      <div className="p-3 mx-auto pt-5 max-w-screen-xl  text-gray-500">
        <h1 className="md:text-xl text-left md:pl-24 ml-2 text-xl text-green-500  ">
          {" "}
          Bem vindo <strong></strong>, tenha um ótimo dia!
        </h1>
        <div>
          <h1 className=" text-left md:pl-24 pl-16 md:text-2xl pb-2 text-xl italic font-bold ">
            Ficçao cientifica:
          </h1>
          <SwiperComponente />
          <h1 className=" text-left pt-4 md:pl-24 pl-16 pb-2 md:text-2xl text-xl italic font-bold ">
            Fantasia:
          </h1>
          <SwiperComponente />
          <h1 className=" text-left pt-4 md:pl-24 pl-16 pb-2 md:text-2xl text-xl italic font-bold ">
            Livros Tecnicos:
          </h1>
          <SwiperComponente />
        </div>
      </div>
    </Main>
    </>
  );
}

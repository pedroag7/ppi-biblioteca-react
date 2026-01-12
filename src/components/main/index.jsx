import { HeaderComponente } from "../header";
import { SwiperComponente } from "../swiper";


export function Main(props){
    return(
      <div className="w-full min-h-screen bg-white ">
        <HeaderComponente/>
        {props.children}
    </div>
    )
} 
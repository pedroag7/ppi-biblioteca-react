import { MainDiv } from "../components/modulopainel/main"
import { ModuloPainel } from "../components/modulopainel"
import { HeaderComponente } from "../components/header";

export default function ControlPanel(){
    return(
        <div className="w-full min-h-screen bg-white font-roboto ">
            <HeaderComponente/>
            <MainDiv>
                <ModuloPainel nome="Cadastro de obras" />
            </MainDiv>
        </div>
    )
}
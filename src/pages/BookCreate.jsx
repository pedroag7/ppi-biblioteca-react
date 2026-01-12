import { FormAddBook } from "../components/book/FormAddBok";
import { Main } from "../components/main";

import { HeaderComponente } from "../components/header";

export default function BookCreatePage(){
    return(
        <Main>
             <h1 class="text-2xl pb-2 text-center italic "> Cadastro de Obras </h1>
             <FormAddBook/>
        </Main>
    )
}
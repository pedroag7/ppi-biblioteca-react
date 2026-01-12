import { Book } from "../components/book";
import { Comments } from "../components/comments";
import { FormComments } from "../components/formcomments";
import { Main } from "../components/main";
import { HeaderComponente } from "../components/header";


export default function BookPage(){
    return(
        <Main>
        <Book/>
        <FormComments/>
        <Comments/>
        </Main>
    )
}       
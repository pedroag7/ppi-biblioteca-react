import { Book } from "../components/book";
import { FormComments } from "../components/formcomments";
import { HeaderComponente } from "../components/header";


export default function BookPage(){
    return(
        <>
        <HeaderComponente/>
        <Book/>
        <FormComments/>
        {/* <Comment/> */}
        </>
    )
}       
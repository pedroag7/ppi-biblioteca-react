import { HeaderLogin } from "../components/formheader"
import { LogoLogin } from "../components/logologin"
import { FormLogin } from "../components/formlogin"

export default function LoginPage(){
    return(
        <body class=" font-roboto bg-gradient-to-r min-h-screen from-emerald-500 via-green-500 to-green-500 relative flex">
            <LogoLogin/>
             <div class=" bg-slate-50 mt-16 my-auto 2xl:mt-36 ml-32 2xl:ml-48  rounded-xl px-16 py-32  ">
            <HeaderLogin/>
            <FormLogin/>
            </div>
        </body>
    )
}
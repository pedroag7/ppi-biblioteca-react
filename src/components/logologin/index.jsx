import ifLogo from '/logo.png'
export function LogoLogin(){
    return(
        <div>
        <img src={ifLogo} alt="Logo IFF" className=" flex  absolute right-16 mr-56 mt-32 h-52 w-40 2xl:mt-52 2xl:mr-96 "/>
    </div>
    )
}
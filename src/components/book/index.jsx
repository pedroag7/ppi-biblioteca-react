export function Book(){
    return(
        <div className=" mx-auto  item-center flex">
                <div className="mx-auto flex pt-8 pb-2  text-right">
                    <img src="<?php echo $cover; ?>" alt="Livro Duna" className=" md:mr-8 mr-4 rounded-lg drop-shadow md:w-48 md:h-72 w-32 h-48 object-cover"/>
                    <div className="text-left md:max-w-2xl max-w-md  md:break-words	 md:text-2sm tex-xs pt-1 ">
                        <h1 className=" md:text-4xl text-2xl break-words text-slate-800 uppercase">titulo subtitulo</h1>

                        <p className="break-words  ">sinopse</p>

                        <p className="italic"> Disponibilidade: <strong>  </strong> </p>
                        <p className="italic"> Autor: <strong>  </strong></p>
                        <p className="italic"> Numero de paginas: <strong> </strong> </p>
                        <p className="italic"> Editora: <strong>  </strong> </p>
                        <p className="italic"> Tradutora: <strong>  </strong> </p>
                    </div>

                </div>
            </div>
    )
}
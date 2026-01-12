export function FormAddBook(){
    return(
        <form className=" border pl-4 pb-4 text-black  rounded-lg shadow-sm w-9/12 items-center m-auto pt-2.5"  enctype="multipart/form-data" action="../php/registrationbook.php" method="POST">
                <div className="grid justify-center gap-6 mb-6 md:grid-cols-2 w-9/12 m-auto">
                    <div>
                        <label htmlFor="tipoAcervo" className="block mb-2 text-sm font-medium text-gray-900 ">Acervo</label>
                        <select id="tipoAcervo" name="category_collection"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow ">
                            <option selected>Escolha o acervo</option>
                            <option value="livros">Livros</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="titulo" className="block mb-2 text-sm font-medium text-gray-900 ">Titulo da obra</label>
                        <input type="text" name="title" id="titulo"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow "
                            placeholder="As Cronicas de Fogo e Gelo" required=""/>
                    </div>
                    <div>
                        <label htmlFor="subTitulo" className="block mb-2 text-sm font-medium text-gray-900 ">Subtitulo da
                            obra</label>
                        <input type="text" name="subtitle" id="subTitulo"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow "
                            placeholder="A Guerra dos Tronos"/>
                    </div>
                    <div>
                        <label htmlFor="author" className="block mb-2 text-sm font-medium  ">Nome do Autor</label>
                        <input type="text" name="author" id="author"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow "
                            placeholder="George R.R Martin" required=""/>
                    </div>
                    <div>
                        <label htmlFor="categLivro" className="block mb-2 text-sm font-medium text-gray-900 ">Categoria de
                            Obra</label>
                        <select id="categLivro" name="category"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow ">
                            <option selected>Escolha uma categoria de obra</option>
                            <option value="Ficçao">Ficçao</option>
                            <option value="Romance">Romance</option>
                            <option value="Fantasia">Fantasia</option>
                            <option value="Tecnicos">Livros Tecnicos</option>
                            

                        </select>
                    </div>
                    <div>
                        <label htmlFor="anoPubl" className=" block mb-2 text-sm font-medium text-gray-900">Ano de
                            publicaçao</label>
                        <input type="date" id="anoPubl" name="publishyear"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow  "
                            placeholder="2022704477" required=""/>
                    </div>
                    <div>
                        <label htmlFor="company" className="block mb-2 text-sm font-medium text-gray-900 ">Editora</label>
                        <input type="text" id="company" name="company"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow "
                            placeholder="Suma"></input>
                    </div>
                    <div>
                        <label htmlFor="codLivro" className="block mb-2 text-sm font-medium text-gray-900 ">Numero da
                            obra</label>
                        <input type="number" id="codLivro" name="codbook"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow "
                            placeholder="42350567811" required=""/>
                    </div>

                    <div className="">
                        <label htmlFor="tradutor" className="block mb-2 text-sm font-medium text-gray-900 ">Tradutor</label>
                        <input type="text" id="tradutor" name="translator"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow "
                            placeholder="Marcia Blasques" required=""/>
                    </div>
                    <div className="">
                        <label htmlFor="lugar" className="block mb-2 text-sm font-medium text-gray-900 ">Lugar de
                            Publicaçao</label>
                        <input type="text" id="lugar" name="publishlocal"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow "
                            placeholder="Sao Paulo" required=""/>
                    </div>
                    <div className="">
                        <label htmlFor="nSerie" className="block mb-2 text-sm font-medium text-gray-900 ">Numero De Serie
                            ISBN</label>
                        <input type="number" id="nSerie" name="isbn"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow"
                            placeholder="8556510906" required=""/>
                    </div>
                    <div>
                        <label className="block mb-2 text-sm font-medium text-gray-900 " htmlFor="imagem">Selecionar
                            Imagem</label>
                        <input
                            className="block w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 cursor-pointer focus:outline-none drop-shadow p-2.5 "
                            name="imagem" id="imagem" type="file" multiple accept="image/*"/>
                    </div>
                    <div className="">
                        <label htmlFor="descFisica" className="block mb-2 text-sm font-medium text-gray-900 ">Descriçao
                            Fisica</label>
                        <input type="text" name="descphysic" id="descFisica"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow"
                            placeholder="600 Paginas" required=""/>
                    </div>
                    <div className="">
                        <label htmlFor="disponi"
                            className="block mb-2 text-sm font-medium text-gray-900 ">Disponibilidade</label>
                        <input type="text" name="disponi" id="disponi"
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:ring-green-500 focus:border-green-500 block w-full p-2.5 drop-shadow"
                            placeholder="7 Unidades" required=""/>
                    </div>
                    <div>
                        <label htmlFor="sinopse" className="block mb-2 text-sm font-medium text-gray-900 ">Sinopse Livro</label>
                        <textarea id="sinopse" name="synopses" rows="4"
                            className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-green-500 focus:border-green-500 drop-shadow "
                            placeholder="A guerra dos tronos é o primeiro livro da série best-seller internacional As Crônicas de Gelo e Fogo, que deu origem à adaptação de sucesso da HBO, Game of Thrones."></textarea>
                    </div>
                    
                    
                </div>
                <div className="flex items-center justify-center">
                <button type="submit" name="submit" className="text-white bg-green-500 hover:bg-green-800 focus:ring-2 focus:outline-none focus:ring-green-300 font-medium rounded-lg
                     text-sm w-full py-7 px-25 sm:w-auto  text-center shadow-sm shadow-green-400/50 justify-center ease-in duration-150 ">Cadastrar</button>
                     </div>
            </form>
    )
}
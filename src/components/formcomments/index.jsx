export function FormComments(){
    return(
        <div>
                <form className=" mt-4 p-2 md:mx-60 " action="" method="POST">
                    <div className="mb-4bg-gray-50 rounded-lg border  border-gray-200 drop-shadow shadow-md ">
                        <div className="py-2 px-4  bg-white rounded-t-lg ">
                            <label htmlFor="comment" className="sr-only">Comente Aqui</label>
                            <textarea id="comment" name="comment" rows="4" className="px-0 w-full   text-sm text-gray-900 bg-white border-0 " placeholder="Deixe seu comentario aqui!" required=""></textarea>
                    </div>
                        <div className="py-2 px-3 border-t ">
                            <input type="hidden" name="idUser" value=""/>
                            <input type="hidden" name="idObra" value=""/>
                            <button type="submit" name="submit" className="inline-flex items-center py-2.5 px-4 text-xs font-medium text-center text-white bg-green-500 rounded-lg focus:ring-2 focus:ring-green-200  ease-in duration-150 hover:bg-green-700 ">
                                Postar Comentario
                            </button>

                        </div>
                    </div>
                </form>
            </div>
    )
}
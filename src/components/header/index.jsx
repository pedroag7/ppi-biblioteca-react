import ifLogo from '/logo.png'

export function HeaderComponente(){
    return(
        <header className="w-full bg-green-600 p-3 drop-shadow shadow-sm text-white ">
      <div className="max-w-7xl  mx-auto flex justify-between gap-x-2 drop-shadow">
        <h1 className=" w-7 ">
          <a href=""><img src={ifLogo} className="drop-shadow"/></a>
        </h1>

        <nav>
          <ul className=" flex gap-x-1  font-roboto">
            <form className="flex items-center mx-auto" method="GET" action="./search/index.php">
              <label htmlFor="buscar" className="sr-only">Pesquisar</label>
              <div className="relative w-full">
                <div className="flex absolute inset-y-0 left-0 items-center pl-3 pointer-events-none">
                  <svg aria-hidden="true" className="w-5 h-5 pt-0.5 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd"></path>
                  </svg>
                </div>
                <input type="search"  id="buscar" name="search"  className="bg-gray-50 mt-0.5 h-8 border border-slate-300 text-gray-900 text-sm rounded-lg focus:outline-none focus:border-sky-500 focus:ring-sky-500 focus:ring-1 block w-full pl-10 p-2.5 placeholder:italic placeholder:text-slate-400 shadow-sm ease-in duration-150 focus:scale-105 " placeholder="Pesquisar livro" required=""/>
              </div>
              <button type="submit" name="submit" className="p-1.5 ml-2 mt-0.5 text-sm font-medium text-white bg-gray-50 rounded-lg border border-slate-300   focus:ring-1 focus:outline-none focus:ring-sky-500 drop-shadow ease-in duration-150 hover:scale-105  ">
                <svg className="w-5 h-5 text-gray-900 " fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <span className="sr-only">Search</span>
              </button>
            </form>

            <div className="flex">
              <li className=""><a href="/ppi-biblioteca/index.php"> <svg xmlns="http://www.w3.org/2000/svg" width="50" height="32" fill="currentColor" className="bi bi-house" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M2 13.5V7h1v6.5a.5.5 0 0 0 .5.5h9a.5.5 0 0 0 .5-.5V7h1v6.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5zm11-11V6l-2-2V2.5a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5z" />
                    <path fillRule="evenodd" d="M7.293 1.5a1 1 0 0 1 1.414 0l6.647 6.646a.5.5 0 0 1-.708.708L8 2.207 1.354 8.854a.5.5 0 1 1-.708-.708L7.293 1.5z" />
                  </svg></a></li>

              <button id="dropdownDefault" data-dropdown-toggle="dropdown" className=" flex-inline text-white  font-medium rounded-lg text-sm  text-center  items-center ease-in duration-150  " type="button"><svg xmlns="http://www.w3.org/2000/svg" width="50" height="32" fill="currentColor" className="bi bi-person-circle" viewBox="0 0 16 16">
                  <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                  <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z" />
                </svg>
              </button>
              <div id="dropdown" className="absolute inset-0 m-0 hidden z-10 w-44 bg-white rounded divide-y divide-gray-100 shadow " data-popper-reference-hidden="" data-popper-escaped="" data-popper-placement="bottom">
                <ul className="py-1 text-sm text-gray-700 " aria-labelledby="dropdownDefault">
                  <li>
                    <a href="./profile/index.php?id=<?php echo $_SESSION['id']?>" className="block py-2 px-4 hover:bg-gray-100 ">Perfil</a>
                  </li>
                   <li>
                  <a href="./comments" className="block py-2 px-4 hover:bg-gray-100">Aprovar Comentarios</a>
                </li>
                 <li>
                  <a href="./controlpanel/index.php\" className="block py-2 px-4 hover:bg-gray-100 \">Painel de controle</a>
                </li>
   
                  <li>
                    <a href="./php/logout.php" className="block py-2 px-4 hover:bg-gray-100 ">Sair</a>
                  </li>
                
                </ul>
              </div>
            </div>

          </ul>
        </nav>
      </div>
    </header>
    )
}
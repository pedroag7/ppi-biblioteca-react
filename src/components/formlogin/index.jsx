export function FormLogin(){
    return(
        <form className=" space-y-6   " action="../php/loginconfig.php" method="POST">
            <input type="hidden" name="remember" value="true"/>
            <div className="-space-y-px rounded-md ">
                <div>
                    <label htmlFor="email" className="sr-only">Email</label>
                    <input id="email" name="email" type="text" required className=" block w-80 appearance-none
                          rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-green-500 
                          focus:outline-none focus:ring-green-500 sm:text-sm drop-shadow italic" placeholder="Email"/>
                </div>
                <br/>
                <div>
                    <label htmlFor="password" className="sr-only">Password</label>
                    <input id="password" name="password" type="password" autocomplete="current-password" required className="block w-80 appearance-none  rounded-md border border-gray-300 px-3 py-2 text-gray-900 placeholder-gray-500 focus:z-10 focus:border-green-500 focus:outline-none focus:ring-green-500 sm:text-sm drop-shadow italic" placeholder="Senha"/>
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="text-sm">
                <a href="./signup.php" className="font-medium text-green-600 hover:text-green-500">Cadastre se aqui!</a>
                </div>

                <div className="text-sm">
                    <a href="./forgotpass.php" className="font-medium text-red-600 hover:text-red-500">Esqueceu sua senha?</a>
                </div>
            </div>
            <div>
            </div>
            <div>
                <button type="submit" name="submit" className="group relative flex w-80 justify-center rounded-md border border-transparent bg-green-600 py-2 px-4 text-sm font-medium text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2  duration-300 shadow-md shadow-green-400/50 ">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">

                        <svg className="h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fill-rule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clip-rule="evenodd" />
                        </svg>
                    </span>
                    Fazer Login
                </button>
            </div>
        </form>
    )
}

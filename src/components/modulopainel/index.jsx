export function ModuloPainel(props) {
  return (
    <div>
      <label htmlFor="cadLivro" className="sr-only">
        {props.nome}
      </label>
      <a href="../cadastrarLivro/index.php">
        <button
          className="uppercase bg-green-600 text-white ring text-sm rounded-md  p-9 transform ease-in-out duration-200 hover:scale-105 shadow-lg shadow-green-400/50 "
          id="cadLivro"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="m-auto" width="4rem" height="4rem" preserveAspectRatio="xMidYMid meet" viewBox="0 0 24 24">
                                <path fill="#fefefe" d="M19 2.01H6c-1.206 0-3 .799-3 3v14c0 2.201 1.794 3 3 3h15v-2H6.012C5.55 19.998 5 19.815 5 19.01c0-.101.009-.191.024-.273c.112-.575.583-.717.987-.727H20c.018 0 .031-.009.049-.01H21V4.01c0-1.103-.897-2-2-2zm0 14H5v-11c0-.806.55-.988 1-1h7v7l2-1l2 1v-7h2v12z" />
                            </svg>
          {props.nome}
        </button>
      </a>
    </div>
  );
}

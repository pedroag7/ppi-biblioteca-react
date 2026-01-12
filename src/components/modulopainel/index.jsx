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
          {props.children}
          {props.nome}
        </button>
      </a>
    </div>
  );
}

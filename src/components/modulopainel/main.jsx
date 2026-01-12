export function MainDiv(props) {
  return (
    <div className="p-3  pt-4 max-w-screen-7xl mx-auto text-gray-500 ">
      <h1 className="text-2xl pb-2 text-center italic ">Painel de controle</h1> 
        {props.children}
    </div>
  );
}

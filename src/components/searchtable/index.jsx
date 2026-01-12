import {TableGeneric} from "../table";
import {TBodySearch} from "./TBody";
import {TheadSearch} from "./THead";

export function SearchList() {
  return (
    <div className="p-3  pt-5 max-w-7xl mx-auto text-gray-500 ">
      <div className="m-auto">
        <div className="overflow-x-auto  shadow-md sm:rounded-lg">
          <TableGeneric>
            <TheadSearch/>
            <TBodySearch/>
          </TableGeneric>
        </div>
      </div>
    </div>
  );
}

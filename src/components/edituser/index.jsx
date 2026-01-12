import { TableGeneric } from "../table";
import { TbodyUser } from "./tbody";
import { TheadUser } from "./thead";

export function EditUser() {
  return (
      <div className="p-3  pt-10 max-w-7xl mx-auto text-gray-500 ">
        <div className="m-auto">
          <div className="overflow-x-auto  shadow-md sm:rounded-lg">
            <TableGeneric>
              <TheadUser/>
              <TbodyUser/>
            </TableGeneric>
          </div>
        </div>
      </div>
  );
}

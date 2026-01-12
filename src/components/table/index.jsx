import {TbodyUser} from "../edituser/tbody";
import {TheadUser} from "../edituser/thead";

export function TableGeneric(props) {
  return (
    <table className="w-full text-sm text-left text-gray-500 ">
      {props.children}
    </table>
  );
}

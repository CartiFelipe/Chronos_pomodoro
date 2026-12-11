import { PlayCircleIcon } from "lucide-react";
import { Cycles } from "../Cycles";
import { DefaultButton } from "../DefaultButton";
import { DefaultInput } from "../DefaultInput";
import style from "./style.module.css";

export default function Form() {
  return (
    <form className={style.form} action="">
      <div className={style.formRow}>
        <DefaultInput
          labelText="task"
          id="MyInput"
          type="text"
          placeholder="Type something ..."
        />
      </div>

      <div className={style.formRow}>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>

      <div className={style.formRow}>
        <p>Ciclos</p>
        <Cycles />
      </div>

      <div className={style.formRow}>
        <DefaultButton icon={<PlayCircleIcon />} color="green" />
      </div>
    </form>
  );
}

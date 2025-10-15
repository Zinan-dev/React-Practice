import { useDispatch } from "react-redux";
import { addMoney, removeMoney } from "./store";

export default function button() {
    const dispatch = useDispatch();
    return(
        <div>
            <button onClick={() => dispatch(addMoney(500))}>
                Add Money
            </button>
            <button onClick={() => dispatch(removeMoney(500))}>
                Remove money
            </button>
        </div>
    )
}

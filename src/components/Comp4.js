import Comp3 from "./Comp3";
import Comp2, { Comp2A, Comp2B } from "./Comp2";

function Comp4() {
    return (
        <div>
            <Comp2 /><br />
            <Comp2A /><br />
            <Comp2B /><br />
            <Comp3 /><br />
        </div>
    )
}

export default Comp4;

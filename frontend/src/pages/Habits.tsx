import {useNavigate} from "react-router";

function Habits(){
    const navigate = useNavigate();

    return(
    <div>
        <h1> Hello </h1>
        <button onClick={() => navigate("/")}> Home </button>
    </div>
    )
}
export default Habits
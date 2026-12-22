import {useNavigate} from "react-router";

function Habits(){
    const navigate = useNavigate();

    return(
    <div className="max-w-2x1 mx-auto p-4 flex flex-col gap-4">
        <Header></Header>
        <button onClick={() => navigate("/")}> Home </button>
    </div>
    )
}

function Header(){
    return(
        <header>
            <div>
                <h1 style={styles.left}>Habit Tracker</h1>
                <span style={styles.left}>1 / 1 done today</span>
            </div>
            <div></div>
        </header>
    )
}

const styles = {
    left: {
        textAlign: "left",
        color: "#99999222",
    },
} as const;


export default Habits
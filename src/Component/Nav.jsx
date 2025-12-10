import { Link } from "react-router";
const NaveBar = () => {
    return (
        <>
            <div className="top-nav">
                <Link to="/">Home</Link>
                <Link to="/About">About</Link>
            </div>
            <h1>🚀 Crypto Dash</h1>
        </>
    );
};

export default NaveBar;

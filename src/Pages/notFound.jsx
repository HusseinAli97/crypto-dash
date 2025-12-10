import { Link } from "react-router";

const NotFoundPage = () => {
    return (
        <>
            <div style={style.container}>
                <h1 style={style.title}>404 Not Found Page</h1>
                <p style={style.message}>
                    {" "}
                    Oops! The Page You Are Looking For Does Not Exist{" "}
                </p>
                <Link
                    style={style.link}
                    to="/">
                    Go Back Home
                </Link>
            </div>
        </>
    );
};
const style = {
    container: {
        textAlign: "center",
        padding: "80px 20px",
        color: "white",
    },
    title: {
        fontSize: "72px",
        marginBottom: "20px",
    },
    message: {
        fontSize: "18px",
        marginBottom: "30px",
    },
    link: {
        textDecoration: "none",
        color: "#007bff",
        fontWight: "bold",
    },
};
export default NotFoundPage;

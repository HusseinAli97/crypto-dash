import { DotLoader } from "react-spinners";
const override = {
    display: "block",
    margin: "0 auto 50px auto",
};
const Spinner = ({ color = "#443683", size = "150" }) => {
    return (
        <div>
            <DotLoader
                color={color}
                size={size}
                cssOverride={override}
                aria-label="Loading..."
            />
        </div>
    );
};

export default Spinner;

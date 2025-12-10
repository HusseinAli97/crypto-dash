import { useEffect, useState } from "react";
import { Route, Routes } from "react-router";
import NaveBar from "./Component/Nav";
import AboutPage from "./Pages/about";
import CoinDetailsPage from "./Pages/coin-details";
import HomePage from "./Pages/home";
import NotFoundPage from "./Pages/not-found";
const API_URL = import.meta.env.VITE_API_URL;

const App = () => {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [limit, setLimit] = useState(10);
    const [filter, setFilter] = useState("");
    const [sortby, setSortBy] = useState("market_cap_desc");

    useEffect(() => {
        const getCoins = async () => {
            try {
                const res = await fetch(
                    `${API_URL}&order="market_cap_desc"&per_page=${limit}&page=1&sparkline=false`
                );
                if (!res.ok)
                    throw new Error("Failed To Fetching Data");
                const data = await res.json();
                setCoins(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        getCoins();
    }, [limit, sortby]);

    return (
        <>
            <NaveBar />
            <Routes>
                <Route
                    path="/"
                    element={
                        <HomePage
                            coins={coins}
                            filter={filter}
                            setFilter={setFilter}
                            limit={limit}
                            setLimit={setLimit}
                            loading={loading}
                            sortby={sortby}
                            setSortBy={setSortBy}
                            error={error}
                        />
                    }
                />
                <Route
                    path="About"
                    element={<AboutPage />}
                />
                <Route
                    path="/coin/:id"
                    element={<CoinDetailsPage  />}
                />
                <Route
                    path="*"
                    element={<NotFoundPage />}
                />
            </Routes>
        </>
    );
};

export default App;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import CoinChart from "../Component/CoinChart";
import Spinner from "../Component/Spinner";
const API_URL = import.meta.env.VITE_COIN_API_URL;

const CoinDetailsPage = () => {
    const { id } = useParams();
    const [coinDetails, setCoinDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getDetails = async () => {
            try {
                const res = await fetch(`${API_URL}/${id}`);
                if (!res.ok) throw new Error("No Data Fetched");
                const data = await res.json();
                setCoinDetails(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        getDetails();
    }, [id]);
    return (
        <div>
            {
                <div className="coin-details-container">
                    <Link to="/">🔙 Back To Home</Link>
                    <h1 className="coin-details-title">
                        {coinDetails
                            ? `${
                                  coinDetails.name
                              } (${coinDetails.symbol.toUpperCase()})`
                            : "Coin Details"}
                    </h1>
                    {error && <div className="error">✖️ {error}</div>}
                    {loading && <Spinner />}
                    {!loading && !error && (
                        <>
                            <img
                                src={coinDetails.image.large}
                                alt={coinDetails.name}
                                className="coin-details-image"
                            />
                            <p className="coin-details-description">
                                {
                                    coinDetails.description.en.split(
                                        ". "
                                    )[0]
                                }
                                .
                            </p>
                            <div className="coin-details-info">
                                <h3>
                                    Rank: #
                                    {coinDetails.market_cap_rank}
                                </h3>
                                <h3>
                                    Current Price: $
                                    {coinDetails.market_data.current_price.usd.toLocaleString()}{" "}
                                </h3>
                                <h4>
                                    Market Cap: $
                                    {coinDetails.market_data.market_cap.usd.toLocaleString()}
                                </h4>
                                <h4>
                                    24h High: $
                                    {coinDetails.market_data.high_24h.usd.toLocaleString()}
                                </h4>
                                <h4>
                                    24h Low: $
                                    {coinDetails.market_data.low_24h.usd.toLocaleString()}
                                </h4>
                                <h4>
                                    24h Price Change:
                                    {coinDetails.market_data.price_change_24h.toFixed(
                                        2
                                    )}
                                    <span
                                        className={
                                            coinDetails.market_data
                                                .price_change_percentage_24h <
                                            0
                                                ? "negative"
                                                : "positive"
                                        }
                                        style={{ marginLeft: "5px" }}>
                                        (
                                        {coinDetails.market_data.price_change_percentage_24h.toFixed(
                                            2
                                        )}
                                        %)
                                    </span>
                                </h4>
                                <h4>
                                    Circulating Supply:{" "}
                                    {coinDetails.market_data.circulating_supply?.toLocaleString() ||
                                        "N/A"}
                                </h4>

                                <h4>
                                    All-Time High: $
                                    {coinDetails.market_data.ath.usd.toLocaleString()}{" "}
                                    on{" "}
                                    {new Date(
                                        coinDetails.market_data.ath_date.usd
                                    ).toLocaleDateString()}
                                </h4>

                                <h4>
                                    All-Time Low: $
                                    {coinDetails.market_data.atl.usd.toLocaleString()}{" "}
                                    on{" "}
                                    {new Date(
                                        coinDetails.market_data.atl_date.usd
                                    ).toLocaleDateString()}
                                </h4>
                                <h4>
                                    Last Updated:{" "}
                                    {new Date(
                                        coinDetails.last_updated
                                    ).toLocaleDateString()}
                                </h4>
                            </div>

                            <CoinChart coinId={coinDetails.id} />

                            <div className="coin-details-links">
                                {coinDetails.links.homepage[0] && (
                                    <p>
                                        🌐{" "}
                                        <a
                                            href={
                                                coinDetails.links
                                                    .homepage[0]
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer">
                                            Website
                                        </a>
                                    </p>
                                )}
                                {coinDetails.links
                                    .blockchain_site[0] && (
                                    <p>
                                        🧩{" "}
                                        <a
                                            href={
                                                coinDetails.links
                                                    .blockchain_site[0]
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer">
                                            BlockChain Explorer
                                        </a>
                                    </p>
                                )}
                                {coinDetails.categories.length >
                                    0 && (
                                    <p>
                                        <span
                                            style={{
                                                display: "block",
                                                fontWeight: "bold",
                                                margin: "10px 0",
                                            }}>
                                            Categories :
                                        </span>{" "}
                                        {coinDetails.categories.join(
                                            ", "
                                        )}
                                    </p>
                                )}
                            </div>
                        </>
                    )}
                    {!loading && !error && !coinDetails && (
                        <P>No Data Found</P>
                    )}
                </div>
            }
        </div>
    );
};

export default CoinDetailsPage;

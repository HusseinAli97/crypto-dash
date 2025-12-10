import CardsContainer from "../Component/CardsContainer";
import CoinCard from "../Component/CoinCard";
import FilterInput from "../Component/FilterInput";
import Limit from "../Component/Limit";
import Sort from "../Component/Sort";
import Spinner from "../Component/Spinner";

const HomePage = ({
    coins,
    filter,
    setFilter,
    limit,
    setLimit,
    loading,
    sortby,
    setSortBy,
    error,
}) => {
    const filteredCoins = coins
        .filter((coin) => {
            const keyword = filter.toLocaleLowerCase();
            return (
                coin.name.toLowerCase().includes(keyword) ||
                coin.symbol.toLowerCase().includes(keyword)
            );
        })
        .slice()
        .sort((a, b) => {
            switch (sortby) {
                case "market_cap_desc":
                    return b.market_cap - a.market_cap;
                case "market_cap_asc":
                    return a.market_cap - b.market_cap;
                case "price_desc":
                    return b.current_price - a.current_price;
                case "price_asc":
                    return a.current_price - b.current_price;
                case "change_desc":
                    return (
                        b.price_change_percentage_24h -
                        a.price_change_percentage_24h
                    );
                case "change_asc":
                    return (
                        a.price_change_percentage_24h -
                        b.price_change_percentage_24h
                    );
                default:
                    break;
            }
        });

    return (
        <div>
            {error && <div className="error">{error}</div>}
            <div className="top-controls">
                <FilterInput
                    filter={filter}
                    onFilterChange={setFilter}
                />

                <div className="controls">
                    <Limit
                        limit={limit}
                        onLimitChange={setLimit}
                    />
                    <Sort
                        sortby={sortby}
                        onSortChange={setSortBy}
                    />
                </div>
            </div>
            {loading && <Spinner />}
            {!loading && !error && (
                <CardsContainer>
                    {filteredCoins.length > 0 ? (
                        filteredCoins.map((coin) => (
                            <CoinCard
                                key={coin.id}
                                coin={coin}
                            />
                        ))
                    ) : (
                        <p>No Matching Coins </p>
                    )}
                </CardsContainer>
            )}
        </div>
    );
};

export default HomePage;

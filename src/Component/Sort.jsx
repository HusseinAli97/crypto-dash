const Sort = ({ sortby, onSortChange }) => {
    return (
        <>
            <label htmlFor="sort">Sort By:</label>
            <select
                id="sort"
                value={sortby}
                onChange={(e) => onSortChange(e.target.value)}>
                <option value="market_cap_desc">
                    Market Cap 📉(High To Low)
                </option>
                <option value="market_cap_asc">
                    Market Cap 📈(Low To High)
                </option>
                <option value="price_desc">
                    Price 📉(High To Low)
                </option>
                <option value="price_asc">
                    Price 📈(Low To High)
                </option>
                <option value="change_desc">
                    24Change 📉(High To Low)
                </option>
                <option value="change_asc">
                    24Change 📈(Low To High)
                </option>
            </select>
        </>
    );
};

export default Sort;


import React, { useState, useEffect } from "react";

const CountrySearch = () => {
    const [countries, setCountries] = useState([]);
    const [filteredCountries, setFilteredCountries] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_ENDPOINT = "https://countries-search-data-prod-812920491762.asia-south1.run.app";

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const response = await fetch(`${API_ENDPOINT}/countries`);
                // const response = await fetch("https://countries-search-data-prod-812920491762.asia-south1.run.app/countries");
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                const data = await response.json();
                setCountries(data);
                setFilteredCountries(data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch countries:", err.message);
                setError(err.message);
                setLoading(false);
            }
        };

        fetchCountries();
    }, []);

    useEffect(() => {
        if (!searchTerm.trim()) {
            setFilteredCountries(countries);
        } else {
            const lowerSearch = searchTerm.toLowerCase();

            const filtered = countries.filter((country) =>
                country.common.toLowerCase().includes(lowerSearch)
            );

            setFilteredCountries(filtered);
        }
    }, [searchTerm, countries]);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    return (
        <div style={styles.app}>
            <div style={styles.searchContainer}>
                <input
                    type="text"
                    placeholder="Search for countries..."
                    value={searchTerm}
                    onChange={handleSearch}
                    style={styles.searchInput}
                />
            </div>

            {loading && <div style={styles.loading}>Loading countries...</div>}
            {error && <div style={styles.error}>Error: {error}</div>}

            <div style={styles.countriesGrid}>
                {filteredCountries.length === 0 && searchTerm && !loading && (
                    <p style={styles.noResults}>
                        Nothing must show up when the search term does not match with any of the countries.
                    </p>
                )}

                {filteredCountries.map((country) => (
                    <div key={country.code || country.name} className="countryCard" style={styles.countryCard}>
                        <img
                            src={country.png}
                            alt={`Flag of ${country.common}`}
                            style={styles.countryFlag}
                        />
                        <p style={styles.countryName}>{country.common}</p>
                    </div>
                ))}
            </div>
        </div >
    );
};

const styles = {
    app: {
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9fb",
        minHeight: "100vh",
    },
    searchContainer: {
        marginBottom: "24px",
        textAlign: "center",
    },
    searchInput: {
        width: "100%",
        maxWidth: "600px",
        padding: "12px 16px",
        fontSize: "16px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        outline: "none",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        transition: "border 0.2s, box-shadow 0.2s",
    },
    loading: {
        textAlign: "center",
        fontSize: "18px",
        color: "#666",
        marginTop: "50px",
    },
    error: {
        textAlign: "center",
        fontSize: "18px",
        color: "#d32f2f",
        marginTop: "50px",
    },
    countriesGrid: {
        display: "flex",
        flexWrap: "wrap",
        gap: "16px",
        justifyContent: "center",
        padding: "0 10px",
    },
    countryCard: {
        backgroundColor: "white",
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        width: "180px",
        textAlign: "center",
        boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
        transition: "transform 0.2s",
        cursor: "default",
    },
    countryFlag: {
        width: "100%",
        height: "100px",
        objectFit: "contain",
        marginBottom: "8px",
        borderRadius: "4px",
    },
    countryName: {
        margin: 0,
        fontSize: "14px",
        color: "#333",
        fontWeight: "500",
        wordWrap: "break-word",
        lineHeight: "1.4",
    },
    noResults: {
        gridColumn: "1 / -1",
        textAlign: "center",
        color: "#666",
        fontStyle: "italic",
        fontSize: "16px",
        marginTop: "30px",
        width: "100%",
    },
};

if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll(".countryCard").forEach((card) => {
            card.addEventListener("mouseenter", () => {
                card.style.transform = "translateY(-4px)";
            });
            card.addEventListener("mouseleave", () => {
                card.style.transform = "translateY(0)";
            });
        });
    });
}

export default CountrySearch;
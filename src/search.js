export const handleSearch = (text) => {
    const searchbar = document.getElementById("search-text");

    searchbar.addEventListener("keydown", (e) => {
        console.log("submited", e.key);
        if (e.key === "Enter") {
            console.log("🚀 ~ search.js:5 ~ handleSearch ~ handleSearch", e.target.value);
            const url = `https://duckduckgo.com/?q=${e.target.value}`
            const urlParser = new URL(url)
            console.log(urlParser.href);
            window.location.href = urlParser.href
            searchbar.removeEventListener("keydown", () => { })
        }
    })
}



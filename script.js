// FitFinder Outfit Generator

function generateOutfit() {
    const style = document.getElementById("styleSelect").value;
    const result = document.getElementById("result");

    if (style === "") {
        result.innerHTML = "⚠️ Please select a style first.";
        return;
    }

    let outfit = "";

    if (style === "classy") {
        outfit = `
            <h3>✨ Classy Look</h3>
            <p> tailored trousers + heels + minimal jewellery</p>
            <p>Colors: white, beige, gold</p>
        `;
    }

    else if (style === "streetstyle") {
        outfit = `
            <h3>🔥 Streetstyle Look</h3>
            <p>Oversized t-shirt + cargo pants + sneakers</p>
            <p>Colors: black, grey, red accents</p>
        `;
    }

    else if (style === "coquette") {
        outfit = `
            <h3>🎀 Coquette L ook</h3>
            <p>Mini skirt + short flowy dresses + ballet flats + bows</p>
            <p>Colors: pink, white, pastel tones</p>
        `;
    }

    result.innerHTML = outfit;
}
let history = [];

/* =========================
   🇮🇳 HINDI → ENGLISH SPELLING
   (Basic Transliteration)
   ========================= */
function hindiToEnglishSpelling(text) {
    const map = {
        "आप": "aap",
        "कैसे": "kaise",
        "हैं": "hain",
        "है": "hai",
        "मैं": "main",
        "क्या": "kya",
        "नाम": "naam",
        "हूँ": "hoon",
        "नमस्ते": "namaste",
        "धन्यवाद": "dhanyavaad",
        "कृपया": "kripya",
        "आपका": "aapka"
    };

    let result = text;
    for (let key in map) {
        result = result.replaceAll(key, map[key]);
    }
    return result;
}

/* =========================
   TRANSLATE
   ========================= */
function translateText() {
    const text = document.getElementById("text").value.trim();
    const src = document.getElementById("src").value;
    const dest = document.getElementById("dest").value;

    if (!text) {
        alert("Please enter text");
        return;
    }

    fetch("/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, src, dest })
    })
    .then(res => res.json())
    .then(data => {
    if (!data || !data.translated_text) {
        throw new Error("Invalid API response");
    }

    const translatedText = data.translated_text;
    let pronunciation = typeof data.pronunciation === "string" ? data.pronunciation : "";


        //  Auto-generate English spelling for Hindi
        if (dest === "hi" && !pronunciation) {
            pronunciation = hindiToEnglishSpelling(translatedText);
        }

        // OUTPUT
        document.getElementById("result").innerText = translatedText;
        document.getElementById("pronunciation").innerText =
            pronunciation || "Use speaker for pronunciation";

        // SAVE FOR VOICE
        window.lastText = translatedText;
        window.lastLang = dest;
        window.lastSpelling = pronunciation;

        // HISTORY
        history.unshift({
            src: src.toUpperCase(),
            dest: dest.toUpperCase(),
            original: text,
            translated: translatedText,
            spelling: pronunciation
        });

        if (history.length > 5) history.pop();
        updateHistoryUI();
    })
    .catch(err => {
    console.error("Frontend error:", err);
});

}

/* =========================
   SPEAK
   ========================= */
function speakText() {
    if (!window.lastText || !window.lastLang) {
        alert("Translate first");
        return;
    }

    fetch("/speak", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            text: window.lastText,
            lang: window.lastLang
        })
    })
    .then(res => res.json())
    .then(data => {
        const audio = new Audio(data.audio_url);
        audio.play();
    })
    .catch(err => {
        console.error("Audio error:", err);
        alert("Unable to play audio");
    });
}

/* =========================
    HISTORY UI
   ========================= */
function toggleHistory() {
    localStorage.setItem("translationHistory", JSON.stringify(history));
    window.location.href = "/history";
}
function updateHistoryUI() {
    const list = document.getElementById("history-list");

    // If history UI not present (index page), silently skip
    if (!list) return;

    list.innerHTML = "";

    history.forEach(item => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${item.src} → ${item.dest}</strong><br>
            "${item.original}"<br>
            → "${item.translated}"
        `;
        list.appendChild(li);
    });
}

/* =========================
    DOWNLOAD HISTORY AS IMAGE
   ========================= */
function downloadHistoryImage() {
    if (history.length === 0) {
        alert("No history available");
        return;
    }

    const container = document.getElementById("history-image");
    container.innerHTML = "<h2>Citizen Message Translator - History</h2>";

    history.forEach((item, i) => {
        container.innerHTML += `
            <div style="margin-bottom:15px">
                <strong>${i + 1}. ${item.src} → ${item.dest}</strong><br>
                ${item.original}<br>
                → ${item.translated}
            </div>
        `;
    });

    /* OFFSCREEN RENDER */
    container.style.position = "fixed";
    container.style.left = "-9999px";
    container.style.top = "0";
    container.style.display = "block";

    html2canvas(container, { scale: 2 }).then(canvas => {
        const link = document.createElement("a");
        link.download = "translation_history.png";
        link.href = canvas.toDataURL("image/png");
        link.click();

        container.style.display = "none";
    });
}


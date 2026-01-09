const historyData = JSON.parse(localStorage.getItem("translationHistory")) || [];
const container = document.getElementById("history-container");

if (historyData.length === 0) {
    container.innerHTML = "<p>No history available</p>";
}

historyData.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "history-card";

    card.innerHTML = `
        <div class="card-header">
            ${index + 1}. ${item.src} → ${item.dest}
        </div>
        <div class="card-body">
            <p><strong>Source:</strong> ${item.original}</p>
            <p><strong>Translated:</strong> ${item.translated}</p>
        </div>
    `;

    container.appendChild(card);
});

function goBack() {
    window.location.href = "/";
}

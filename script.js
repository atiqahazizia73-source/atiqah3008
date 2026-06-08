function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

const dataDestinasi = [
    {
        nama: "Langkawi",
        desc: "Pulau lagenda dengan pantai yang indah.",
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
        nama: "Cameron Highlands",
        desc: "Udara sejuk dan kebun teh luas.",
        img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb"
    },
    {
        nama: "Semporna",
        desc: "Syurga penyelam air jernih.",
        img: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86"
    },
    {
        nama: "Melaka",
        desc: "Bandar bersejarah dunia.",
        img: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2"
    }
];

const container = document.getElementById("destinasi-container");

dataDestinasi.forEach(item => {
    container.innerHTML += `
        <div class="card">
            <img src="${item.img}">
            <h3>${item.nama}</h3>
            <p>${item.desc}</p>
        </div>
    `;
});
const articles = [
    {
        title: "Habari Za Teknolojia",
        body: "Teknolojia inakua kwa kasi, AI inabadilisha dunia."
    },
    {
        title: "Fursa Za Mtandaoni",
        body: "Unaweza kufanya kazi mtandaoni na kupata kipato kupitia freelancing."
    },
    {
        title: "Elimu na Ujasiriamali",
        body: "Elimu ya fedha na biashara ni muhimu kwa maendeleo."
    }
];

let container = document.getElementById("articles");

articles.forEach(a => {
    let card = document.createElement("article");
    card.innerHTML = `<h2>${a.title}</h2><p>${a.body}</p>`;
    container.appendChild(card);
});

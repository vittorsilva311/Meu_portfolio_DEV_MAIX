document.addEventListener("DOMContentLoaded", function() {
    fetch("menu.html")
        .then(res => {
            if (!res.ok) { throw new Error("Erro ao carregar o menu: " + res.status); }
            return res.text();
        })
        .then(html => {
            document.getElementById("menu").innerHTML = html;
        })
        .catch(err => {
            console.error(err);
            document.getElementById("menu").innerHTML = "<p>Erro ao carregar o menu.</p>";
        });
});
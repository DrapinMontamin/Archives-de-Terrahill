document.querySelectorAll("a:not(.no)").forEach(lien => {
    lien.addEventListener("mouseenter", () => {
        lien.style.backgroundColor = "brown";
        lien.style.color = "white";
        lien.style.boxShadow = "0 8px 18px black";
    });

    lien.addEventListener("mouseleave", () => {
        lien.style.backgroundColor = "";
        lien.style.color = "black";
        lien.style.boxShadow = "0 0";
    });
});


document.querySelectorAll(".card").forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";

    setTimeout(() => {
        card.style.transition =
            "opacity 0.5s ease, transform 0.5s ease";

        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
    }, 100 + index * 75);
});

document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    document.querySelectorAll(".blob").forEach((blob, i) => {
        const multiplier = (i + 1) * 0.4;

        blob.style.transform = `translate(${x * multiplier}px, ${y * multiplier}px)`;
    });
});
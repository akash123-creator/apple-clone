window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.8s ease";
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
});


const logo = document.querySelector(".logo svg");

logo.addEventListener("click", () => {
    logo.style.transform = "scale(0.9)";
    setTimeout(() => {
        logo.style.transform = "scale(1)";
    }, 150);
});


const searchInput = document.querySelector("input");

searchInput.addEventListener("focus", () => {
    searchInput.placeholder = "Try: iPhone 15, MacBook Air...";
});

searchInput.addEventListener("blur", () => {
    searchInput.placeholder = "Search for iphone";
});

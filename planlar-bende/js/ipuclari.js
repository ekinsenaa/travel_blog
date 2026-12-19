const maddeler = [
    "bavul-powerbank",
    "bavul-ayakkabi",
    "bavul-kimlik",
    "bavul-sarj",
    "bavul-ilac",
    "bavul-yagmurluk"
];

for (let i = 0; i < maddeler.length; i++) {
    const kutu = document.querySelector("#" + maddeler[i]);

    if (localStorage.getItem(maddeler[i]) === "evet") {
        kutu.checked = true;
    }

    kutu.addEventListener("click", function () {
        if (kutu.checked) {
            localStorage.setItem(maddeler[i], "evet");
        } else {
            localStorage.removeItem(maddeler[i]);
        }
    });
}
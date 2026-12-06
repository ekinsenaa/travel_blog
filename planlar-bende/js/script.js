const sehirAdi = document.querySelector("#sehirAdi");
const ulke = document.querySelector("#ulke");
const tarih = document.querySelector("#tarih");
const puan = document.querySelector("#puan");
const notu = document.querySelector("#notu");
const mesaj = document.querySelector("#mesaj");
const kaydet = document.querySelector("#kaydet");
const kayitlar = document.querySelector("#kayitlar");

// Sayfa açılırken localStorage'daki kayıtları oku
let sehirler = [];
const kayitli = localStorage.getItem("sehirler");
if (kayitli !== null) {
    sehirler = JSON.parse(kayitli);
}

// 4 puanı ★★★★☆ olarak yazar
function yildiz(sayi) {
    return "★".repeat(sayi) + "☆".repeat(5 - sayi);
}

// Dizideki şehirleri tabloya satır olarak çizer
function tabloyuCiz() {
    kayitlar.innerHTML = "";
    for (let i = 0; i < sehirler.length; i++) {
        const s = sehirler[i];
        const degerler = [s.sehir, s.ulke, s.tarih, yildiz(s.puan), s.not];
        const satir = document.createElement("tr");
        for (let j = 0; j < degerler.length; j++) {
            const hucre = document.createElement("td");
            hucre.textContent = degerler[j];
            satir.appendChild(hucre);
        }
        kayitlar.appendChild(satir);
    }
}

tabloyuCiz();

kaydet.addEventListener("click", function () {
    if (sehirAdi.value === "") {
        sehirAdi.classList.add("hata");
    } else {
        sehirAdi.classList.remove("hata");
    }

    if (ulke.value === "") {
        ulke.classList.add("hata");
    } else {
        ulke.classList.remove("hata");
    }

    if (tarih.value === "") {
        tarih.classList.add("hata");
    } else {
        tarih.classList.remove("hata");
    }

    if (puan.value === "") {
        puan.classList.add("hata");
    } else {
        puan.classList.remove("hata");
    }

    if (sehirAdi.value !== "" && ulke.value !== "" && tarih.value !== "" && puan.value !== "") {
        const yeniSehir = {
            sehir: sehirAdi.value,
            ulke: ulke.value,
            tarih: tarih.value,
            puan: Number(puan.value),
            not: notu.value
        };
        sehirler.push(yeniSehir);
        localStorage.setItem("sehirler", JSON.stringify(sehirler));
        tabloyuCiz();

        mesaj.textContent = "Şehir kaydedildi.";
        sehirAdi.value = "";
        ulke.value = "";
        tarih.value = "";
        puan.value = "";
        notu.value = "";
    } else {
        mesaj.textContent = "Lütfen kırmızı alanları doldurun.";
    }
    mesaj.classList.remove("gizli");
});
const sehirAdi = document.querySelector("#sehirAdi");
const ulke = document.querySelector("#ulke");
const tarih = document.querySelector("#tarih");
const puan = document.querySelector("#puan");
const notu = document.querySelector("#notu");
const mesaj = document.querySelector("#mesaj");
const kaydet = document.querySelector("#kaydet");
const vazgec = document.querySelector("#vazgec");
const kayitlar = document.querySelector("#kayitlar");
const ara = document.querySelector("#ara");

// Sayfa açılırken localStorage'daki kayıtları oku
let sehirler = [];
const kayitli = localStorage.getItem("sehirler");
if (kayitli !== null) {
    sehirler = JSON.parse(kayitli);
}

// Düzenlenen kaydın sırası. -1 ise yeni kayıt ekleniyor demektir.
let duzenlenen = -1;

// 4 puanı ★★★★☆ olarak yazar
function yildiz(sayi) {
    return "★".repeat(sayi) + "☆".repeat(5 - sayi);
}

// Arama kutusuna yazılana uymayan satırları gizler
function filtrele() {
    const aranan = ara.value.toLocaleLowerCase("tr");
    const satirlar = document.querySelectorAll("tbody tr");
    for (let i = 0; i < satirlar.length; i++) {
        const metin = satirlar[i].textContent.toLocaleLowerCase("tr");
        if (metin.includes(aranan)) {
            satirlar[i].classList.remove("gizli");
        } else {
            satirlar[i].classList.add("gizli");
        }
    }
}

// Diziyi localStorage'a yazar ve tabloyu yeniden çizer
function kaydetVeCiz() {
    localStorage.setItem("sehirler", JSON.stringify(sehirler));
    tabloyuCiz();
}

// Formu ilk haline getirir
function formuTemizle() {
    sehirAdi.value = "";
    ulke.value = "";
    tarih.value = "";
    puan.value = "";
    notu.value = "";
    sehirAdi.classList.remove("hata");
    ulke.classList.remove("hata");
    tarih.classList.remove("hata");
    puan.classList.remove("hata");
    duzenlenen = -1;
    kaydet.textContent = "Kaydet";
    vazgec.classList.add("gizli");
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

        const islem = document.createElement("td");

        const duzenleDugme = document.createElement("button");
        duzenleDugme.type = "button";
        duzenleDugme.textContent = "Düzenle";
        duzenleDugme.addEventListener("click", function () {
            sehirAdi.value = s.sehir;
            ulke.value = s.ulke;
            tarih.value = s.tarih;
            puan.value = s.puan;
            notu.value = s.not;
            duzenlenen = i;
            kaydet.textContent = "Güncelle";
            vazgec.classList.remove("gizli");
            mesaj.classList.add("gizli");
        });

        const silDugme = document.createElement("button");
        silDugme.type = "button";
        silDugme.textContent = "Sil";
        silDugme.addEventListener("click", function () {
            sehirler.splice(i, 1);
            if (duzenlenen === i) {
                formuTemizle();
            } else if (duzenlenen > i) {
                duzenlenen = duzenlenen - 1;
            }
            kaydetVeCiz();
        });

        islem.appendChild(duzenleDugme);
        islem.appendChild(silDugme);
        satir.appendChild(islem);
        kayitlar.appendChild(satir);
    }
    filtrele();
}

tabloyuCiz();

ara.addEventListener("input", filtrele);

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

        if (duzenlenen === -1) {
            sehirler.push(yeniSehir);
            mesaj.textContent = "Şehir kaydedildi.";
        } else {
            sehirler[duzenlenen] = yeniSehir;
            mesaj.textContent = "Şehir güncellendi.";
        }

        kaydetVeCiz();
        formuTemizle();
    } else {
        mesaj.textContent = "Lütfen kırmızı alanları doldurun.";
    }
    mesaj.classList.remove("gizli");
});

vazgec.addEventListener("click", function () {
    formuTemizle();
    mesaj.classList.add("gizli");
});
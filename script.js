// 1. Gezegen Verileri (JSON Obje Yapısı) - Dünya Yerçekimi = 1 alınmıştır.
const planets = {
    gunes: {
        name: "GÜNEŞ",
        desc: "Güneş Sistemi'nin merkezindeki ana yıldızdır. Aşırı sıcak plazmadan oluşur ve sistemi bir arada tutar.",
        temp: "5500°C",
        gravity: 27.9,
        img: "https://upload.wikimedia.org/wikipedia/commons/b/b3/Solar_prominence_from_the_SOHO_space_observatory.jpg"
    },
    merkur: {
        name: "MERKÜR",
        desc: "Güneş'e en yakın gezegendir. Gündüzleri çok sıcak, geceleri ise çok soğuktur.",
        temp: "167°C",
        gravity: 0.38,
        img: "https://upload.wikimedia.org/wikipedia/commons/3/30/Mercury_in_color_-_Prockter07_centered.jpg"
    },
    venus: {
        name: "VENÜS",
        desc: "Karbondioksitli yoğun atmosferi nedeniyle en sıcak gezegendir. Dünya ile boyut olarak benzerdir.",
        temp: "464°C",
        gravity: 0.91,
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Venus-globus.jpg"
    },
    dunya: {
        name: "DÜNYA",
        desc: "Yaşam barındırdığı bilinen tek gezegen. Mavi gezegen olarak da bilinir.",
        temp: "14°C",
        gravity: 1,
        img: "https://upload.wikimedia.org/wikipedia/commons/9/97/The_Earth_seen_from_Apollo_17.jpg"
    },
    ay: {
        name: "AY",
        desc: "Dünya'nın doğal uydusu ve Güneş Sistemi'ndeki en büyük beşinci uydudur. Kraterlerle kaplıdır.",
        temp: "-20°C",
        gravity: 0.166, // 1/6 oranında yerçekimi
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e1/FullMoon2010.jpg"
    },
    mars: {
        name: "MARS",
        desc: "Kızıl Gezegen. İnce bir atmosfere ve Olimpos Dağı gibi devasa volkanlara sahiptir.",
        temp: "-63°C",
        gravity: 0.38,
        img: "https://upload.wikimedia.org/wikipedia/commons/0/02/OSIRIS_Mars_true_color.jpg"
    },
    jupiter: {
        name: "JÜPİTER",
        desc: "Güneş sisteminin en büyük gaz devidir. Büyük Kırmızı Leke adlı dev bir fırtınaya sahiptir.",
        temp: "-108°C",
        gravity: 2.4,
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e2/Jupiter.jpg"
    },
    saturn: {
        name: "SATÜRN",
        desc: "Göz alıcı halka sistemiyle tanınır. Gaz devidir ve yoğunluğu sudan düşüktür.",
        temp: "-139°C",
        gravity: 1.06,
        img: "https://upload.wikimedia.org/wikipedia/commons/c/c7/Saturn_during_Equinox.jpg"
    },
    uranus: {
        name: "URANÜS",
        desc: "Güneş Sistemi'ndeki yedi gezegenin en soğuğudur. Yan yatmış bir eksende döner.",
        temp: "-195°C",
        gravity: 0.9,
        img: "https://upload.wikimedia.org/wikipedia/commons/3/3b/Uranus_as_seen_by_NASA%27s_Hubble_Space_Telescope.jpg"
    },
    neptun: {
        name: "NEPTÜN",
        desc: "Güneş'e en uzak gezegendir. En hızlı rüzgarlara sahiptir ve mavi rengiyle ünlüdür.",
        temp: "-201°C",
        gravity: 1.14,
        img: "https://upload.wikimedia.org/wikipedia/commons/0/06/Neptune.jpg"
    }
};

let currentGravity = planets.gunes.gravity; // Başlangıçta Güneş'in yerçekimi

// 2. Gezegeni Değiştiren Fonksiyon
function changePlanet(planetKey) {
    const data = planets[planetKey];

    // Metinleri Güncelle
    document.getElementById("planet-name").innerText = data.name;
    document.getElementById("planet-desc").innerText = data.desc;
    document.getElementById("planet-temp").innerText = data.temp;
    document.getElementById("planet-gravity").innerText = data.gravity;

    // Resmi Animasyonlu Değiştir
    const img = document.getElementById("planet-img");
    img.style.transform = "scale(0.8)"; // Hafif küçült
    img.style.opacity = "0"; // Görünürlüğü azalt
    
    setTimeout(() => {
        img.src = data.img;
        img.style.transform = "scale(1)"; // Normale dön
        img.style.opacity = "1"; // Görünürlüğü artır
    }, 300); // CSS transition süresine uygun

    // Yerçekimi değerini global değişkene ata
    currentGravity = data.gravity;
    
    // Eğer inputta değer varsa, yeni gezegene göre tekrar hesapla
    calculateWeight();
    
    // Buton aktiflik (CSS) sınıfını güncelle
    updateActiveButton(planetKey);
}

// 3. Kilo Hesaplama Fonksiyonu
function calculateWeight() {
    const weight = document.getElementById("user-weight").value;
    const resultBox = document.getElementById("result");

    if (weight) {
        // Formül: Kilo * Yerçekimi Katsayısı
        const finalWeight = (weight * currentGravity).toFixed(1);
        resultBox.innerText = `Bu gök cismindeki kilonuz: ${finalWeight} kg`;
    } else {
        resultBox.innerText = "Bu gök cismindeki kilonuz: -- kg";
    }
}

// 4. Aktif Buton Güncelleme (CSS kontrolü)
function updateActiveButton(activeKey) {
    const buttons = document.querySelectorAll('.planet-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // HTML'deki onclick ile çağrılan anahtarı kullanarak doğru butonu bul
    const activeBtn = Array.from(buttons).find(btn => 
        btn.getAttribute('onclick').includes(`'${activeKey}'`)
    );
    
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
}

// Sayfa yüklendiğinde Mars'ı varsayılan olarak ayarlamak istersen:
// window.onload = () => changePlanet('mars');
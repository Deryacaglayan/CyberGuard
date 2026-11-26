function checkPassword() {

    const password = document.getElementById("password").value;
    const result = document.getElementById("passwordResult");

    if (password.length === 0) {
        result.textContent = "Lütfen bir şifre girin.";
        return;
    }

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        result.textContent = "Zayıf Şifre";
        result.style.color = "#ff5555";
    } 
    else if (score <= 4) {
        result.textContent = "Orta Güçte Şifre";
        result.style.color = "#ffc857";
    } 
    else {
        result.textContent = "Güçlü Şifre";
        result.style.color = "#36d399";
    }
}

function checkURL() {

    const url = document.getElementById("url").value.trim();
    const result = document.getElementById("urlResult");

    if (url.length === 0) {
        result.textContent = "Lütfen bir bağlantı girin.";
        return;
    }

    let risk = 0;

    const suspiciousWords = [
        "login", "verify", "account", "password",
        "secure", "update", "free", "bank"
    ];

    if (!url.startsWith("https://")) risk++;
    if (url.includes("@")) risk++;
    if (url.length > 100) risk++;

    suspiciousWords.forEach(function(word) {
        if (url.toLowerCase().includes(word)) {
            risk++;
        }
    });

    if (risk >= 3) {
        result.textContent = "Yüksek Risk: Şüpheli bağlantı!";
        result.style.color = "#ff5555";
    }
    else if (risk >= 1) {
        result.textContent = "Dikkat: Bağlantıda şüpheli özellikler var.";
        result.style.color = "#ffc857";
    }
    else {
        result.textContent = "Belirgin bir risk işareti bulunamadı.";
        result.style.color = "#36d399";
    }
}
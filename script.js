const tg = window.Telegram?.WebApp;
if (tg) {
    tg.ready();
    tg.expand();
}

const screens = ["start-screen", "form-screen", "status-screen"];
function show(id) {
    screens.forEach(s => document.getElementById(s).classList.add("hidden"));
    document.getElementById(id).classList.remove("hidden");
}

document.getElementById("start-btn").onclick = () => show("form-screen");
document.getElementById("back-btn").onclick = () => show("start-screen");

document.getElementById("submit-btn").onclick = () => {
    const fullname = document.getElementById("fullname").value.trim();
    const passport = document.getElementById("passport").value.trim();

    if (!fullname || !passport) {
        alert("Заполните все поля");
        return;
    }

    const data = JSON.stringify({
        type: "submit_application",
        fullname,
        passport,
        user: tg.initDataUnsafe.user
    });

    if (tg) {
        tg.sendData(data); // отправка в бота
    }

    show("status-screen");
    document.getElementById("status-text").textContent =
        "Ваша заявка отправлена администратору. Ожидайте подтверждения.";
};

/* Ссылки на чаты. Для Max нужна ссылка вида https://max.ru/u/..., пока там номер телефона. */
var CHATS = {
  "Telegram": { url: "https://t.me/RepetitorOfRussian", prefill: true },
  "VK":       { url: "https://vk.me/irenamaslova",      prefill: false },
  "Max":      { url: null,                              prefill: false }
};
var NAMES = { "Telegram": "Telegram", "VK": "ВКонтакте", "Max": "Max" };

var d = document.getElementById("dlg"), f = document.getElementById("f"), ok = document.getElementById("ok");
var go = document.getElementById("go"), hint = document.getElementById("hint"), txt = document.getElementById("txt");

document.querySelectorAll("[data-open]").forEach(function (b) {
  b.onclick = function () { f.hidden = false; ok.hidden = true; d.showModal(); };
});
document.getElementById("close").onclick = function () { d.close(); };
d.addEventListener("click", function (e) { if (e.target === d) d.close(); });

var pol = document.getElementById("pol");
document.querySelectorAll("[data-policy]").forEach(function (a) {
  a.onclick = function (e) { e.preventDefault(); pol.showModal(); };
});
document.getElementById("pclose").onclick = function () { pol.close(); };
pol.addEventListener("click", function (e) { if (e.target === pol) pol.close(); });

f.onsubmit = function (e) {
  e.preventDefault();
  var v = new FormData(f), mes = v.get("mes"), chat = CHATS[mes];
  var t = "Заявка на пробное занятие\nЗаполняет: " + v.get("who") +
    "\nУченик: " + v.get("name") + ", " + v.get("cls") + " класс" +
    "\nЗапрос: " + (v.get("req") || "не указан") +
    "\nТелефон: " + v.get("tel") + "\nМессенджер: " + mes;
  txt.value = t;
  go.textContent = chat.url ? "Отправить в " + NAMES[mes] : "Скопировать заявку";
  if (chat.url) go.href = chat.prefill ? chat.url + "?text=" + encodeURIComponent(t) : chat.url;
  else go.href = "#";
  hint.textContent = chat.prefill ? "" : chat.url ?
    "Текст заявки скопируется сам. В чате вставьте его и отправьте." :
    "Откройте Max, найдите меня по номеру +7 983 423-55-18 и вставьте скопированный текст в чат.";
  go.onclick = function (e) {
    if (!chat.url) e.preventDefault();
    if (!chat.prefill) {
      try { navigator.clipboard.writeText(t); } catch (err) { txt.select(); document.execCommand("copy"); }
      if (!chat.url) go.textContent = "Текст скопирован";
    }
  };
  f.hidden = true; ok.hidden = false;
};

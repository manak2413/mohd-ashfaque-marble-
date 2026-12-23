/* =====================================================================
   SHREE MARBLE TEMPLES - main.js  (small and simple)

   EDIT HERE:
   - WHATSAPP number  (country code + number, no + or spaces)
   - HOURS  (shop timings used for the "Open now / Closed now" badge)
   ===================================================================== */

var WHATSAPP = "919829078692";

// 0 = Sunday ... 6 = Saturday.  [open hour, close hour] in 24h.  9.5 = 9:30
var HOURS = {
  0: [10, 14],
  1: [9.5, 19], 2: [9.5, 19], 3: [9.5, 19], 4: [9.5, 19], 5: [9.5, 19], 6: [9.5, 19]
};

/* ---------- mobile menu ---------- */
var menuBtn = document.getElementById("menuBtn");
var nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", function () {
    nav.classList.toggle("open");
  });
}

/* ---------- Categories dropdown on phone ---------- */
var sub = document.querySelector(".has-sub > a");
if (sub) {
  sub.addEventListener("click", function (e) {
    if (window.innerWidth <= 860) {
      e.preventDefault();
      sub.parentElement.classList.toggle("open");
    }
  });
}

/* ---------- FAQ open / close ---------- */
var faqs = document.querySelectorAll(".faq-item");
for (var i = 0; i < faqs.length; i++) {
  (function (item) {
    item.querySelector(".faq-q").addEventListener("click", function () {
      var answer = item.querySelector(".faq-a");
      item.classList.toggle("open");
      answer.style.maxHeight = item.classList.contains("open") ? answer.scrollHeight + "px" : "0px";
    });
  })(faqs[i]);
}

/* ---------- filter buttons (Handicrafts page) ---------- */
var filters = document.querySelectorAll(".filter");
var cards = document.querySelectorAll("[data-category]");
for (var f = 0; f < filters.length; f++) {
  (function (btn) {
    btn.addEventListener("click", function () {
      for (var a = 0; a < filters.length; a++) filters[a].classList.remove("active");
      btn.classList.add("active");
      var type = btn.getAttribute("data-filter");
      for (var c = 0; c < cards.length; c++) {
        var show = type === "all" || cards[c].getAttribute("data-category") === type;
        cards[c].style.display = show ? "" : "none";
      }
    });
  })(filters[f]);
}

/* ---------- enquiry form -> opens WhatsApp with the details ---------- */
var form = document.getElementById("quoteForm");
if (form) {
  // pre-select requirement if page link has ?req=...
  var want = new URLSearchParams(window.location.search).get("req");
  if (want) {
    var select = form.querySelector("select");
    for (var o = 0; o < select.options.length; o++) {
      if (select.options[o].text === want) select.selectedIndex = o;
    }
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var text =
      "Hello Mohd. Ashfaque Marble Arts, I want a quote.\n\n" +
      "Name: " + d.get("name") + "\n" +
      "Phone: " + d.get("phone") + "\n" +
      "City: " + (d.get("city") || "-") + "\n" +
      "Requirement: " + (d.get("need") || "-") + "\n" +
      "Message: " + (d.get("message") || "-");
    var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
    var ok = document.getElementById("formOk");
    ok.style.display = "block";
    ok.innerHTML = "<strong>Thank you!</strong> Tap the button to send your details on WhatsApp.<br><br>" +
      '<a class="btn btn-green" target="_blank" rel="noopener" href="' + url + '"><i class="fa-brands fa-whatsapp"></i> Send on WhatsApp</a>';
    window.open(url, "_blank");
  });
}

/* ---------- Open now / Closed now badge ---------- */
var badge = document.getElementById("openBadge");
if (badge) {
  var india = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  var today = HOURS[india.getDay()];
  var now = india.getHours() + india.getMinutes() / 60;
  var open = today && now >= today[0] && now < today[1];
  badge.textContent = open ? "Open now" : "Closed now";
  if (!open) badge.classList.add("closed");
}

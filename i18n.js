(function () {
  var LANGS = ["zh-CN", "zh-TW", "en", "ja", "ko"];
  var NAV = {
    "zh-CN": { privacy: "隐私政策", terms: "使用条款", support: "支持" },
    "zh-TW": { privacy: "隱私政策", terms: "使用條款", support: "支援" },
    en: { privacy: "Privacy", terms: "Terms", support: "Support" },
    ja: { privacy: "プライバシー", terms: "利用規約", support: "サポート" },
    ko: { privacy: "개인정보", terms: "이용약관", support: "지원" }
  };
  var TITLES = {
    privacy: {
      "zh-CN": "隐私政策 · SubCard",
      "zh-TW": "隱私政策 · SubCard",
      en: "Privacy Policy · SubCard",
      ja: "プライバシーポリシー · SubCard",
      ko: "개인정보 처리방침 · SubCard"
    },
    terms: {
      "zh-CN": "使用条款 · SubCard",
      "zh-TW": "使用條款 · SubCard",
      en: "Terms of Use · SubCard",
      ja: "利用規約 · SubCard",
      ko: "이용약관 · SubCard"
    },
    support: {
      "zh-CN": "支持与帮助 · SubCard",
      "zh-TW": "支援與說明 · SubCard",
      en: "Support · SubCard",
      ja: "サポート · SubCard",
      ko: "지원 · SubCard"
    }
  };

  function detect() {
    try {
      var saved = localStorage.getItem("shika-lang");
      if (saved && LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) {}
    var n = (navigator.language || "zh-CN").toLowerCase();
    if (n.indexOf("zh") === 0) {
      return n.indexOf("tw") >= 0 || n.indexOf("hk") >= 0 || n.indexOf("hant") >= 0 ? "zh-TW" : "zh-CN";
    }
    if (n.indexOf("ja") === 0) return "ja";
    if (n.indexOf("ko") === 0) return "ko";
    if (n.indexOf("en") === 0) return "en";
    return "zh-CN";
  }

  function apply(lang) {
    if (LANGS.indexOf(lang) < 0) lang = "zh-CN";
    document.documentElement.lang = lang;
    var panels = document.querySelectorAll(".lang-panel");
    for (var i = 0; i < panels.length; i++) {
      panels[i].hidden = panels[i].getAttribute("data-lang") !== lang;
    }
    var links = document.querySelectorAll("[data-nav]");
    for (var j = 0; j < links.length; j++) {
      var key = links[j].getAttribute("data-nav");
      if (NAV[lang] && NAV[lang][key]) links[j].textContent = NAV[lang][key];
    }
    var page = document.body.getAttribute("data-page");
    if (page && TITLES[page] && TITLES[page][lang]) document.title = TITLES[page][lang];
    var sel = document.getElementById("langSelect");
    if (sel) sel.value = lang;
    try { localStorage.setItem("shika-lang", lang); } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    var sel = document.getElementById("langSelect");
    if (sel) sel.addEventListener("change", function () { apply(sel.value); });
    apply(detect());
  });
})();

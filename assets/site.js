/* Add future languages by extending translations and the language menu in both pages. */
const translations = {
  en: {
    privacyButton: "Privacy Policy", supportButton: "User Support", languageButton: "Language",
    eyebrow: "A personal tool, built for one", heroLead: "Your inbox,", heroAccent: "a little more in order.",
    intro: "rpi-n8n is a personal email automation tool that runs on its author's own server. It reads the author's Gmail and creates summaries. It is not offered as a service to others.",
    learnPrivacy: "How your data is handled", principleOne: "Personal use only", principleTwo: "Runs on a private server", principleThree: "No public service", footerNote: "A small personal project.", footerPrivacy: "Privacy", footerHome: "Home",
    backHome: "Back to home", policyLabel: "rpi-n8n · Privacy", policyTitle: "Privacy Policy",
    policyIntro: "This policy explains how rpi-n8n handles email data when the author uses this personal automation application.",
    whoTitle: "Personal use", whoText: "rpi-n8n is a personal automation application used only by its author. It is not offered to or intended for other users.",
    accessTitle: "Gmail access and use", accessText: "With the author's authorization, the application accesses the author's Gmail messages to create summaries and organize email.",
    processingTitle: "Processing and AI services", processingText: "Email data is processed on the author's own server. To create summaries, email text is sent to an AI service provider selected by the author for processing.",
    sharingTitle: "Sharing and advertising", sharingText: "Email data is not sold, used for advertising, or shared with other people.",
    controlTitle: "Revoke access", controlText: "The author can revoke the application's access at any time through their Google Account settings.",
    googleSettings: "Open Google Account permissions", policyUpdated: "Last updated"
  },
  "zh-CN": {
    privacyButton: "隐私政策", supportButton: "联系我们", languageButton: "选择语言",
    eyebrow: "一款只为个人使用而打造的工具", heroLead: "让收件箱", heroAccent: "更有条理。",
    intro: "rpi-n8n 是一款仅供个人使用的邮件自动化工具，运行在作者自己的服务器上，用于读取作者本人的 Gmail 并生成摘要，不对外提供服务。",
    learnPrivacy: "了解邮件数据如何处理", principleOne: "仅供个人使用", principleTwo: "运行于个人服务器", principleThree: "不对外提供服务", footerNote: "一个小型个人项目。", footerPrivacy: "隐私政策", footerHome: "首页",
    backHome: "返回首页", policyLabel: "rpi-n8n · 隐私", policyTitle: "隐私权政策",
    policyIntro: "本政策说明作者使用这款个人自动化应用时 rpi-n8n 如何处理邮件数据。",
    whoTitle: "个人使用", whoText: "rpi-n8n 是仅供作者本人使用的个人自动化应用，不面向其他用户。",
    accessTitle: "Gmail 访问与使用", accessText: "经作者授权，应用会访问作者本人的 Gmail 邮件，用于生成摘要和整理邮件。",
    processingTitle: "数据处理与 AI 服务", processingText: "邮件数据仅在作者自己的服务器上处理。为生成摘要，邮件文本会发送给作者自行选择的 AI 服务提供商处理。",
    sharingTitle: "数据分享与广告", sharingText: "邮件数据不会被出售、用于广告或分享给其他人。",
    controlTitle: "撤销访问权限", controlText: "作者可以随时在 Google 账号设置中撤销该应用的访问权限。",
    googleSettings: "打开 Google 账号权限设置", policyUpdated: "最后更新于"
  }
};

const supportedLanguages = Object.keys(translations);
const params = new URLSearchParams(window.location.search);
const savedLanguage = window.localStorage.getItem("rpi-n8n-language");
let currentLanguage = params.get("lang") || savedLanguage || "en";
if (!supportedLanguages.includes(currentLanguage)) currentLanguage = "en";

function setLanguage(language, updateUrl = true) {
  if (!supportedLanguages.includes(language)) return;
  currentLanguage = language;
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = translations[language][element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document.title = document.body.querySelector(".policy")
    ? `${translations[language].policyTitle} — rpi-n8n`
    : "rpi-n8n — Personal email automation";
  window.localStorage.setItem("rpi-n8n-language", language);
  if (updateUrl) {
    const url = new URL(window.location.href);
    if (language === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", language);
    window.history.replaceState({}, "", url);
  }
}

setLanguage(currentLanguage, false);
document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.language);
    const menu = document.querySelector(".language-menu");
    const toggle = document.querySelector(".language-toggle");
    menu.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
  });
});

const languageToggle = document.querySelector(".language-toggle");
const languageMenu = document.querySelector(".language-menu");
languageToggle.addEventListener("click", () => {
  const isOpen = languageToggle.getAttribute("aria-expanded") === "true";
  languageToggle.setAttribute("aria-expanded", String(!isOpen));
  languageMenu.hidden = isOpen;
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".language-wrap")) {
    languageMenu.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    languageMenu.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  }
});

const supportEmail = window.RPI_N8N_CONFIG?.supportEmail?.trim();
if (supportEmail) {
  document.querySelectorAll("[data-support-link]").forEach((link) => {
    link.href = `mailto:${supportEmail}?subject=${encodeURIComponent("rpi-n8n User Support")}`;
  });
}
document.querySelector("#year").textContent = new Date().getFullYear();

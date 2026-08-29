/* ==========================================
   1. TIL TIZIMI (TRANSLATIONS)
   ========================================== */
const translations = {
    uz: {
        org: "Tashkilot", guide: "Yo'riqnoma", knowledge: "Bilimingiz", subjects: "Fanlar",
        login: "Kirish", register: "Ro'yxatdan o'tish", searchPlaceholder: "Qidirish...",
        heroTitle: "Aniq va Oddiy.", heroDesc: "Veb Sayt nomi — sizning barcha maqsadlaringiz uchun mukammal yechim.",
        secTitle: "Ikkinchi Bo'lim", secDesc: "Ushbu bo'lim qo'shimcha ma'lumotlar uchun mo'ljallangan."
    },
    en: {
        org: "Organization", guide: "Instructions", knowledge: "Your Knowledge", subjects: "Subjects",
        login: "Login", register: "Register", searchPlaceholder: "Search...",
        heroTitle: "Clear and Simple.", heroDesc: "Website Name is the perfect solution for all your goals.",
        secTitle: "Second Section", secDesc: "This section is designed for additional details."
    },
    ru: {
        org: "Организация", guide: "Инструкция", knowledge: "Ваши знания", subjects: "Предметы",
        login: "Вход", register: "Регистрация", searchPlaceholder: "Поиск...",
        heroTitle: "Четко и Просто.", heroDesc: "Unique — идеальное решение для всех ваших целей.",
        secTitle: "Второй Раздел", secDesc: "Этот раздел предназначен для дополнительной информации."
    }
};

const langSelect = document.getElementById('langSelect');
const mobileLangSelect = document.querySelector('.mobile-lang-select');
const searchBox = document.getElementById('searchBox');
const mobileSearchBox = document.querySelector('.mobile-search-box');

function handleLanguageChange(selectedLang) {
    const langData = translations[selectedLang];
    if (!langData) return;

    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (langData[key]) {
            element.classList.remove('lang-animate');
            void element.offsetWidth; 
            element.textContent = langData[key];
            element.classList.add('lang-animate');
        }
    });

    if (searchBox) searchBox.placeholder = langData.searchPlaceholder;
    if (mobileSearchBox) mobileSearchBox.placeholder = langData.searchPlaceholder;
    if (langSelect) langSelect.value = selectedLang;
    if (mobileLangSelect) mobileLangSelect.value = selectedLang;
    
    localStorage.setItem('siteLang', selectedLang);
}

const savedLang = localStorage.getItem('siteLang') || 'uz';
handleLanguageChange(savedLang);

if (langSelect) langSelect.addEventListener('change', (e) => handleLanguageChange(e.target.value));
if (mobileLangSelect) mobileLangSelect.addEventListener('change', (e) => handleLanguageChange(e.target.value));


/* ==========================================
   2. TEMA (DARK/LIGHT MODE)
   ========================================== */
const themeModeBtn = document.getElementById('themeModeBtn');
const themeModeBtnMobile = document.getElementById('themeModeBtnMobile');

function toggleTheme() {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    const newIcon = isLight ? '☀️' : '🌙';
    
    if (themeModeBtn) themeModeBtn.textContent = newIcon;
    if (themeModeBtnMobile) themeModeBtnMobile.textContent = newIcon;
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
}

if (themeModeBtn) themeModeBtn.addEventListener('click', toggleTheme);
if (themeModeBtnMobile) themeModeBtnMobile.addEventListener('click', toggleTheme);

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    if (themeModeBtn) themeModeBtn.textContent = '☀️';
    if (themeModeBtnMobile) themeModeBtnMobile.textContent = '☀️';
} else {
    if (themeModeBtn) themeModeBtn.textContent = '🌙';
    if (themeModeBtnMobile) themeModeBtnMobile.textContent = '🌙';
}


/* ==========================================
   3. KO'ZNI HIMOYA QILISH REJIMI
   ========================================== */
const eyeCareBtn = document.getElementById('eyeCareBtn');
const eyeCareBtnMobile = document.getElementById('eyeCareBtnMobile');

function toggleEyeCareMode() {
    document.body.classList.toggle('eye-care-mode');
    const isActive = document.body.classList.contains('eye-care-mode');

    if (eyeCareBtn) eyeCareBtn.classList.toggle('eye-active', isActive);
    if (eyeCareBtnMobile) eyeCareBtnMobile.classList.toggle('eye-active', isActive);
    localStorage.setItem('eyeCare', isActive ? 'active' : 'inactive');
}

if (eyeCareBtn) eyeCareBtn.addEventListener('click', toggleEyeCareMode);
if (eyeCareBtnMobile) eyeCareBtnMobile.addEventListener('click', toggleEyeCareMode);

if (localStorage.getItem('eyeCare') === 'active') {
    document.body.classList.add('eye-care-mode');
    if (eyeCareBtn) eyeCareBtn.classList.add('eye-active');
    if (eyeCareBtnMobile) eyeCareBtnMobile.classList.add('eye-active');
}


/* ==========================================
   4. DIZAYNNI ALMASHTIRISH (1, 2, 3, 4)
   ========================================== */
const designModeBtn = document.getElementById('designModeBtn');
const designModeBtnMobile = document.getElementById('designModeBtnMobile');

let currentDesign = localStorage.getItem('siteDesign') || '1';
document.body.setAttribute('data-design', currentDesign);

function changeDesignStyle() {
    currentDesign = currentDesign === '1' ? '2' : currentDesign === '2' ? '3' : currentDesign === '3' ? '4' : '1';
    document.body.setAttribute('data-design', currentDesign);
    localStorage.setItem('siteDesign', currentDesign);
}

if (designModeBtn) designModeBtn.addEventListener('click', changeDesignStyle);
if (designModeBtnMobile) designModeBtnMobile.addEventListener('click', changeDesignStyle);


/* ==========================================
   5. HZ VA YORUG'LIK MODALLARI
   ========================================== */
const hzModal = document.getElementById('hzModal');
const brightModal = document.getElementById('brightModal');
const hzSettingsBtn = document.getElementById('hzSettingsBtn');
const hzSettingsBtnMobile = document.getElementById('hzSettingsBtnMobile');
const closeHzModal = document.getElementById('closeHzModal');
const brightSettingsBtn = document.getElementById('brightSettingsBtn');
const brightSettingsBtnMobile = document.getElementById('brightSettingsBtnMobile');
const closeBrightModal = document.getElementById('closeBrightModal');
const brightnessSlider = document.getElementById('brightnessSlider');
const brightnessValue = document.getElementById('brightnessValue');

function openHzModal() { if (hzModal) hzModal.classList.add('active'); }
function closeHzModalFunc() { if (hzModal) hzModal.classList.remove('active'); }
if (hzSettingsBtn) hzSettingsBtn.addEventListener('click', openHzModal);
if (hzSettingsBtnMobile) hzSettingsBtnMobile.addEventListener('click', openHzModal);
if (closeHzModal) closeHzModal.addEventListener('click', closeHzModalFunc);

function openBrightModal() { if (brightModal) brightModal.classList.add('active'); }
function closeBrightModalFunc() { if (brightModal) brightModal.classList.remove('active'); }
if (brightSettingsBtn) brightSettingsBtn.addEventListener('click', openBrightModal);
if (brightSettingsBtnMobile) brightSettingsBtnMobile.addEventListener('click', openBrightModal);
if (closeBrightModal) closeBrightModal.addEventListener('click', closeBrightModalFunc);

let currentHz = 120;
document.querySelectorAll('.hz-option-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.hz-option-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentHz = parseInt(btn.getAttribute('data-hz')) || 120;
        if (hzSettingsBtn) hzSettingsBtn.textContent = `⚡ ${currentHz}Hz`;
        if (hzSettingsBtnMobile) hzSettingsBtnMobile.textContent = `⚡ ${currentHz}Hz`;
        closeHzModalFunc();
    });
});

if (brightnessSlider) {
    brightnessSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        if (brightnessValue) brightnessValue.textContent = `${val}%`;
        document.body.style.filter = `brightness(${val / 100})`;
        if (brightSettingsBtn) brightSettingsBtn.textContent = `🔆 ${val}%`;
        if (brightSettingsBtnMobile) brightSettingsBtnMobile.textContent = `🔆 ${val}%`;
    });
}


/* ==========================================
   6. BURGER MENYU VA TELEFON SCROLL EFFEKTI
   ========================================== */
const headerBurger = document.getElementById('headerBurger');
const headerMenu = document.getElementById('headerMenu');
const headerWrapper = document.querySelector('.header_wrapper');

if (headerBurger && headerMenu) {
    headerBurger.addEventListener('click', () => {
        headerBurger.classList.toggle('open');
        headerMenu.classList.toggle('active');
        document.body.style.overflow = headerMenu.classList.contains('active') ? 'hidden' : '';
    });
}

// Telefon versiyada pastga scroll qilganda header_wrapper o'zgarib navigatsiya chiqishi
window.addEventListener('scroll', () => {
    if (headerWrapper && window.innerWidth <= 900) {
        if (window.scrollY > 20) {
            headerWrapper.classList.add('scrolled');
        } else {
            headerWrapper.classList.remove('scrolled');
        }
    }
});

const footerBurger = document.getElementById('footerBurger');
const footerMenu = document.getElementById('footerMenu');
if (footerBurger && footerMenu) {
    footerBurger.addEventListener('click', () => {
        footerBurger.classList.toggle('open');
        footerMenu.classList.toggle('active');
    });
}


/* ==========================================
   7. ISMNI SAQLASH VA TIKLASH
   ========================================== */
let savedName = localStorage.getItem('name');
const resultsElement = document.getElementById('results');
if (resultsElement && savedName) {
    resultsElement.textContent = `Salom ${savedName}!`;
}

let nameInputEl = document.getElementById('name');
if (nameInputEl && savedName) {
    nameInputEl.value = savedName;
}

function saveData() {
    let nameInput = document.getElementById('name');
    if (nameInput && nameInput.value.trim() !== "") {
        let nameVal = nameInput.value.trim();
        localStorage.setItem('name', nameVal);
        
        if (resultsElement) {
            resultsElement.textContent = `Salom ${nameVal}!`;
        }
        alert("Ism muvaffaqiyatli saqlandi!");
    } else {
        alert("Iltimos, ismingizni kiriting!");
    }
}


/* ==========================================
   8. ULTIMATE GEMINI AI WIDGET
   ========================================== */
const aiStyles = document.createElement('style');
aiStyles.innerHTML = `
.ai-float-btn {
    position: fixed; bottom: 25px; right: 25px; width: 60px; height: 60px; border-radius: 50%;
    background: linear-gradient(135deg, #4f46e5, #9333ea); color: white; border: none;
    font-size: 26px; cursor: pointer; box-shadow: 0 10px 30px rgba(79, 70, 229, 0.5); z-index: 9999;
    display: flex; align-items: center; justify-content: center;
}
.ai-chat-container {
    position: fixed; bottom: 95px; right: 25px; width: 380px; max-width: 92vw; height: 500px;
    background: #13131a; color: #f3f4f6; border-radius: 24px; box-shadow: 0 20px 50px rgba(0,0,0,0.4);
    display: flex; flex-direction: column; overflow: hidden; z-index: 9999;
    transform: scale(0) translateY(40px); opacity: 0; transition: all 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.12);
}
.ai-chat-container.active { transform: scale(1) translateY(0); opacity: 1; }
.ai-chat-header { background: linear-gradient(135deg, #4f46e5, #9333ea); padding: 15px 20px; display: flex; justify-content: space-between; align-items: center; font-weight: 700; color: #fff; }
.ai-close-btn { background: rgba(255,255,255,0.2); border: none; color: white; width: 30px; height: 30px; border-radius: 50%; cursor: pointer; }
.ai-chat-body { flex: 1; padding: 15px; overflow-y: auto; display: flex; flex-direction: column; gap: 12px; font-size: 14px; }
.ai-msg { padding: 10px 14px; border-radius: 14px; max-width: 85%; word-break: break-word; }
.ai-msg.bot { background: rgba(255, 255, 255, 0.07); align-self: flex-start; }
.ai-msg.user { background: #4f46e5; color: white; align-self: flex-end; }
.ai-chat-footer { padding: 12px; background: rgba(0, 0, 0, 0.25); display: flex; gap: 8px; border-top: 1px solid rgba(255,255,255,0.08); }
.ai-chat-footer input { flex: 1; padding: 10px 16px; border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.15); background: rgba(255, 255, 255, 0.05); color: inherit; outline: none; }
.ai-send-btn { background: #4f46e5; color: white; border: none; padding: 10px 18px; border-radius: 20px; cursor: pointer; font-weight: 600; }
`;
document.head.appendChild(aiStyles);

const aiWidgetHTML = `
<div id="aiChatWidget" class="ai-chat-container">
    <div class="ai-chat-header">
        <span>✨ Ultimate Gemini AI</span>
        <button id="closeAiChat" class="ai-close-btn">&times;</button>
    </div>
    <div id="aiChatBody" class="ai-chat-body">
        <div class="ai-msg bot">Salom! Menga <b>"Fanlar"</b>, <b>"Tashkilot"</b> yoki <b>"Yo'riqnoma"</b> deb yozing!</div>
    </div>
    <div class="ai-chat-footer">
        <input type="text" id="aiInput" placeholder="Xabar yozing...">
        <button id="aiSendBtn" class="ai-send-btn">Yuborish</button>
    </div>
</div>
<button id="aiToggleBtn" class="ai-float-btn" title="Sun'iy intellekt">✨</button>
`;
document.body.insertAdjacentHTML('beforeend', aiWidgetHTML);

const aiToggleBtn = document.getElementById('aiToggleBtn');
const aiChatWidget = document.getElementById('aiChatWidget');
const closeAiChat = document.getElementById('closeAiChat');
const aiInput = document.getElementById('aiInput');
const aiSendBtn = document.getElementById('aiSendBtn');
const aiChatBody = document.getElementById('aiChatBody');

if (aiToggleBtn && aiChatWidget) {
    aiToggleBtn.addEventListener('click', () => aiChatWidget.classList.toggle('active'));
}
if (closeAiChat && aiChatWidget) {
    closeAiChat.addEventListener('click', () => aiChatWidget.classList.remove('active'));
}

function getUltimateAIResponse(userText) {
    const text = userText.toLowerCase().trim();
    if (text.includes('fan') || text.includes('subject')) {
        window.location.href = './file/fan.html';
        return `🚀 Fanlar sahifasiga o'tildi!`;
    }
    if (text.includes('tashkilot') || text.includes('org')) {
        window.location.href = './file/tash.html';
        return `🏢 Tashkilot sahifasiga o'tildi!`;
    }
    if (text.includes('yo\'riq') || text.includes('yoriq')) {
        window.location.href = './file/yoriq.html';
        return `📖 Yo'riqnoma sahifasiga o'tildi!`;
    }
    return `🤔 Kechirasiz, bu so'rov bo'yicha sahifa topolmadim.`;
}

function handleUserMessage() {
    if (!aiInput) return;
    const text = aiInput.value.trim();
    if (!text) return;

    const userMsgDiv = document.createElement('div');
    userMsgDiv.className = 'ai-msg user';
    userMsgDiv.textContent = text;
    aiChatBody.appendChild(userMsgDiv);
    aiInput.value = '';
    aiChatBody.scrollTop = aiChatBody.scrollHeight;

    setTimeout(() => {
        const botReply = getUltimateAIResponse(text);
        const botMsgDiv = document.createElement('div');
        botMsgDiv.className = 'ai-msg bot';
        botMsgDiv.innerHTML = botReply;
        aiChatBody.appendChild(botMsgDiv);
        aiChatBody.scrollTop = aiChatBody.scrollHeight;
    }, 300);
}

if (aiSendBtn) aiSendBtn.addEventListener('click', handleUserMessage);
if (aiInput) {
    aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserMessage();
    });
}


/* ==========================================
   9. QIDIRISH (SEARCH) FUNKSIYASI
   ========================================== */
function initSearch() {
    const searchInputs = [document.getElementById('searchBox'), document.querySelector('.mobile-search-box')];

    searchInputs.forEach(input => {
        if (!input) return;
        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            searchInputs.forEach(other => { if (other && other !== e.target) other.value = e.target.value; });

            document.querySelectorAll('main section, footer').forEach(section => {
                section.style.display = (query === '' || section.textContent.toLowerCase().includes(query)) ? '' : 'none';
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', initSearch);
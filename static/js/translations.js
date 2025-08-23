// translations.js

// 1) Define your language packs by key
const TRANSLATIONS = {
  en: {
    "site-title": "ArtisanAI - AI-Powered Folk Art Platform",
    "nav-home": "Home",
    "nav-artists": "Artists",
    "nav-marketplace": "Marketplace",
    "nav-about": "About",
    "nav-login": "Profile",
    "cart": "Cart",
    "hero-title": "ArtisanAI: Intelligent Digital Marketing Ecosystem",
    "hero-subtitle": "Empowering 500,000+ rural folk artists with AI-powered storytelling, dynamic pricing, and export compliance to break free from poverty and reach global markets",
    "join-artist": "Join as Artist",
    "explore-art": "Explore Art",
    "trending": "Trending",
    "quotes": "Quotes"
  },
  hi: {
    "site-title": "आर्टिसनAI - एआई संचालित लोक कला मंच",
    "nav-home": "होम",
    "nav-artists": "कलाकार",
    "nav-marketplace": "मार्केटप्लेस",
    "nav-about": "हमारे बारे में",
    "nav-login": "प्रोफ़ाइल",
    "cart": "कार्ट",
    "hero-title": "ArtisanAI: बुद्धिमान डिजिटल मार्केटिंग इकोसिस्टम",
    "hero-subtitle": "एआई आधारित कहानी, डायनमिक प्राइसिंग और एक्सपोर्ट अनुपालन के साथ 5 लाख से अधिक ग्रामीण लोक कलाकारों को गरीबी से बाहर निकालकर वैश्विक बाजार तक पहुँच",
    "join-artist": "कलाकार के रूप में जुड़ें",
    "explore-art": "कला देखें",
    "trending": "ट्रेंडिंग",
    "quotes": "उद्धरण"
  },
  kn: {
    "site-title": "ಆರ್ಟಿಸನ್AI - AI ಚಾಲಿತ ಜನಪದ ಕಲಾ ವೇದಿಕೆ",
    "nav-home": "ಮುಖಪುಟ",
    "nav-artists": "ಕಲಾವಿದರು",
    "nav-marketplace": "ಮಾರ್ಕೆಟ್‌ಪ್ಲೇಸ್",
    "nav-about": "ನಮ್ಮ ಬಗ್ಗೆ",
    "nav-login": "ಪ್ರೊಫೈಲ್",
    "cart": "ಕಾರ್ಟ್",
    "hero-title": "ArtisanAI: ಬುದ್ಧಿವಂತ ಡಿಜಿಟಲ್ ಮಾರುಕಟ್ಟೆ ಪರಿಸರ",
    "hero-subtitle": "AI ಕಥನ, ಚುರುಕು ಬೆಲೆ ಮತ್ತು ರಫ್ತು ಅನುಕೂಲಗಳೊಂದಿಗೆ 5 ಲಕ್ಷಕ್ಕೂ ಹೆಚ್ಚು ಗ್ರಾಮೀಣ ಜನಪದ ಕಲಾವಿದರಿಗೆ ಜಾಗತಿಕ ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶ",
    "join-artist": "ಕಲಾವಿದರಾಗಿ ಸೇರಿ",
    "explore-art": "ಕಲೆ ಅನ್ವೇಷಿಸಿ",
    "trending": "ಟ್ರೆಂಡಿಂಗ್",
    "quotes": "ಉಲ್ಲೇಖಗಳು"
  },
  ta: {
    "site-title": "ஆர்டிசன்AI - AI இயக்கப்படும் நாட்டுப்புறக் கலை தளம்",
    "nav-home": "முகப்பு",
    "nav-artists": "கலைஞர்கள்",
    "nav-marketplace": "மார்க்கெட்ப்ளேஸ்",
    "nav-about": "எங்களை பற்றி",
    "nav-login": "சுயவிவரம்",
    "cart": "வண்டி",
    "hero-title": "ArtisanAI: நுண்ணறிவு டிஜிட்டல் மார்க்கெட்டிங் சூழல்",
    "hero-subtitle": "கதை, விலை, ஏற்றுமதி இணக்கம் ஆகியவற்றுடன் 5 இலட்சம் கிராம கலைஞர்களை வறுமையிலிருந்து உலக சந்தைக்குக் கொண்டு செல்லுதல்",
    "join-artist": "கலைஞராக சேருங்கள்",
    "explore-art": "கலையைப் பாருங்கள்",
    "trending": "டிரெண்டிங்",
    "quotes": "மேற்கோள்கள்"
  }
};

// 2) Helpers
function getCurrentLang() {
  return localStorage.getItem('preferred-language') || 'en';
}

function setCurrentLang(lang) {
  localStorage.setItem('preferred-language', lang);
}

function translatePage(lang = getCurrentLang()) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Elements that declare data-translate="key"
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (!key) return;

    const text = dict[key];
    if (!text) return;

    // Set text content safely; preserve inputs/placeholders
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      if (el.hasAttribute('placeholder')) el.setAttribute('placeholder', text);
    } else if (el.tagName === 'TITLE') {
      document.title = text;
    } else {
      el.textContent = text;
    }
  });

  // Optional: translate common buttons by id if needed
  const joinBtn = document.getElementById('join-artist-btn');
  if (joinBtn && dict['join-artist']) joinBtn.textContent = dict['join-artist'];

  const exploreBtn = document.getElementById('explore-art-btn');
  if (exploreBtn && dict['explore-art']) exploreBtn.textContent = dict['explore-art'];
}

// Expose globally so app.js can call after dynamic renders
window.ArtisanI18n = {
  translatePage,
  getCurrentLang,
  setCurrentLang,
  TRANSLATIONS
};

// Auto-apply on load
document.addEventListener('DOMContentLoaded', () => {
  translatePage();
});

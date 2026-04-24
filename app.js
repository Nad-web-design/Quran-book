// Fonctions de popup stylisé
function styledConfirm(title, message) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;animation:fadeIn 0.3s ease';
    
    const modal = document.createElement('div');
    modal.style.cssText = 'background:var(--card);border-radius:16px;padding:32px;box-shadow:0 8px 32px rgba(0,0,0,0.3);max-width:400px;width:90%;animation:slideUp 0.3s ease;border:1px solid var(--border)';
    modal.innerHTML = `
      <h2 style="color:var(--gold);margin:0 0 16px;font-size:18px;font-weight:700">${title}</h2>
      <p style="color:var(--text);margin:0 0 24px;font-size:14px;line-height:1.5">${message}</p>
      <div style="display:flex;gap:12px;justify-content:flex-end">
        <button class="cancel-btn" style="flex:1;background:var(--card-light);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:12px;cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s" onmouseover="this.style.background='var(--border)'" onmouseout="this.style.background='var(--card-light)'">Annuler</button>
        <button class="confirm-btn" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px;cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">Confirmer</button>
      </div>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    modal.querySelector('.cancel-btn').onclick = () => {
      overlay.remove();
      resolve(false);
    };
    modal.querySelector('.confirm-btn').onclick = () => {
      overlay.remove();
      resolve(true);
    };
  });
}

function styledAlert(message) {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;animation:fadeIn 0.3s ease';
    
    const modal = document.createElement('div');
    modal.style.cssText = 'background:var(--card);border-radius:16px;padding:32px;box-shadow:0 8px 32px rgba(0,0,0,0.3);max-width:400px;width:90%;animation:slideUp 0.3s ease;border:1px solid var(--border);text-align:center';
    modal.innerHTML = `
      <p style="color:var(--text);margin:0 0 24px;font-size:14px;line-height:1.5">${message}</p>
      <button style="background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 32px;cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">OK</button>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    modal.querySelector('button').onclick = () => {
      overlay.remove();
      resolve();
    };
  });
}

function styledPrompt(message, placeholder = '') {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:9999;animation:fadeIn 0.3s ease';
    
    const modal = document.createElement('div');
    modal.style.cssText = 'background:var(--card);border-radius:16px;padding:32px;box-shadow:0 8px 32px rgba(0,0,0,0.3);max-width:400px;width:90%;animation:slideUp 0.3s ease;border:1px solid var(--border)';
    modal.innerHTML = `
      <p style="color:var(--text);margin:0 0 16px;font-size:14px;font-weight:600">${message}</p>
      <input type="text" placeholder="${placeholder}" style="width:100%;box-sizing:border-box;background:var(--card-light);border:1px solid var(--border);border-radius:10px;padding:12px;color:var(--text);font-size:14px;margin-bottom:24px;outline:none" autofocus>
      <div style="display:flex;gap:12px;justify-content:center">
        <button style="background:var(--border);color:var(--muted);border:none;border-radius:10px;padding:12px 24px;cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">Annuler</button>
        <button style="background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 24px;cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">OK</button>
      </div>
    `;
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    const input = modal.querySelector('input');
    const buttons = modal.querySelectorAll('button');
    
    const handleCancel = () => {
      overlay.remove();
      resolve(null);
    };
    
    const handleOk = () => {
      overlay.remove();
      resolve(input.value || null);
    };
    
    buttons[0].onclick = handleCancel;
    buttons[1].onclick = handleOk;
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleOk();
      if (e.key === 'Escape') handleCancel();
    });
    
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) handleCancel();
    });
  });
}

const S = document.getElementById('screen');
const NAV = document.getElementById('bottom-nav');
let isDark = false;
let playing = false;
let activeMood = '1';
let mastered = []; // Legacy - à ignorer, utiliser profiles[currentProfile].masteredVerses à la place
let currentProfile = 'Profil 1';
let profiles = JSON.parse(localStorage.getItem('profiles')) || {
  'Profil 1': { 
    name: 'Profil 1', 
    sourates: [], 
    mastered: [1, 2, 3],
    masteredVerses: {}, // Format: { "1 - Al-Fatiha": [1, 5, 7], "2 - Al-Baqara": [1, 2, ...] }
    favoris: [
      { sourate: 1, verset: 1, ar: "بِسْمِ اللَّهُ الرَّحْمَنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux.", category: "Miséricorde" },
      { sourate: 1, verset: 5, ar: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", fr: "C'est Toi Seul que nous adorons, et c'est Toi Seul dont nous implorons le secours.", category: "Confiance" },
      { sourate: 2, verset: 2, ar: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", fr: "Louange à Allah, Seigneur de l'univers.", category: "Gratitude" }
    ],
    notes: [],
    streak: 2,
    lastReadDate: new Date().toDateString(),
    lastSourate: null,
    objectif: 5,
    bestStreak: 2,
    readDays: [new Date().toDateString(), new Date(Date.now() - 86400000).toDateString()],
    duasLearning: {} // Format: { "doua_id": { status: 'not-learned'/'learning'/'memorized', date: '...' } }
  }
};

// Initialiser duasLearning pour tous les profils (rétrocompatibilité)
Object.keys(profiles).forEach(profileName => {
  if (!profiles[profileName].duasLearning) {
    profiles[profileName].duasLearning = {};
  }
});

const sourates = [
  {num:1,name:"Al-Fatiha",ar:"الفاتحة",v:7,prog:0},
  {num:2,name:"Al-Baqara",ar:"البقرة",v:286,prog:0},
  {num:3,name:"Al-Imran",ar:"آل عمران",v:200,prog:0},
  {num:4,name:"An-Nisa",ar:"النساء",v:176,prog:0},
  {num:5,name:"Al-Maidah",ar:"المائدة",v:120,prog:0},
  {num:6,name:"Al-An'am",ar:"الأنعام",v:165,prog:0},
  {num:7,name:"Al-A'raf",ar:"الأعراف",v:206,prog:0},
  {num:8,name:"Al-Anfal",ar:"الأنفال",v:75,prog:0},
  {num:9,name:"At-Tawbah",ar:"التوبة",v:129,prog:0},
  {num:10,name:"Yunus",ar:"يونس",v:109,prog:0},
  {num:11,name:"Hud",ar:"هود",v:123,prog:0},
  {num:12,name:"Yusuf",ar:"يوسف",v:111,prog:0},
  {num:13,name:"Ar-Rad",ar:"الرعد",v:43,prog:0},
  {num:14,name:"Ibrahim",ar:"إبراهيم",v:52,prog:0},
  {num:15,name:"Al-Hijr",ar:"الحجر",v:99,prog:0},
  {num:16,name:"An-Nahl",ar:"النحل",v:128,prog:0},
  {num:17,name:"Al-Isra",ar:"الإسراء",v:111,prog:0},
  {num:18,name:"Al-Kahf",ar:"الكهف",v:110,prog:0},
  {num:19,name:"Maryam",ar:"مريم",v:98,prog:0},
  {num:20,name:"Ta-Ha",ar:"طه",v:135,prog:0},
  {num:21,name:"Al-Anbiya",ar:"الأنبياء",v:112,prog:0},
  {num:22,name:"Al-Hajj",ar:"الحج",v:78,prog:0},
  {num:23,name:"Al-Muminun",ar:"المؤمنون",v:118,prog:0},
  {num:24,name:"An-Nur",ar:"النور",v:64,prog:0},
  {num:25,name:"Al-Furqan",ar:"الفرقان",v:77,prog:0},
  {num:26,name:"Ash-Shuara",ar:"الشعراء",v:227,prog:0},
  {num:27,name:"An-Naml",ar:"النمل",v:93,prog:0},
  {num:28,name:"Al-Qasas",ar:"القصص",v:88,prog:0},
  {num:29,name:"Al-Ankabut",ar:"العنكبوت",v:69,prog:0},
  {num:30,name:"Ar-Rum",ar:"الروم",v:60,prog:0},
  {num:31,name:"Luqman",ar:"لقمان",v:34,prog:0},
  {num:32,name:"As-Sajdah",ar:"السجدة",v:30,prog:0},
  {num:33,name:"Al-Ahzab",ar:"الأحزاب",v:73,prog:0},
  {num:34,name:"Saba",ar:"سبأ",v:54,prog:0},
  {num:35,name:"Fatir",ar:"فاطر",v:45,prog:0},
  {num:36,name:"Ya-Sin",ar:"يس",v:83,prog:0},
  {num:37,name:"As-Saffat",ar:"الصافات",v:182,prog:0},
  {num:38,name:"Sad",ar:"ص",v:88,prog:0},
  {num:39,name:"Az-Zumar",ar:"الزمر",v:75,prog:0},
  {num:40,name:"Ghafir",ar:"غافر",v:85,prog:0},
  {num:41,name:"Fussilat",ar:"فصلت",v:54,prog:0},
  {num:42,name:"Ash-Shura",ar:"الشورى",v:53,prog:0},
  {num:43,name:"Az-Zukhruf",ar:"الزخرف",v:89,prog:0},
  {num:44,name:"Ad-Dukhan",ar:"الدخان",v:59,prog:0},
  {num:45,name:"Al-Jathiyah",ar:"الجاثية",v:37,prog:0},
  {num:46,name:"Al-Ahqaf",ar:"الأحقاف",v:35,prog:0},
  {num:47,name:"Muhammad",ar:"محمد",v:38,prog:0},
  {num:48,name:"Al-Fath",ar:"الفتح",v:29,prog:0},
  {num:49,name:"Al-Hujurat",ar:"الحجرات",v:18,prog:0},
  {num:50,name:"Qaf",ar:"ق",v:45,prog:0},
  {num:51,name:"Az-Zariyat",ar:"الذاريات",v:60,prog:0},
  {num:52,name:"At-Tur",ar:"الطور",v:49,prog:0},
  {num:53,name:"An-Najm",ar:"النجم",v:62,prog:0},
  {num:54,name:"Al-Qamar",ar:"القمر",v:55,prog:0},
  {num:55,name:"Ar-Rahman",ar:"الرحمن",v:78,prog:0},
  {num:56,name:"Al-Waqiah",ar:"الواقعة",v:96,prog:0},
  {num:57,name:"Al-Hadid",ar:"الحديد",v:29,prog:0},
  {num:58,name:"Al-Mujadilah",ar:"المجادلة",v:22,prog:0},
  {num:59,name:"Al-Hashr",ar:"الحشر",v:24,prog:0},
  {num:60,name:"Al-Mumtahanah",ar:"الممتحنة",v:13,prog:0},
  {num:61,name:"As-Saff",ar:"الصف",v:14,prog:0},
  {num:62,name:"Al-Jumu'ah",ar:"الجمعة",v:11,prog:0},
  {num:63,name:"Al-Munafiqun",ar:"المنافقون",v:11,prog:0},
  {num:64,name:"At-Taghabun",ar:"التغابن",v:18,prog:0},
  {num:65,name:"At-Talaq",ar:"الطلاق",v:12,prog:0},
  {num:66,name:"At-Tahrim",ar:"التحريم",v:12,prog:0},
  {num:67,name:"Al-Mulk",ar:"الملك",v:30,prog:0},
  {num:68,name:"Al-Qalam",ar:"القلم",v:52,prog:0},
  {num:69,name:"Al-Haqqah",ar:"الحاقة",v:52,prog:0},
  {num:70,name:"Al-Ma'arij",ar:"المعارج",v:44,prog:0},
  {num:71,name:"Nuh",ar:"نوح",v:28,prog:0},
  {num:72,name:"Al-Jinn",ar:"الجن",v:28,prog:0},
  {num:73,name:"Al-Muzzammil",ar:"المزمل",v:20,prog:0},
  {num:74,name:"Al-Muddaththir",ar:"المدثر",v:56,prog:0},
  {num:75,name:"Al-Qiyamah",ar:"القيامة",v:40,prog:0},
  {num:76,name:"Al-Insan",ar:"الإنسان",v:31,prog:0},
  {num:77,name:"Al-Mursalat",ar:"المرسلات",v:50,prog:0},
  {num:78,name:"An-Naba",ar:"النبأ",v:40,prog:0},
  {num:79,name:"An-Nazi'at",ar:"الناعيات",v:46,prog:0},
  {num:80,name:"Abasa",ar:"عبس",v:42,prog:0},
  {num:81,name:"At-Takwir",ar:"التكوير",v:29,prog:0},
  {num:82,name:"Al-Infitar",ar:"الانفطار",v:19,prog:0},
  {num:83,name:"Al-Mutaffifin",ar:"المطففين",v:36,prog:0},
  {num:84,name:"Al-Inshiqaq",ar:"الانشقاق",v:25,prog:0},
  {num:85,name:"Al-Buruj",ar:"البروج",v:22,prog:0},
  {num:86,name:"At-Tariq",ar:"الطارق",v:17,prog:0},
  {num:87,name:"Al-A'la",ar:"الأعلى",v:19,prog:0},
  {num:88,name:"Al-Ghashiyah",ar:"الغاشية",v:26,prog:0},
  {num:89,name:"Al-Fajr",ar:"الفجر",v:30,prog:0},
  {num:90,name:"Al-Balad",ar:"البلد",v:20,prog:0},
  {num:91,name:"Ash-Shams",ar:"الشمس",v:15,prog:0},
  {num:92,name:"Al-Layl",ar:"الليل",v:21,prog:0},
  {num:93,name:"Ad-Duha",ar:"الضحى",v:11,prog:0},
  {num:94,name:"Ash-Sharh",ar:"الشرح",v:8,prog:0},
  {num:95,name:"At-Tin",ar:"التين",v:8,prog:0},
  {num:96,name:"Al-Alaq",ar:"العلق",v:19,prog:0},
  {num:97,name:"Al-Qadr",ar:"القدر",v:5,prog:0},
  {num:98,name:"Al-Bayyinah",ar:"البينة",v:8,prog:0},
  {num:99,name:"Az-Zilzal",ar:"الزلزلة",v:8,prog:0},
  {num:100,name:"Al-Adiyat",ar:"العاديات",v:11,prog:0},
  {num:101,name:"Al-Qari'ah",ar:"القارعة",v:11,prog:0},
  {num:102,name:"At-Takathur",ar:"التكاثر",v:8,prog:0},
  {num:103,name:"Al-Asr",ar:"العصر",v:3,prog:0},
  {num:104,name:"Al-Humazah",ar:"الهمزة",v:9,prog:0},
  {num:105,name:"Al-Fil",ar:"الفيل",v:5,prog:0},
  {num:106,name:"Quraysh",ar:"قريش",v:4,prog:0},
  {num:107,name:"Al-Ma'un",ar:"الماعون",v:7,prog:0},
  {num:108,name:"Al-Kawthar",ar:"الكوثر",v:3,prog:0},
  {num:109,name:"Al-Kafirun",ar:"الكافرون",v:6,prog:0},
  {num:110,name:"An-Nasr",ar:"النصر",v:3,prog:0},
  {num:111,name:"Al-Masad",ar:"المسد",v:5,prog:0},
  {num:112,name:"Al-Ikhlas",ar:"الإخلاص",v:4,prog:0},
  {num:113,name:"Al-Falaq",ar:"الفلق",v:5,prog:0},
  {num:114,name:"An-Nas",ar:"الناس",v:6,prog:0},
];

// Données enrichies des sourates avec traductions françaises et lieux de révélation
const sourateMeta = {
  1: {nameF:"L'Ouverture", revelation:"Mecque"},
  2: {nameF:"La Vache", revelation:"Médine"},
  3: {nameF:"La Famille d'Imran", revelation:"Médine"},
  4: {nameF:"Les Femmes", revelation:"Médine"},
  5: {nameF:"La Table Servie", revelation:"Médine"},
  6: {nameF:"Les Bestiaux", revelation:"Mecque"},
  7: {nameF:"Les Murailles", revelation:"Mecque"},
  8: {nameF:"Le Butin", revelation:"Médine"},
  9: {nameF:"Le Repentir", revelation:"Médine"},
  10: {nameF:"Jonas", revelation:"Mecque"},
  11: {nameF:"Hud", revelation:"Mecque"},
  12: {nameF:"Joseph", revelation:"Mecque"},
  13: {nameF:"Le Tonnerre", revelation:"Médine"},
  14: {nameF:"Abraham", revelation:"Mecque"},
  15: {nameF:"Al-Hijr", revelation:"Mecque"},
  16: {nameF:"L'Abeille", revelation:"Mecque"},
  17: {nameF:"Le Voyage Nocturne", revelation:"Mecque"},
  18: {nameF:"La Caverne", revelation:"Mecque"},
  19: {nameF:"Marie", revelation:"Mecque"},
  20: {nameF:"Ta-Ha", revelation:"Mecque"},
  21: {nameF:"Les Prophètes", revelation:"Mecque"},
  22: {nameF:"Le Pèlerinage", revelation:"Médine"},
  23: {nameF:"Les Croyants", revelation:"Mecque"},
  24: {nameF:"La Lumière", revelation:"Médine"},
  25: {nameF:"Le Discernement", revelation:"Mecque"},
  26: {nameF:"Les Poètes", revelation:"Mecque"},
  27: {nameF:"Les Fourmis", revelation:"Mecque"},
  28: {nameF:"Le Récit", revelation:"Mecque"},
  29: {nameF:"L'Araignée", revelation:"Mecque"},
  30: {nameF:"Les Romains", revelation:"Mecque"},
  31: {nameF:"Luqman", revelation:"Mecque"},
  32: {nameF:"La Prosternation", revelation:"Mecque"},
  33: {nameF:"Les Coalisés", revelation:"Médine"},
  34: {nameF:"Saba", revelation:"Mecque"},
  35: {nameF:"Créateur", revelation:"Mecque"},
  36: {nameF:"Ya-Sin", revelation:"Mecque"},
  37: {nameF:"Les Rangées", revelation:"Mecque"},
  38: {nameF:"Sad", revelation:"Mecque"},
  39: {nameF:"Les Groupes", revelation:"Mecque"},
  40: {nameF:"Le Pardon", revelation:"Mecque"},
  41: {nameF:"Ils Ont Expliqué", revelation:"Mecque"},
  42: {nameF:"La Consultation", revelation:"Mecque"},
  43: {nameF:"L'Ornement", revelation:"Mecque"},
  44: {nameF:"La Fumée", revelation:"Mecque"},
  45: {nameF:"L'Agenouillé", revelation:"Mecque"},
  46: {nameF:"Al-Ahqaf", revelation:"Mecque"},
  47: {nameF:"Muhammad", revelation:"Médine"},
  48: {nameF:"La Victoire", revelation:"Médine"},
  49: {nameF:"Les Appartements", revelation:"Médine"},
  50: {nameF:"Qaf", revelation:"Mecque"},
  51: {nameF:"Les Vents Éparpillés", revelation:"Mecque"},
  52: {nameF:"Le Mont", revelation:"Mecque"},
  53: {nameF:"L'Étoile", revelation:"Mecque"},
  54: {nameF:"La Lune", revelation:"Mecque"},
  55: {nameF:"Le Miséricordieux", revelation:"Médine"},
  56: {nameF:"L'Évènement Inevitable", revelation:"Mecque"},
  57: {nameF:"Le Fer", revelation:"Médine"},
  58: {nameF:"La Discussion", revelation:"Médine"},
  59: {nameF:"L'Exode", revelation:"Médine"},
  60: {nameF:"L'Éprouvée", revelation:"Médine"},
  61: {nameF:"Le Rang", revelation:"Médine"},
  62: {nameF:"Le Vendredi", revelation:"Médine"},
  63: {nameF:"Les Hypocrites", revelation:"Médine"},
  64: {nameF:"La Déception Mutuelle", revelation:"Médine"},
  65: {nameF:"Le Divorce", revelation:"Médine"},
  66: {nameF:"L'Interdiction", revelation:"Médine"},
  67: {nameF:"La Royauté", revelation:"Mecque"},
  68: {nameF:"La Plume", revelation:"Mecque"},
  69: {nameF:"La Réalité Inevitable", revelation:"Mecque"},
  70: {nameF:"Les Voies d'Ascension", revelation:"Mecque"},
  71: {nameF:"Noé", revelation:"Mecque"},
  72: {nameF:"Les Djinn", revelation:"Mecque"},
  73: {nameF:"L'Enveloppé", revelation:"Mecque"},
  74: {nameF:"Le Revêtu d'un Manteau", revelation:"Mecque"},
  75: {nameF:"La Résurrection", revelation:"Mecque"},
  76: {nameF:"L'Homme", revelation:"Médine"},
  77: {nameF:"Les Envoyés", revelation:"Mecque"},
  78: {nameF:"La Nouvelle", revelation:"Mecque"},
  79: {nameF:"Ceux Qui S'Arrachent", revelation:"Mecque"},
  80: {nameF:"Il Fronce Les Sourcils", revelation:"Mecque"},
  81: {nameF:"L'Assombrissement", revelation:"Mecque"},
  82: {nameF:"La Rupture", revelation:"Mecque"},
  83: {nameF:"Les Fraudeurs", revelation:"Mecque"},
  84: {nameF:"La Déchirure", revelation:"Mecque"},
  85: {nameF:"Les Constellations", revelation:"Mecque"},
  86: {nameF:"L'Astre Nocturne", revelation:"Mecque"},
  87: {nameF:"Le Très Haut", revelation:"Mecque"},
  88: {nameF:"L'Enveloppante", revelation:"Mecque"},
  89: {nameF:"L'Aube", revelation:"Mecque"},
  90: {nameF:"La Cité", revelation:"Mecque"},
  91: {nameF:"Le Soleil", revelation:"Mecque"},
  92: {nameF:"La Nuit", revelation:"Mecque"},
  93: {nameF:"La Clarté du Matin", revelation:"Mecque"},
  94: {nameF:"L'Ouverture de la Poitrine", revelation:"Mecque"},
  95: {nameF:"Le Figuier", revelation:"Mecque"},
  96: {nameF:"L'Adhérence", revelation:"Mecque"},
  97: {nameF:"La Nuit du Destin", revelation:"Mecque"},
  98: {nameF:"La Preuve", revelation:"Médine"},
  99: {nameF:"Le Tremblement de Terre", revelation:"Médine"},
  100: {nameF:"Les Coursiers", revelation:"Mecque"},
  101: {nameF:"Le Fracas", revelation:"Mecque"},
  102: {nameF:"La Compétition", revelation:"Mecque"},
  103: {nameF:"Le Temps", revelation:"Mecque"},
  104: {nameF:"Le Calomniateur", revelation:"Mecque"},
  105: {nameF:"L'Éléphant", revelation:"Mecque"},
  106: {nameF:"Quraysh", revelation:"Mecque"},
  107: {nameF:"Les Petits Services", revelation:"Mecque"},
  108: {nameF:"L'Abondance", revelation:"Mecque"},
  109: {nameF:"Les Infidèles", revelation:"Mecque"},
  110: {nameF:"Le Secours", revelation:"Médine"},
  111: {nameF:"Les Fibres", revelation:"Mecque"},
  112: {nameF:"L'Unicité", revelation:"Mecque"},
  113: {nameF:"L'Aube", revelation:"Mecque"},
  114: {nameF:"Les Hommes", revelation:"Mecque"},
};

const versets = [
  {num:1,ar:"بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ",fr:"Au nom d'Allah, le Tout Miséricordieux, le Très Miséricordieux."},
  {num:2,ar:"الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",fr:"Louange à Allah, Seigneur de l'univers."},
  {num:3,ar:"الرَّحْمَنِ الرَّحِيمِ",fr:"Le Tout Miséricordieux, le Très Miséricordieux."},
  {num:4,ar:"مَالِكِ يَوْمِ الدِّينِ",fr:"Maître du Jour de la rétribution."},
  {num:5,ar:"إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",fr:"C'est Toi Seul que nous adorons, et c'est Toi Seul dont nous implorons le secours."},
  {num:6,ar:"اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",fr:"Guide-nous dans le droit chemin."},
  {num:7,ar:"صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ",fr:"Le chemin de ceux que Tu as comblés de faveurs."},
];

function toggleTheme() {
  isDark = !isDark;
  document.body.classList.toggle('light', !isDark);
  document.getElementById('phone').classList.toggle('light', !isDark);
}

let lastScrollY = 0; // Garder le scroll global en mémoire
let lastSourateListScroll = 0; // Garder le scroll de la liste des sourates

function go(screen, data, startVerset = null) {
  // Capturer les positions de scroll AVANT le changement d'écran
  lastScrollY = window.scrollY;
  
  // Capturer aussi le scroll de la liste des sourates si on quitte depuis home
  const sourateList = document.getElementById('sourate-list');
  if (sourateList) {
    lastSourateListScroll = sourateList.scrollTop;
  }
  
  console.log('DEBUG go() - screen:', screen, 'profiles[currentProfile]:', profiles[currentProfile]);
  
  if (screen === 'splash') { NAV.classList.add('hidden'); }
  else { NAV.classList.remove('hidden'); }
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.s === screen);
  });
  if (screen === 'splash') renderSplash();
  else if (screen === 'home') renderHome();
  else if (screen === 'lecture') renderLecture(data || sourates[0], startVerset);
  else if (screen === 'progres') renderProgres();
  else if (screen === 'favoris') renderFavoris();
  else if (screen === 'journal') renderJournal();
  else if (screen === 'rabana') renderRabana();
  else if (screen === 'names99') render99Names();
  
  // Restaurer les positions de scroll après le rendu (sauf si on va en splash)
  if (screen !== 'splash') {
    // Attendre que le DOM soit complètement rendu
    setTimeout(() => {
      window.scrollTo(0, lastScrollY);
      
      // Restaurer aussi le scroll de la liste des sourates si on revient à home
      if (screen === 'home') {
        const newSourateList = document.getElementById('sourate-list');
        if (newSourateList) {
          newSourateList.scrollTop = lastSourateListScroll;
        }
      }
    }, 0);
  }
}

function renderSplash() {
  const profileList = Object.keys(profiles).map(pName => `
    <div class="profile-card" onclick="switchProfile('${pName}')">
      <div class="profile-info">
        <div class="profile-name">${pName}</div>
        <small>${getTotalMasteredVersesForProfile(pName)} versets maîtrisés</small>
      </div>
      <button class="delete-btn" onclick="event.stopPropagation();deleteProfile('${pName}')">🗑️</button>
    </div>`).join('');

  S.innerHTML = `
  <div class="screen splash">
    <button class="theme-toggle" onclick="toggleTheme()">${isDark ? '☀️' : '🌙'}</button>
    <div class="logo-box">📖</div>
    <h1>Mon Cahier du Coran</h1>
    <p class="bismillah">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
    <p class="sub">Au nom d'Allah, le Tout Miséricordieux</p>
    <div class="profiles-container">
      <h3 style="color:var(--text);margin-bottom:12px;font-size:14px">Mes Profils</h3>
      <div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:8px">
        ${profileList}
      </div>
    </div>
    <button class="btn-gold" onclick="createProfile()">➕ Créer un profil</button>
    
    <div style="margin-top:24px;padding:0 20px">
      <h3 style="color:var(--muted);font-size:11px;font-weight:700;letter-spacing:1px;margin:0 0 16px;text-transform:uppercase">Dhikr & Spiritualité</h3>
      
      <div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">
        <div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px;display:flex;gap:16px;cursor:pointer;transition:all 0.3s;align-items:flex-start" onclick="go('rabana')" onmouseover="this.style.boxShadow='0 8px 24px rgba(30,136,229,0.15)';this.style.transform='translateY(-2px)'" onmouseout="this.style.boxShadow='none';this.style.transform='translateY(0)'">
          <div style="background:rgba(255,193,7,0.2);border-radius:12px;padding:12px;width:48px;height:48px;display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0">🤲</div>
          <div style="flex:1;min-width:0">
            <h4 style="color:var(--text);font-size:15px;font-weight:700;margin:0 0 4px">Rabana (Invocations)</h4>
            <p style="color:var(--muted);font-size:12px;margin:0 0 10px;line-height:1.4">${citadelData.rabana.length} Invocations · Supplications du Coran</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span style="background:var(--card-light);color:var(--gold);padding:4px 10px;border-radius:16px;font-size:11px;font-weight:600">الدعاء</span>
              <span style="background:var(--card-light);color:var(--gold);padding:4px 10px;border-radius:16px;font-size:11px;font-weight:600">الرجاء</span>
            </div>
          </div>
          <div style="font-size:20px;color:var(--gold);flex-shrink:0">→</div>
        </div>
        
        <div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px;display:flex;gap:16px;cursor:pointer;transition:all 0.3s;align-items:flex-start" onclick="go('names99')" onmouseover="this.style.boxShadow='0 8px 24px rgba(30,136,229,0.15)';this.style.transform='translateY(-2px)'" onmouseout="this.style.boxShadow='none';this.style.transform='translateY(0)'">
          <div style="background:rgba(255,193,7,0.2);border-radius:12px;padding:12px;width:48px;height:48px;display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0">✨</div>
          <div style="flex:1;min-width:0">
            <h4 style="color:var(--text);font-size:15px;font-weight:700;margin:0 0 4px">Les 99 Noms d'Allah</h4>
            <p style="color:var(--muted);font-size:12px;margin:0 0 10px;line-height:1.4">Asma ul-Husna · Apprendre & méditer</p>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span style="background:var(--card-light);color:var(--gold);padding:4px 10px;border-radius:16px;font-size:11px;font-weight:600">الملك</span>
              <span style="background:var(--card-light);color:var(--gold);padding:4px 10px;border-radius:16px;font-size:11px;font-weight:600">الرحيم</span>
              <span style="background:var(--card-light);color:var(--gold);padding:4px 10px;border-radius:16px;font-size:11px;font-weight:600">الرَّحْمٰن</span>
            </div>
          </div>
          <div style="font-size:20px;color:var(--gold);flex-shrink:0">→</div>
        </div>
      </div>
    </div>
    
    <p class="splash-user">Profil actif: <b>${currentProfile}</b></p>
  </div>`;
}

async function createProfile() {
  const name = await styledPrompt('Nom du profil:', 'Ex: Profil personnel');
  if (name && name.trim()) {
    if (profiles[name.trim()]) {
      await styledAlert('Ce profil existe déjà!');
    } else {
      profiles[name.trim()] = { 
        name: name.trim(), 
        sourates: [], 
        mastered: [],
        favoris: [],
        notes: [],
        streak: 0,
        lastReadDate: null,
        lastSourate: null,
        objectif: 5
      };
      saveProfiles();
      switchProfile(name.trim());
    }
  }
}

function switchProfile(name) {
  currentProfile = name;
  mastered = profiles[name].mastered || [];
  updateStreak();
  go('home');
}

function updateStreak() {
  const today = new Date().toDateString();
  const lastRead = profiles[currentProfile].lastReadDate;
  const yesterday = new Date(Date.now() - 86400000).toDateString();
  
  if (lastRead === today) return;
  if (lastRead === yesterday) {
    profiles[currentProfile].streak = (profiles[currentProfile].streak || 0) + 1;
  } else {
    profiles[currentProfile].streak = 1;
  }
  
  // Mettre à jour le meilleur record
  if (profiles[currentProfile].streak > (profiles[currentProfile].bestStreak || 0)) {
    profiles[currentProfile].bestStreak = profiles[currentProfile].streak;
  }
  
  profiles[currentProfile].lastReadDate = today;
  saveProfiles();
}

function deleteProfile(name) {
  if (Object.keys(profiles).length <= 1) {
    styledAlert('Vous devez garder au moins un profil!');
    return;
  }
  styledConfirm('Supprimer le profil', `Êtes-vous sûr de vouloir supprimer le profil "${name}"?`).then(confirmed => {
    if (confirmed) {
      delete profiles[name];
      if (currentProfile === name) {
        currentProfile = Object.keys(profiles)[0];
        mastered = profiles[currentProfile].mastered || [];
      }
      saveProfiles();
      renderSplash();
    }
  });
}

function saveProfiles() {
  profiles[currentProfile].mastered = mastered;
  profiles[currentProfile].favoris = profiles[currentProfile].favoris || [];
  profiles[currentProfile].notes = profiles[currentProfile].notes || {};
  profiles[currentProfile].masteredVerses = profiles[currentProfile].masteredVerses || {};
  console.log('Sauvegarde masteredVerses:', profiles[currentProfile].masteredVerses);
  localStorage.setItem('profiles', JSON.stringify(profiles));
}

// Helper: compter tous les versets maîtrisés pour un profil spécifique
function getTotalMasteredVersesForProfile(profileName) {
  let total = 0;
  Object.values(profiles[profileName].masteredVerses || {}).forEach(versetList => {
    total += versetList.length;
  });
  return total;
}

// Helper: compter tous les versets maîtrisés pour le profil actuel
function getTotalMasteredVerses() {
  return getTotalMasteredVersesForProfile(currentProfile);
}

function renderHome() {
  // Calculer la progression pour chaque sourate basée sur les versets maîtrisés
  const list = sourates.map(s => {
    const surateKey = `${s.num} - ${s.name}`;
    const masteredCount = profiles[currentProfile].masteredVerses?.[surateKey]?.length || 0;
    const progression = Math.round((masteredCount / s.v) * 100);
    
    return `
    <button class="sourate-item" onclick='go("lecture", ${JSON.stringify(s)})'>
      <div class="s-num ${progression === 100 ? 'done' : ''}">${s.num}</div>
      <div class="s-info">
        <div class="s-row">
          <span class="s-name">${s.name}</span>
          <span class="s-ar">${s.ar}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="s-prog-bar"><div class="s-prog-fill ${progression === 100 ? 'done' : ''}" style="width:${progression}%"></div></div>
          <span class="s-pct">${progression}%</span>
        </div>
      </div>
    </button>`;
  }).join('');

  S.innerHTML = `
  <div class="screen">
    <div class="home-header">
      <div class="home-top">
        <div><p>Salam, <b style="color:var(--gold)">${currentProfile} 👋</b></p><h2>Mes Sourates</h2></div>
        <button class="theme-toggle" style="position:static" onclick="toggleTheme()">${isDark ? '☀️' : '🌙'}</button>
      </div>
      <div class="stats-row">
        <div class="streak-card"><span class="fire">🔥</span><div><b>${profiles[currentProfile].streak || 0} jours</b><small>Série en cours</small></div></div>
        <div class="goal-card" onclick="changeObjectif()"><p>Objectif du jour</p><div class="prog-bar"><div class="prog-fill" style="width:${Math.min(100, (getTotalMasteredVerses() / (profiles[currentProfile].objectif || 5)) * 100)}%"></div></div><small>${Math.min(getTotalMasteredVerses(), profiles[currentProfile].objectif || 5)} / ${profiles[currentProfile].objectif || 5} versets</small></div>
      </div>
      ${profiles[currentProfile].lastSourate ? `<button class="resume-btn" onclick='go("lecture", ${JSON.stringify(profiles[currentProfile].lastSourate)}, ${profiles[currentProfile].lastMasteredVerset || 1})'>
        <div class="left"><p>▶ Reprendre</p><b>${profiles[currentProfile].lastSourate.name}</b></div>
        <span style="color:var(--green);font-size:20px">→</span>
      </button>` : ''}
    </div>
    <div class="search-bar"><span>🔍</span><input placeholder="Rechercher une sourate..." oninput="filterSourates(this.value)"></div>
    <div class="sourate-list" id="sourate-list">${list}</div>
  </div>`;
  
  window.editObjectif = () => {
    const newObj = prompt('Quel est ton objectif quotidien (nombre de versets)?', profiles[currentProfile].objectif || 5);
    if (newObj && !isNaN(newObj) && newObj > 0) {
      profiles[currentProfile].objectif = parseInt(newObj);
      saveProfiles();
      renderHome();
    }
  };
}

function changeObjectif() {
  const newObj = prompt('Quel est ton objectif quotidien?', profiles[currentProfile].objectif || 5);
  if (newObj && !isNaN(newObj) && newObj > 0) {
    profiles[currentProfile].objectif = parseInt(newObj);
    saveProfiles();
    renderHome();
  }
}

function filterSourates(q) {
  const list = sourates.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.ar.includes(q));
  document.getElementById('sourate-list').innerHTML = list.map(s => `
    <button class="sourate-item" onclick='go("lecture", ${JSON.stringify(s)})'>
      <div class="s-num ${s.prog === 100 ? 'done' : ''}">${s.num}</div>
      <div class="s-info">
        <div class="s-row"><span class="s-name">${s.name}</span><span class="s-ar">${s.ar}</span></div>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="s-prog-bar"><div class="s-prog-fill ${s.prog === 100 ? 'done' : ''}" style="width:${s.prog}%"></div></div>
          <span class="s-pct">${s.prog}%</span>
        </div>
      </div>
    </button>`).join('');
}

function renderLecture(s, startVerset = null) {
  let showTrad = true;
  let activeTab = 'lecture';
  let activeV = startVerset || 1;
  let revisionRevealed = {};
  
  // Mémoriser la sourate
  profiles[currentProfile].lastSourate = s;
  
  // Initialiser masteredVerses si n'existe pas
  if (!profiles[currentProfile].masteredVerses) {
    profiles[currentProfile].masteredVerses = {};
  }
  
  // Clé de la sourate pour stockage
  const surateKey = `${s.num} - ${s.name}`;
  const masteredInThisSourate = profiles[currentProfile].masteredVerses[surateKey] || [];
  
  // Tracker le jour lu pour la heatmap
  const today = new Date().toDateString();
  if (!profiles[currentProfile].readDays) {
    profiles[currentProfile].readDays = [];
  }
  if (!profiles[currentProfile].readDays.includes(today)) {
    profiles[currentProfile].readDays.push(today);
  }
  
  saveProfiles();
  
  // Charger les versets via l'API Quran Cloud (HYBRID MODE)
  let versetsData = [];
  let isLoadingVersets = true;
  let translationsCache = JSON.parse(localStorage.getItem('translationsCache')) || {};
  
  // Rendre toggleFavoris accessible avec les données
  window.toggleFavorisInLecture = (sourate, verset) => {
    const favoris = profiles[currentProfile].favoris || [];
    const index = favoris.findIndex(f => f.sourate === sourate && f.verset === verset);
    if (index > -1) {
      favoris.splice(index, 1);
    } else {
      const v = versetsData.find(ve => ve.num === verset);
      if (v) {
        favoris.push({ sourate, verset, ar: v.ar, fr: v.fr, category: 'Non classé' });
      }
    }
    profiles[currentProfile].favoris = favoris;
    saveProfiles();
    build(); // Rafraîchir sans recharger l'API
  };
  
  function build() {
    const favoris = profiles[currentProfile].favoris || [];
    const currentMastered = profiles[currentProfile].masteredVerses[surateKey] || [];
    
    // Afficher un écran de chargement si les versets se chargent
    if (isLoadingVersets || versetsData.length === 0) {
      S.innerHTML = `
      <div class="screen">
        <div style="padding:40px 20px;text-align:center">
          <div style="font-size:48px;margin-bottom:16px">📖</div>
          <p style="color:var(--text);font-weight:600;margin-bottom:8px">Chargement de la sourate...</p>
          <p style="color:var(--muted);font-size:14px">${s.name}</p>
        </div>
      </div>
      `;
      return;
    }
    
    let vList = '';
    if (activeTab === 'lecture') {
      vList = versetsData.map(v => {
        const isFav = favoris.some(f => f.sourate === s.num && f.verset === v.num);
        return `
        <div class="verset-card ${activeV === v.num ? 'active' : ''}" onclick="setActiveV(${v.num})">
          <div class="verset-top">
            <div class="v-num ${activeV === v.num ? 'active' : ''}">${v.num}</div>
            <div style="display:flex;gap:8px">
              <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation();toggleFavorisInLecture(${s.num}, ${v.num})">${isFav ? '⭐' : '☆'}</button>
              <button class="check-btn ${currentMastered.includes(v.num) ? 'done' : ''}" onclick="event.stopPropagation();toggleMastered(${v.num})">${currentMastered.includes(v.num) ? '✅' : '○'}</button>
            </div>
          </div>
          <p class="v-arabic">${v.ar}</p>
          ${showTrad ? `<p class="v-trad">${v.fr}</p>` : ''}
        </div>`;
      }).join('');
    } else if (activeTab === 'revision') {
      vList = versetsData.map(v => {
        const isRevealed = revisionRevealed[v.num];
        return `
        <div class="verset-card revision-card ${isRevealed ? 'revealed' : ''}">
          <div class="verset-top">
            <div class="v-num">${v.num}</div>
            <button class="check-btn ${currentMastered.includes(v.num) ? 'done' : ''}" onclick="event.stopPropagation();toggleMastered(${v.num})">${currentMastered.includes(v.num) ? '✅' : '○'}</button>
          </div>
          <p class="v-arabic">${v.ar}</p>
          <button class="reveal-btn" onclick="toggleReveal(${v.num})" style="width:100%;margin-top:10px;background:rgba(30,136,229,.1);border:1px solid rgba(30,136,229,.3);border-radius:8px;padding:8px;color:var(--gold);font-size:12px;cursor:pointer;font-weight:600">${isRevealed ? '✓ Voir la traduction' : '? Voir la traduction'}</button>
          ${isRevealed ? `<p class="v-trad" style="margin-top:10px">${v.fr}</p>` : ''}
        </div>`;
      }).join('');
    }

    // Sauvegarder la position du scroll AVANT modification
    const oldVersetList = document.querySelector('.verset-list');
    const scrollPos = oldVersetList ? oldVersetList.scrollTop : 0;

    // Sauvegarder aussi la position globale
    const oldScroll = window.scrollY;
    
    S.innerHTML = `
    <div class="screen">
      <div class="lecture-header">
        <button class="back-btn" onclick="go('home')">←</button>
        <div><h3>${s.name}</h3><small>${s.v} versets • Mecquoise</small></div>
        <span class="s-ar-big">${s.ar}</span>
      </div>
      <div class="lecture-tabs">
        <button class="tab-btn ${activeTab === 'lecture' ? 'active' : ''}" onclick="switchTab('lecture')">🌍 Traduction</button>
        <button class="tab-btn ${activeTab === 'revision' ? 'active' : ''}" onclick="switchTab('revision')">🧠 Révision</button>
      </div>
      <div class="verset-list">${vList}</div>
    </div>`;

    // Restaurer les deux positions de scroll
    requestAnimationFrame(() => {
      const newVersetList = document.querySelector('.verset-list');
      if (newVersetList) {
        newVersetList.scrollTop = scrollPos;
      }
      window.scrollTo(0, oldScroll);
    });

    window.toggleTrad = () => { showTrad = !showTrad; build(); };
    window.switchTab = (tab) => { activeTab = tab; build(); };
    window.toggleReveal = (n) => { revisionRevealed[n] = !revisionRevealed[n]; build(); };
    window.setActiveV = (n) => { activeV = n; build(); };
    window.toggleMastered = (n) => { 
      const key = surateKey;
      if (!profiles[currentProfile].masteredVerses[key]) {
        profiles[currentProfile].masteredVerses[key] = [];
      }
      const idx = profiles[currentProfile].masteredVerses[key].indexOf(n);
      if (idx > -1) {
        profiles[currentProfile].masteredVerses[key].splice(idx, 1);
      } else {
        profiles[currentProfile].masteredVerses[key].push(n);
        // Mémoriser le dernier verset maîtrisé
        profiles[currentProfile].lastMasteredVerset = n;
      }
      saveProfiles(); 
      build(); 
    };
  }
  
  // Afficher le spinner de chargement
  build();
  
  // HYBRID MODE: Charger arabe + traduction en parallèle
  // Note: /verses/by_chapter paginne par 10, donc on doit boucler pour tous les versets
  Promise.all([
    // Charger le texte arabe
    fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${s.num}`)
      .then(r => r.json()),
    // Charger la traduction française (Hamidullah ID 31) - avec pagination
    (async () => {
      let allVerses = [];
      let page = 1;
      let hasMore = true;
      while (hasMore) {
        const resp = await fetch(`https://api.quran.com/api/v4/verses/by_chapter/${s.num}?translations=31&limit=100&page=${page}`);
        const data = await resp.json();
        allVerses = allVerses.concat(data.verses || []);
        hasMore = data.pagination?.next_page !== null;
        page++;
      }
      return { verses: allVerses };
    })()
  ])
    .then(([arabicData, translationData]) => {
      if (arabicData.verses && translationData.verses) {
        // Fusionner les deux
        versetsData = arabicData.verses.map((v, idx) => {
          const verseNum = parseInt(v.verse_key.split(':')[1]);
          const translationVerse = translationData.verses.find(tv => tv.verse_number === verseNum);
          let frText = translationVerse?.translations?.[0]?.text || `[Verset ${verseNum}]`;
          // Nettoyer les balises HTML et footnotes
          frText = frText
            .replace(/<[^>]*>/g, '') // Supprimer toutes les balises HTML
            .replace(/[\s\u00A0]+\d+\s*$/g, '') // Supprimer les numéros de footnote à la fin (y compris espaces insécables)
            .replace(/^\d+[\s\u00A0]+/g, '') // Supprimer les numéros au début
            .trim();
          return {
            num: verseNum,
            ar: v.text_uthmani,
            fr: frText
          };
        });
        // Mettre en cache
        translationsCache[s.num] = {};
        versetsData.forEach(v => {
          translationsCache[s.num][v.num] = v.fr;
        });
        localStorage.setItem('translationsCache', JSON.stringify(translationsCache));
      }
      isLoadingVersets = false;
      build();
    })
    .catch(err => {
      console.error('Erreur chargement API:', err);
      // Fallback: charger juste l'arabe
      fetch(`https://api.quran.com/api/v4/quran/verses/uthmani?chapter_number=${s.num}`)
        .then(r => r.json())
        .then(data => {
          if (data.verses) {
            versetsData = data.verses.map(v => {
              const verseNum = parseInt(v.verse_key.split(':')[1]);
              const cachedTr = translationsCache[s.num]?.[verseNum];
              return {
                num: verseNum,
                ar: v.text_uthmani,
                fr: cachedTr || `[Verset ${verseNum}]`
              };
            });
          }
          isLoadingVersets = false;
          build();
        })
        .catch(err2 => {
          console.error('Erreur complète:', err2);
          versetsData = Array.from({length: s.v}, (_, i) => ({
            num: i + 1,
            ar: `[الآية ${i + 1}]`,
            fr: `Verset ${i + 1}`
          }));
          isLoadingVersets = false;
          build();
        });
    });
}

function toggleFavoris(sourate, verset) {
  const favoris = profiles[currentProfile].favoris || [];
  const index = favoris.findIndex(f => f.sourate === sourate && f.verset === verset);
  if (index > -1) {
    favoris.splice(index, 1);
  } else {
    const v = versetsData.find(ve => ve.num === verset);
    const detectedCategory = detectCategory(v.ar, v.fr);
    favoris.push({ sourate, verset, ar: v.ar, fr: v.fr, category: detectedCategory });
  }
  profiles[currentProfile].favoris = favoris;
  saveProfiles();
  renderLecture(sourates.find(s => s.num === sourate));
}

function setFavCategory(sourate, verset, category) {
  const favoris = profiles[currentProfile].favoris || [];
  const fav = favoris.find(f => f.sourate === sourate && f.verset === verset);
  if (fav) {
    fav.category = category || null;
    profiles[currentProfile].favoris = favoris;
    saveProfiles();
    renderFavoris();
  }
}

function copyFavori(sourate, verset) {
  const favoris = profiles[currentProfile].favoris || [];
  const fav = favoris.find(f => f.sourate === sourate && f.verset === verset);
  if (fav) {
    const text = `Sourate ${sourate}, Verset ${verset}\n\n${fav.ar}\n\n${fav.fr}`;
    navigator.clipboard.writeText(text).then(() => {
      alert('✅ Verset copié!');
    }).catch(() => {
      alert('Erreur lors de la copie');
    });
  }
}

function playVersetAudio(arabicText) {
  // Utiliser l'API Web Speech pour lire le texte arabe
  const utterance = new SpeechSynthesisUtterance(arabicText);
  utterance.lang = 'ar-SA';
  utterance.rate = 0.8;
  speechSynthesis.speak(utterance);
}

function getWeekActivity() {
  const today = new Date();
  const days = [];
  const labels = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
  
  // Récupérer les 7 derniers jours en commençant par Lundi
  // Trouver le lundi de cette semaine
  let mondayDate = new Date(today);
  const dayOfWeek = today.getDay();
  const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1); // Ajuste pour que lundi = 1
  mondayDate.setDate(diff);
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(mondayDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toDateString();
    
    // Vérifier si c'est un jour de lecture
    const readDays = profiles[currentProfile].readDays || [];
    const isActive = readDays.includes(dateStr);
    
    days.push({
      label: labels[i],
      date: dateStr,
      active: isActive
    });
  }
  
  return days;
}

function calculateAssiduity() {
  // Initialiser le compteur d'assiduité s'il n'existe pas
  if (!profiles[currentProfile].readDays) {
    profiles[currentProfile].readDays = [];
  }
  
  const readDays = profiles[currentProfile].readDays;
  const today = new Date().toDateString();
  
  // Ajouter aujourd'hui si on a lu et que ce n'est pas déjà compté
  if (mastered.length > 0 && !readDays.includes(today)) {
    readDays.push(today);
    saveProfiles();
  }
  
  // Compter les jours uniques de lecture
  const totalDays = readDays.length;
  
  // Calculer la série actuelle (jours consécutifs)
  const currentStreak = profiles[currentProfile].streak || 0;
  
  return {
    totalDays: totalDays,
    currentStreak: currentStreak,
    consistency: Math.round((totalDays / Math.max(1, Math.round((new Date() - new Date(profiles[currentProfile].lastReadDate || new Date())) / (1000 * 60 * 60 * 24)) + 1)) * 100)
  };
}

function renderProgres() {
  // Forcer la synchronisation des données
  saveProfiles();
  
  const profile = profiles[currentProfile];
  const streak = profile.streak || 0;
  const bestStreak = profile.bestStreak || streak;
  
  // Compter tous les versets maîtrisés (par sourate)
  let versetsAppris = 0;
  Object.values(profile.masteredVerses || {}).forEach(versetList => {
    versetsAppris += versetList.length;
  });
  
  // Compter les sourates où TOUS les versets sont maîtrisés
  const sourateMaitrises = sourates.filter(s => {
    const surateKey = `${s.num} - ${s.name}`;
    const masteredInSourate = profile.masteredVerses?.[surateKey] || [];
    return masteredInSourate.length === s.v; // Tous les versets sont maîtrisés
  }).length;
  
  // Calculer le Coran lu : 
  // = versets appris + (versets totaux des sourates complètement maîtrisées qui ne sont pas déjà comptés)
  let versetsTotaux = versetsAppris;
  
  // Ajouter les versets complets des sourates maîtrisées (déjà comptés dans versetsAppris, donc on ne double-compte pas)
  // Le calcul est simplement : tous les versets individuels = Coran lu
  
  const percentageCoranRaw = (versetsAppris / 6236) * 100;
  const percentageCoran = percentageCoranRaw.toFixed(2); // Afficher 2 décimales
  console.log('DEBUG - versetsAppris:', versetsAppris, 'sourateMaitrises:', sourateMaitrises, 'percentageCoran:', percentageCoran);
  
  const readDays = profile.readDays || [];
  const heatmapData = generateHeatmap(readDays);
  const weekActivity = getWeekActivity();
  
  S.innerHTML = `
  <div class="screen">
    <div class="page-header"><h2>Mes Progrès</h2><p>Ton parcours d'apprentissage</p></div>
    <div class="page-scroll">
      <!-- Statistiques principales en haut -->
      <div class="stats-grid">
        <div class="stat-card">
          <p>📖 Versets appris</p>
          <b>${versetsAppris}</b>
          <small>au total</small>
        </div>
        <div class="stat-card">
          <p>✨ Sourates maîtrisées</p>
          <b>${sourateMaitrises}</b>
          <small>/ 114</small>
        </div>
        <div class="stat-card">
          <p>🎯 Coran lu</p>
          <b>${percentageCoran}%</b>
          <small>${percentageCoran === 0 ? 'Tu as commencé!' : 'complété'}</small>
        </div>
      </div>
      
      <!-- Série et Meilleur Record fusionnés -->
      <div class="section-card" style="text-align:center;margin-bottom:16px">
        <h4 style="color:var(--gold);margin-bottom:12px">🔥 Ta Série</h4>
        <div style="display:flex;justify-content:center;align-items:center;gap:24px">
          <div>
            <div style="font-size:32px;font-weight:bold;color:var(--primary)">${streak}</div>
            <p style="font-size:12px;color:var(--muted)">jours actuels</p>
          </div>
          <div style="font-size:20px;color:var(--muted)">/</div>
          <div>
            <div style="font-size:32px;font-weight:bold;color:var(--gold)">${bestStreak}</div>
            <p style="font-size:12px;color:var(--muted)">meilleur record</p>
          </div>
        </div>
      </div>
      ${streak < bestStreak ? `<div class="section-card" style="background:rgba(255,193,7,.1);border:1px solid rgba(255,193,7,.3);text-align:center;margin-bottom:16px"><p style="color:var(--gold);font-size:13px;font-weight:600">💪 Continue, tu peux battre ton record!</p></div>` : ''}
      
      <!-- Activité de la semaine -->
      <div class="section-card">
        <h4>📅 Activité de cette semaine</h4>
        <div class="week-grid">
          ${weekActivity.map(day => `
          <div class="day-item">
            <div class="day-box ${day.active ? 'done' : ''}">${day.active ? '✅' : '⬜'}</div>
            <span class="day-lbl">${day.label}</span>
          </div>`).join('')}
        </div>
      </div>
      
      <!-- Heatmap 90 jours -->
      <div class="section-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
          <h4 style="margin:0">📊 Assiduité (90 derniers jours)</h4>
          <div style="display:flex;gap:16px;font-size:11px;color:var(--muted)">
            <div style="display:flex;align-items:center;gap:6px"><div style="width:12px;height:12px;background:#ffffff;border:1px solid #e0e0e0;border-radius:2px"></div><b>Pas lu</b></div>
            <div style="display:flex;align-items:center;gap:6px"><div style="width:12px;height:12px;background:#1e88e5;border:1px solid #1e88e5;border-radius:2px"></div><b>Lu</b></div>
          </div>
        </div>
        <p style="color:var(--muted);font-size:12px;margin-bottom:12px">Total: ${readDays.length} jour${readDays.length > 1 ? 's' : ''} lu${readDays.length > 1 ? 's' : ''}</p>
        <div style="display:flex;flex-wrap:wrap;gap:2px;margin-bottom:16px">
          ${heatmapData.map(day => `
            <div style="width:12px;height:12px;border-radius:2px;background:${day.color};border:1px solid ${day.borderColor};cursor:pointer;transition:all .2s;flex-shrink:0" title="${day.date}: ${day.active ? '✓ Lu' : 'Non lu'}"></div>
          `).join('')}
        </div>
      </div>
      
      <!-- Badges obtenus -->
      <div class="section-card">
        <h4>🏆 Badges obtenus</h4>
        <div class="badges">
          ${streak >= 1 ? `<div class="badge badge-unlocked">🔥 ${streak} jour${streak > 1 ? 's' : ''}</div>` : `<div class="badge">🔥 Série</div>`}
          ${streak < 7 && streak >= 1 ? `<div class="badge" style="opacity:0.6"><small>Plus que ${7 - streak} jour${7 - streak > 1 ? 's' : ''} pour le badge 🎖️</small></div>` : ''}
          
          ${versetsAppris >= 1 ? `<div class="badge badge-unlocked">📖 ${versetsAppris} verset${versetsAppris > 1 ? 's' : ''}</div>` : `<div class="badge">📖 Versets</div>`}
          ${versetsAppris < 50 && versetsAppris >= 1 ? `<div class="badge" style="opacity:0.6"><small>Plus que ${50 - versetsAppris} versets pour 🌟</small></div>` : ''}
          
          ${sourateMaitrises >= 1 ? `<div class="badge badge-unlocked">✨ ${sourateMaitrises} sourate${sourateMaitrises > 1 ? 's' : ''}</div>` : `<div class="badge">✨ Sourates</div>`}
          ${sourateMaitrises < 10 && sourateMaitrises >= 1 ? `<div class="badge" style="opacity:0.6"><small>Plus que ${10 - sourateMaitrises} sourates pour 💎</small></div>` : ''}
          
          ${(profile.favoris || []).length >= 1 ? `<div class="badge badge-unlocked">⭐ ${(profile.favoris || []).length} favori${(profile.favoris || []).length > 1 ? 's' : ''}</div>` : `<div class="badge">⭐ Favoris</div>`}
          
          ${streak >= 7 ? `<div class="badge badge-gold">🎖️ 7 jours consécutifs!</div>` : ''}
          ${versetsAppris >= 50 ? `<div class="badge badge-gold">🌟 50 versets!</div>` : ''}
          ${versetsAppris >= 100 ? `<div class="badge badge-gold">👑 100 versets!</div>` : ''}
          ${sourateMaitrises >= 10 ? `<div class="badge badge-gold">💎 10 sourates!</div>` : ''}
        </div>
      </div>
      
      <!-- Résumé -->
      <div class="section-card">
        <h4>📊 Résumé</h4>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,136,229,.05);border-radius:10px">
            <span style="color:var(--text);font-size:13px">Moyenne par jour</span>
            <b style="color:var(--gold)">${Math.round(versetsAppris / Math.max(streak, 1))}</b>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,136,229,.05);border-radius:10px">
            <span style="color:var(--text);font-size:13px">Progression globale</span>
            <b style="color:var(--gold)">${percentageCoran === 0 ? '🌱 Tu as commencé!' : percentageCoran + '% du Coran'}</b>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:rgba(30,136,229,.05);border-radius:10px">
            <span style="color:var(--text);font-size:13px">Objectif du jour</span>
            <b style="color:var(--gold)">${Math.min(versetsAppris, profile.objectif || 5)} / ${profile.objectif || 5}</b>
          </div>
        </div>
      </div>
      
    </div>
  </div>`;
}

function generateHeatmap(readDays) {
  const heatmap = [];
  const today = new Date();
  
  // Générer 90 jours
  for (let i = 89; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toDateString();
    const isRead = readDays.includes(dateStr);
    
    // Couleur simple : blanc si pas lu, bleu foncé si lu
    let color = '#ffffff';
    let borderColor = '#e0e0e0';
    
    if (isRead) {
      color = '#1e88e5'; // Bleu foncé
      borderColor = '#1e88e5';
    }
    
    heatmap.push({
      date: dateStr,
      active: isRead,
      color: color,
      borderColor: borderColor
    });
  }
  
  return heatmap;
}

function detectCategory(arabicText, frenchText) {
  // Dictionnaire de mots-clés avec leurs catégories
  const keywords = {
    'Miséricorde': ['miséricorde', 'miséricordieux', 'compassion', 'pitié', 'clément'],
    'Patience': ['patience', 'patient', 'persévérance', 'endurance', 'épreuve'],
    'Espoir': ['espoir', 'promesse', 'succès', 'victoire', 'réussi'],
    'Protection': ['protection', 'protège', 'garde', 'sauvegarde', 'refuge', 'gardien'],
    'Sagesse': ['sagesse', 'sage', 'science', 'connaissance', 'compréhension', 'discernement'],
    'Gratitude': ['gratitude', 'gratuit', 'grâce', 'reconnaissance', 'remerciment'],
    'Pardon': ['pardon', 'pardonne', 'excused', 'absolution', 'repentance', 'péchés'],
    'Amour': ['amour', 'aimer', 'tendresse', 'affection', 'cœur'],
    'Justice': ['justice', 'juste', 'équité', 'jugement', 'équitable'],
    'Confiance': ['confiance', 'confier', 'croyance', 'foi', 'croit']
  };
  
  const textLower = (arabicText + ' ' + frenchText).toLowerCase();
  
  for (const [category, words] of Object.entries(keywords)) {
    if (words.some(word => textLower.includes(word))) {
      return category;
    }
  }
  
  return null;
}

function renderFavoris() {
  const favs = profiles[currentProfile].favoris || [];
  
  // Grouper par sourate et trier
  const groupedBySourate = {};
  favs.forEach(f => {
    if (!groupedBySourate[f.sourate]) {
      groupedBySourate[f.sourate] = [];
    }
    groupedBySourate[f.sourate].push(f);
  });
  
  const sortedSourates = Object.keys(groupedBySourate).sort((a, b) => parseInt(a) - parseInt(b));
  
  const favList = sortedSourates.map(sourateNum => {
    const sourateFavs = groupedBySourate[sourateNum];
    const sourate = sourates.find(s => s.num === parseInt(sourateNum));
    
    return `
      <div style="margin-bottom:24px">
        <div style="display:flex;align-items:center;gap:12px;padding:16px 0;border-bottom:2px solid var(--border);margin-bottom:16px">
          <h4 style="color:var(--gold);font-size:15px;font-weight:700;margin:0">Sourate ${sourate.num}: ${sourate.name}</h4>
          <span style="background:var(--gold);color:#fff;padding:4px 10px;border-radius:20px;font-size:11px;font-weight:600">${sourateFavs.length}</span>
        </div>
        <div style="display:flex;flex-direction:column;gap:12px">
        ${sourateFavs.map(f => `
          <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:16px">
            <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px">
              <span style="background:var(--gold);color:#fff;padding:6px 12px;border-radius:8px;font-size:12px;font-weight:700">Verset ${f.verset}</span>
              <div style="display:flex;gap:8px">
                <button onclick='go("lecture", ${JSON.stringify(sourate)})' style="background:none;border:none;cursor:pointer;font-size:18px;padding:0;opacity:0.7;transition:all 0.2s" onmouseover="this.style.opacity='1';this.style.transform='scale(1.15)'" onmouseout="this.style.opacity='0.7';this.style.transform='scale(1)'" title="Lire la sourate">📖</button>
                <button onclick="copyFavori(${f.sourate}, ${f.verset})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:0;opacity:0.7;transition:all 0.2s" onmouseover="this.style.opacity='1';this.style.transform='scale(1.15)'" onmouseout="this.style.opacity='0.7';this.style.transform='scale(1)'" title="Copier">📋</button>
                <button onclick="removeFavoris(${f.sourate}, ${f.verset})" style="background:none;border:none;cursor:pointer;font-size:18px;padding:0;opacity:0.7;transition:all 0.2s;color:#d32f2f" onmouseover="this.style.opacity='1';this.style.transform='scale(1.15)'" onmouseout="this.style.opacity='0.7';this.style.transform='scale(1)'" title="Supprimer">🗑️</button>
              </div>
            </div>
            <p style="color:var(--text);font-size:15px;line-height:1.8;text-align:right;direction:rtl;margin:12px 0;padding:12px;background:var(--card-light);border-radius:8px;border-left:3px solid var(--gold)">${f.ar}</p>
            <p style="color:var(--text);font-size:13px;line-height:1.6;margin:0">${f.fr}</p>
          </div>
        `).join('')}
        </div>
      </div>
    `;
  }).filter(s => s).join('');
  
  S.innerHTML = `
  <div class="screen">
    <div class="page-header"><h2>⭐ Mes Favoris</h2><p>${favs.length} verset${favs.length !== 1 ? 's' : ''} marqué${favs.length !== 1 ? 's' : ''}</p></div>
    ${favs.length === 0 ? `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 20px;gap:20px">
        <div style="font-size:64px">☆</div>
        <div style="text-align:center">
          <h3 style="color:var(--text);font-size:18px;margin:0 0 8px">Aucun favori pour le moment</h3>
          <p style="color:var(--muted);font-size:13px;margin:0 0 16px">Ajoute des versets à tes favoris en cliquant sur l'étoile dans la lecture</p>
          <button onclick='go("lecture")' style="background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 24px;cursor:pointer;font-weight:600">Aller à la lecture</button>
        </div>
      </div>
    ` : `<div class="page-scroll" style="padding:20px">${favList}</div>`}
  </div>`;
}

function removeFavoris(sourate, verset) {
  const favoris = profiles[currentProfile].favoris || [];
  const index = favoris.findIndex(f => f.sourate === sourate && f.verset === verset);
  if (index > -1) {
    favoris.splice(index, 1);
    profiles[currentProfile].favoris = favoris;
    saveProfiles();
    renderFavoris();
  }
}

// NEW: 2-SCREEN JOURNAL INTERFACE
// Replaced old multi-tab renderJournalTabs()
// Screen 1: List view with cards
// Screen 2: Unified editor with 8 sections

function renderJournal() {
  console.log('🔍 renderJournal() appelée');
  
  // Recharger les profils depuis localStorage
  const storedProfiles = localStorage.getItem('profiles');
  if (storedProfiles) {
    profiles = JSON.parse(storedProfiles);
  }
  
  const journalScreen = sessionStorage.getItem('journalScreen') || 'list';
  const profile = profiles[currentProfile];
  
  if (!profile) {
    console.warn('⚠️ Aucun profil trouvé:', currentProfile);
    S.innerHTML = `<div style="padding:20px;text-align:center"><p>Aucun profil sélectionné</p></div>`;
    return;
  }
  
  // S'assurer que notes est un objet

  if (!profile.notes || Array.isArray(profile.notes)) {
    profile.notes = {};
    localStorage.setItem('profiles', JSON.stringify(profiles));
  }
  
  const notes = profile.notes || {};
  const noteKeys = Object.keys(notes).sort((a, b) => {
    // Tri intelligent :
    // 1. En priorité: fiches en cours (progression entre 30% et 99%)
    // 2. Puis: fiches terminées (100%)
    // 3. Ensuite: fiches juste commencées (30%)
    const noteA = notes[a];
    const noteB = notes[b];
    
    const progA = noteA?.suivi?.journalBord?.dateMemorisation ? 100 : 
                  (noteA?.suivi?.journalBord?.datePriere ? 60 : 30);
    const progB = noteB?.suivi?.journalBord?.dateMemorisation ? 100 : 
                  (noteB?.suivi?.journalBord?.datePriere ? 60 : 30);
    
    // Si progression différente, classer par progression décroissante
    if (progA !== progB) {
      // En priorité: 60% (en cours actif)
      if (progA === 60 && progB !== 60) return -1;
      if (progB === 60 && progA !== 60) return 1;
      // Puis: 100% (terminé)
      if (progA === 100 && progB !== 100) return -1;
      if (progB === 100 && progA !== 100) return 1;
      return progB - progA;
    }
    
    // Si même progression, trier par timestamp (plus récent en premier)
    const timeA = noteA?.suivi?.timestamp ? new Date(noteA.suivi.timestamp).getTime() : 0;
    const timeB = noteB?.suivi?.timestamp ? new Date(noteB.suivi.timestamp).getTime() : 0;
    return timeB - timeA;
  });
  
  console.log('✅ Journal rendu avec', noteKeys.length, 'fiches');
  
  // NOUVEAU: Rendu simplifié à 2 écrans
  if (journalScreen === 'list') {
    // ÉCRAN 1: Liste des fiches
    S.innerHTML = `
    <div class="screen">
      <div class="page-header"><h2>Mon Journal</h2><p>Fiche d'étude approfondie</p></div>
      <div class="page-scroll">
        ${noteKeys.length === 0 ? `
          <div style="padding:60px 20px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:20px">
            <div style="font-size:64px">📓</div>
            <p style="color:var(--text);font-size:16px;font-weight:600">Mes fiches</p>
            <p style="color:var(--muted);font-size:14px;margin:0">Aucune fiche créée encore</p>
            <button onclick="createNewFiche()" style="background:var(--gold);color:#fff;border:none;border-radius:10px;padding:12px 24px;cursor:pointer;font-weight:600;font-size:14px;margin-top:16px">➕ Créer ma première fiche</button>
          </div>
        ` : `
          <div style="padding:20px;display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:16px">
            ${noteKeys.map(key => {
              const note = notes[key];
              const sourate = sourates.find(s => `${s.num} - ${s.name}` === key);
              return `
                <div style="background:var(--card);border:1px solid var(--border);border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:14px;transition:all 0.3s;box-shadow:0 2px 8px rgba(0,0,0,0.1)">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:2px solid var(--border);padding-bottom:12px">
                    <div style="flex:1">
                      <h3 style="color:var(--gold);margin:0 0 6px;font-size:16px;font-weight:700">${key}</h3>
                      <p style="color:var(--muted);margin:0;font-size:12px;font-weight:500">${sourate?.name || ''}</p>
                    </div>
                    <div style="display:flex;gap:8px;flex-shrink:0">
                      <button onclick="editFiche('${key}')" style="background:none;border:none;cursor:pointer;font-size:18px;padding:0;opacity:0.7;transition:all 0.2s" onmouseover="this.style.opacity='1';this.style.transform='scale(1.15)'" onmouseout="this.style.opacity='0.7';this.style.transform='scale(1)'" title="Modifier">📝</button>
                      <button onclick="downloadFichePDF('${key}')" style="background:none;border:none;cursor:pointer;font-size:18px;padding:0;opacity:0.7;transition:all 0.2s" onmouseover="this.style.opacity='1';this.style.transform='scale(1.15)'" onmouseout="this.style.opacity='0.7';this.style.transform='scale(1)'" title="Télécharger PDF">📥</button>
                      <button onclick="deleteFiche('${key}')" style="background:none;border:none;cursor:pointer;font-size:18px;padding:0;opacity:0.7;transition:all 0.2s" onmouseover="this.style.opacity='1';this.style.transform='scale(1.15)'" onmouseout="this.style.opacity='0.7';this.style.transform='scale(1)'" title="Supprimer">🗑️</button>
                    </div>
                  </div>
                  
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px;background:var(--card-light);border-radius:10px;font-size:12px">
                    <div>
                      <p style="color:var(--muted);margin:0 0 4px;font-size:11px;font-weight:600">Lieu</p>
                      <p style="color:var(--text);margin:0;font-weight:600">${note?.infos?.lieu || '-'}</p>
                    </div>
                    <div>
                      <p style="color:var(--muted);margin:0 0 4px;font-size:11px;font-weight:600">Versets</p>
                      <p style="color:var(--text);margin:0;font-weight:600">${note?.infos?.versets || '-'}</p>
                    </div>
                  </div>
                  
                  <div style="flex:1">
                    <p style="color:var(--muted);margin:0 0 6px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.5px">Thème</p>
                    <p style="color:var(--gold);margin:0;font-size:14px;font-weight:600">${note?.comprehension?.theme || '—'}</p>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <div style="padding:20px 0;text-align:center">
            <button onclick="createNewFiche()" style="background:var(--gold);color:#fff;border:none;border-radius:10px;padding:14px 28px;cursor:pointer;font-weight:600;font-size:14px">➕ Ajouter une fiche</button>
          </div>
        `}
      </div>
    </div>`;
  } else {
    // ÉCRAN 2: Éditeur unifié
    const isEditing = sessionStorage.getItem('editingFicheKey') !== null;
    S.innerHTML = `
    <div class="screen">
      <div class="page-header"><h2>${isEditing ? '✏️ Modifier' : '✍️ Créer'}</h2><p>Fiche d'étude approfondie</p></div>
      <div class="page-scroll" style="padding:20px">
        <form id="journal-form" style="display:flex;flex-direction:column;gap:24px">
          
          <!-- 📌 INFOS -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">📌 Infos</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Sourate *</label>
                <select id="journal-sourate" onchange="updateSourateInfo()" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none;cursor:pointer">
                  <option value="">-- Sélectionner une sourate --</option>
                  ${sourates.map(s => `<option value="${s.num}|${s.name}">${s.num} - ${s.name} (${s.v} v.)</option>`).join('')}
                </select>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <div>
                  <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Nom (FR)</label>
                  <input type="text" id="journal-nom" placeholder="Nom français" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none" />
                </div>
                <div>
                  <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Lieu de révélation</label>
                  <select id="journal-lieu" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none;cursor:pointer">
                    <option value="">-- Sélectionner --</option>
                    <option value="Mecquoise">Mecquoise</option>
                    <option value="Médinoise">Médinoise</option>
                  </select>
                </div>
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Nombre de versets</label>
                <input type="text" id="journal-versets" readonly placeholder="Versets" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none;opacity:0.7;cursor:not-allowed" />
              </div>
            </div>
          </section>
          
          <!-- 📖 CONTEXTE -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">📖 Contexte</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Pourquoi ?</label>
                <textarea id="journal-contexte-pourquoi" placeholder="Circonstances, événement déclencheur..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">À qui s'adresse-t-elle ?</label>
                <textarea id="journal-contexte-adresse" placeholder="Public visé..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
            </div>
          </section>
          
          <!-- 📚 TEXTE -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">📚 Texte</h4>
            <div style="display:flex;flex-direction:column;gap:12px" id="texte-container">
              <button type="button" onclick="addTextePart()" style="background:var(--card);border:1px dashed var(--border);border-radius:8px;padding:12px;color:var(--muted);cursor:pointer;font-weight:600;font-size:13px">+ Ajouter une partie</button>
            </div>
          </section>
          
          <!-- 💡 COMPRÉHENSION -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">💡 Compréhension</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Résumé</label>
                <textarea id="journal-resume" placeholder="Cette sourate parle de..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Thème principal</label>
                <input type="text" id="journal-theme" placeholder="ex : Tawhid, patience..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Objectif de la sourate</label>
                <textarea id="journal-objectif" placeholder="Qu'est-ce qu'elle veut changer ?" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
            </div>
          </section>
          
          <!-- 📝 MOTS-CLÉS -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">📝 Mots-clés</h4>
            <div style="display:flex;flex-direction:column;gap:12px" id="mots-container">
              <button type="button" onclick="addMotCle()" style="background:var(--card);border:1px dashed var(--border);border-radius:8px;padding:12px;color:var(--muted);cursor:pointer;font-weight:600;font-size:13px">+ Ajouter un mot-clé</button>
            </div>
          </section>
          
          <!-- ❤️ IMPACT -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">❤️ Impact</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Verset qui t'a touché</label>
                <input type="text" id="journal-verset-touche" placeholder="ex : verset 5..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Question que ça te pose</label>
                <textarea id="journal-question" placeholder="Qu'est-ce que cette sourate te demande..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Ce que tu dois changer</label>
                <textarea id="journal-changer" placeholder="Comportement, habitude..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
            </div>
          </section>
          
          <!-- 🕌 PRIÈRE -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">🕌 Prière</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">À quoi penser en priant ?</label>
                <textarea id="journal-priere-penser" placeholder="Points de réflexion..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Versets à réciter</label>
                <input type="text" id="journal-priere-versets" placeholder="ex : versets 1-5..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none" />
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Mon intention</label>
                <textarea id="journal-priere-intention" placeholder="Pourquoi je récite cette sourate ?" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
            </div>
          </section>
          
          <!-- 📊 SUIVI -->
          <section style="background:var(--card);border-radius:12px;padding:16px;border:1px solid var(--border)">
            <h4 style="color:var(--gold);margin:0 0 16px;display:flex;gap:8px;align-items:center;font-size:14px">📊 Suivi</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
                <div>
                  <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Date d'étude</label>
                  <input type="date" id="journal-suivi-etude" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none;cursor:pointer" />
                </div>
                <div>
                  <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Date de prière</label>
                  <input type="date" id="journal-suivi-priere" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none;cursor:pointer" />
                </div>
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Date de mémorisation</label>
                <input type="date" id="journal-suivi-memorisation" style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:10px;color:var(--text);font-size:13px;outline:none;cursor:pointer" />
              </div>
              <div>
                <label style="color:var(--text);font-size:12px;font-weight:600;display:block;margin-bottom:6px">Notes additionnelles</label>
                <textarea id="journal-suivi-notes" placeholder="Observations, difficultés..." style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:8px;padding:12px;color:var(--text);font-size:13px;outline:none;resize:none;height:70px;font-family:'Inter',sans-serif"></textarea>
              </div>
            </div>
          </section>
          
        </form>
        
        <div style="display:flex;gap:12px;margin-top:24px;margin-bottom:20px">
          <button type="button" onclick="backToJournalList()" style="flex:1;background:var(--card-light);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:14px;cursor:pointer;font-weight:600;font-size:14px">✕ Annuler</button>
          <button type="button" onclick="saveJournalForm()" style="flex:1;background:var(--gold);color:#fff;border:none;border-radius:10px;padding:14px;cursor:pointer;font-weight:600;font-size:14px">💾 Enregistrer</button>
        </div>
      </div>
    </form>
    </div>`;
    
    // Charger les données après rendu
    setTimeout(() => loadJournalForm(), 100);
  }
}

// Données pour les 99 Noms d'Allah - Enrichies avec occurrences et applications pratiques
const names99Data = [
  { ar: "الله", fr: "Allah", en: "Allah", meaning: "Le Dieu unique, le Maître absolu de toute chose", benefit: "Réciter ce nom aide à renforcer la connexion avec Allah et à trouver la paix intérieure.", occurrences: 2697, verse: "1:1 - Au nom d'Allah", practice: "Invoquez sincèrement Allah dans vos prières quotidiennes et vos difficultés." },
  { ar: "الرَّحْمٰن", fr: "Ar-Rahman", en: "The Most Merciful", meaning: "Le Tout Miséricordieux par Sa nature", benefit: "Ce nom rappelle la miséricorde infinie d'Allah. Récitez-le quand vous avez besoin de compassion.", occurrences: 57, verse: "1:3 - Le Très Miséricordieux", practice: "Montrez de la miséricorde à tous les êtres et demandez pardon sincèrement." },
  { ar: "الرَّحِيم", fr: "Ar-Rahim", en: "The Most Compassionate", meaning: "Le Très Miséricordieux dans Ses actes", benefit: "Invoquez ce nom pour la guérison, la compassion et le réconfort dans les moments difficiles.", occurrences: 114, verse: "2:163 - Allah le Très Miséricordieux", practice: "Soyez compatissant envers ceux qui souffrent et offrez du soutien." },
  { ar: "الملِك", fr: "Al-Malik", en: "The King", meaning: "Le Roi, le Souverain absolu", benefit: "Récitez ce nom pour reconnaître la souveraineté d'Allah et pour demander Sa protection royale.", occurrences: 5, verse: "23:116 - Qu'est-ce que vous avez à cacher devant Allah?", practice: "Acceptez l'autorité d'Allah sur toutes choses et soumettez-vous à Sa volonté." },
  { ar: "الْقُدُّوس", fr: "Al-Qudus", en: "The Most Holy", meaning: "Le Pur, le Sacré", benefit: "Ce nom purifie le cœur et l'esprit de toute impureté spirituelle.", occurrences: 3, verse: "62:1 - Le Très Pur, Le Sage", practice: "Purifiez-vous physiquement et spirituellement régulièrement par le wudu et la sincérité." },
  { ar: "السَّلَام", fr: "As-Salam", en: "The Peace", meaning: "La Paix, celui qui est sain et sauf", benefit: "Cherchez la paix intérieure et extérieure en récitant ce nom.", occurrences: 5, verse: "64:1 - C'est Lui qui glorifie Allah", practice: "Recherchez la paix dans votre cœur et diffusez-la autour de vous." },
  { ar: "الْمُؤْمِن", fr: "Al-Mu'min", en: "The Guardian of Faith", meaning: "Celui qui inspire la sécurité", benefit: "Récitez ce nom pour augmenter votre foi et obtenir la sécurité spirituelle.", occurrences: 2, verse: "59:23 - C'est Lui qui est l'Inspecteur", practice: "Renforcez votre foi par la prière et l'apprentissage religieux quotidien." },
  { ar: "الْمُهَيْمِن", fr: "Al-Muhaymin", en: "The Overseer", meaning: "Le Gardien, le Surveillant", benefit: "Ce nom rappelle qu'Allah surveille et protège tous nos actes.", occurrences: 4, verse: "5:48 - Gardien", practice: "Agissez consciemment sachant qu'Allah vous observe en permanence." },
  { ar: "الْعَزِيز", fr: "Al-Aziz", en: "The Mighty", meaning: "Le Tout-Puissant, l'Invincible", benefit: "Appelez ce nom quand vous avez besoin de force et de détermination.", occurrences: 92, verse: "2:126 - Le Tout Puissant", practice: "Tirez votre force de la puissance d'Allah et défendez la justice." },
  { ar: "الْجَبَّار", fr: "Al-Jabbar", en: "The Compeller", meaning: "Le Tout-Puissant qui domine tout", benefit: "Reconnaître la puissance absolue d'Allah aide à surmonter l'orgueil et l'arrogance.", occurrences: 1, verse: "59:23 - Le Souverain", practice: "Acceptez la destinée avec humilité et confiance en Allah." },
  { ar: "الْمُتَكَبِّر", fr: "Al-Mutakabbir", en: "The Greatest", meaning: "Le Majestueux possédant la grandeur", benefit: "Ce nom sublime l'âme et la rapproche de la magnificence divine.", occurrences: 1, verse: "59:23 - L'Orgueilleux", practice: "Évitez l'orgueil et reconnaissez la grandeur supérieure d'Allah." },
  { ar: "الْخَالِق", fr: "Al-Khaliq", en: "The Creator", meaning: "Le Créateur de toutes choses", benefit: "Récitez ce nom pour apprécier la création et votre place dans l'univers.", occurrences: 10, verse: "6:102 - Le Créateur", practice: "Admirez la création et remerciez Allah pour toutes Ses créations." },
  { ar: "الْبَارِئ", fr: "Al-Bari", en: "The Maker", meaning: "Le Créateur qui donne forme", benefit: "Ce nom aide à accepter les changements et les nouvelles créations dans la vie.", occurrences: 3, verse: "59:24 - L'Inventeur", practice: "Acceptez les transformations positives et les nouveaux commencements." },
  { ar: "الْمُصَوِّر", fr: "Al-Musawwir", en: "The Shaper", meaning: "Le Donneur de formes et de beauté", benefit: "Récitez ce nom pour trouver la beauté dans la création et dans votre propre existence.", occurrences: 3, verse: "59:24 - Le Façonneur", practice: "Appréciez la beauté dans la diversité de la création d'Allah." },
  { ar: "الْغَفَّار", fr: "Al-Ghaffar", en: "The Ever-Forgiving", meaning: "Le Pardonneur de tous les péchés", benefit: "Appelez ce nom avec sincérité pour obtenir le pardon d'Allah pour tous vos péchés.", occurrences: 5, verse: "20:82 - Le Très Indulgent", practice: "Demandez pardon sincèrement et pardonnez aux autres généreusement." },
  { ar: "الْقَهَّار", fr: "Al-Qahhar", en: "The Irresistible Force", meaning: "Le Dominateur irrésistible", benefit: "Ce nom enseigne l'humilité face à la puissance irrésistible d'Allah.", occurrences: 6, verse: "12:39 - Le Tout Puissant", practice: "Reconnaissez votre faiblesse relative et cherchez la force en Allah." },
  { ar: "الْوَهَّاب", fr: "Al-Wahab", en: "The Bestower", meaning: "Le Donneur généreux de dons", benefit: "Récitez ce nom pour recevoir les bénédictions et les dons d'Allah.", occurrences: 5, verse: "3:8 - Le Donateur", practice: "Recevez avec gratitude et partagez généreusement avec les autres." },
  { ar: "الرَّزَّاق", fr: "Ar-Razzaq", en: "The Provider", meaning: "Le Pourvoyeur de subsistance", benefit: "Appelez ce nom pour obtenir la provision et le bien-être matériel.", occurrences: 4, verse: "51:58 - Le Pourvoyeur", practice: "Confiez-vous à Allah pour votre subsistance et cherchez légalement." },
  { ar: "الْفَتَّاح", fr: "Al-Fattah", en: "The Opener", meaning: "Celui qui ouvre les portes", benefit: "Récitez ce nom pour ouvrir les portes des opportunités et des solutions.", occurrences: 1, verse: "34:26 - Le Juste Arbitre", practice: "Saisissez les opportunités que Allah ouvre et passez à l'action." },
  { ar: "الْعَلِيم", fr: "Al-Alim", en: "The All-Knowing", meaning: "L'Omniscient qui sait tout", benefit: "Ce nom apaise l'esprit en se confiant à la connaissance infinie d'Allah.", occurrences: 125, verse: "2:29 - Qui est Omniscient", practice: "Cherchez le savoir et confiez-vous à la connaissance infinie d'Allah." },
  { ar: "الْقَابِض", fr: "Al-Qabid", en: "The Contractor", meaning: "Celui qui retient la subsistance", benefit: "Comprenez que c'est Allah qui contrôle tout dans l'univers.", occurrences: 2, verse: "2:245 - Celui qui donne peu", practice: "Acceptez les périodes de privation avec patience et confiance." },
  { ar: "الْبَاسِط", fr: "Al-Basit", en: "The Expander", meaning: "Celui qui étend la subsistance", benefit: "Récitez ce nom pour l'expansion et l'abondance dans votre vie.", occurrences: 2, verse: "2:245 - Celui qui donne beaucoup", practice: "Réjouissez-vous de l'abondance et partagez-la avec générosité." },
  { ar: "الْخَافِض", fr: "Al-Khafid", en: "The Reducer", meaning: "Celui qui abaisse et rabaisse", benefit: "Ce nom enseigne que les états changent selon la volonté d'Allah.", occurrences: 1, verse: "95:5 - Nous avons le fait descendre", practice: "Acceptez les baisses et les humiliations comme des épreuves d'Allah." },
  { ar: "الرَّافِع", fr: "Ar-Rafi", en: "The Exalter", meaning: "Celui qui élève et exalte", benefit: "Appelez ce nom pour être élevé en dignité et en éminence.", occurrences: 2, verse: "6:165 - Celui qui élève", practice: "Travaillez dur et confiez-vous à Allah pour votre élévation." },
  { ar: "الْمُعِزّ", fr: "Al-Mu'izz", en: "The Bestower of Honor", meaning: "Celui qui donne l'honneur et la gloire", benefit: "Récitez ce nom pour obtenir honneur et respect.", occurrences: 3, verse: "3:26 - Humiliant", practice: "Soyez honorable dans vos actions pour mériter l'honneur d'Allah." },
  { ar: "الْمُذِلّ", fr: "Al-Mudhil", en: "The Humiliator", meaning: "Celui qui humilie et rabaisse", benefit: "Ce nom rappelle que l'humilité est une vertu devant Allah.", occurrences: 3, verse: "3:26 - Honorant", practice: "Soyez humble et reconnaissez votre dépendance envers Allah." },
  { ar: "السَّمِيع", fr: "As-Sami", en: "The All-Hearing", meaning: "Celui qui entend tout", benefit: "Sachant qu'Allah vous écoute, exprimez vos prières sincèrement.", occurrences: 46, verse: "2:127 - L'Audient", practice: "Priez sincèrement sachant qu'Allah écoute chaque parole." },
  { ar: "الْبَصِير", fr: "Al-Basir", en: "The All-Seeing", meaning: "Celui qui voit tout", benefit: "Vivez sachant qu'Allah voit vos actions et vos intentions.", occurrences: 40, verse: "2:96 - Le Clairvoyant", practice: "Agissez avec intégrité sachant qu'Allah voit tous vos actes." },
  { ar: "الْحَكَم", fr: "Al-Hakam", en: "The Judge", meaning: "Le Juge suprême entre les créatures", benefit: "Acceptez la sagesse du jugement d'Allah dans tous les cas.", occurrences: 4, verse: "22:69 - C'est à Allah de juger", practice: "Respectez les jugements d'Allah et enseignez la justice." },
  { ar: "الْعَدْل", fr: "Al-Adl", en: "The Just", meaning: "Le Juste qui juge avec équité", benefit: "Confiez-vous à la justice parfaite d'Allah.", occurrences: 1, verse: "4:135 - Avec équité", practice: "Pratiquez la justice en toutes circonstances." },
  { ar: "اللَّطِيف", fr: "Al-Latif", en: "The Subtle One", meaning: "Le Subtil et le Délicat", benefit: "Récitez ce nom pour les résolutions subtiles aux problèmes.", occurrences: 5, verse: "22:63 - C'est Lui le Subtil", practice: "Observez les subtilités dans les solutions d'Allah." },
  { ar: "الْخَبِير", fr: "Al-Khabir", en: "The All-Aware", meaning: "L'Omniscient des secrets", benefit: "Allah connaît ce qui se cache dans les cœurs.", occurrences: 17, verse: "6:18 - L'Informé", practice: "Soyez conscient qu'Allah connaît vos secrets et intentions." },
  { ar: "الْحَلِيم", fr: "Al-Halim", en: "The Clement", meaning: "Le Clément avec patience", benefit: "Apprenez la patience et la clémence en invoquant ce nom.", occurrences: 5, verse: "2:225 - Le Clément", practice: "Soyez patient et clément envers ceux qui vous offensent." },
  { ar: "الْعَظِيم", fr: "Al-Azim", en: "The Magnificent", meaning: "Le Magnifique et le Grandiose", benefit: "Méditez sur la grandeur sans limite d'Allah.", occurrences: 8, verse: "2:255 - Le Très Grand", practice: "Contemplez la grandeur d'Allah dans le Coran et la création." },
  { ar: "الْغَفُور", fr: "Al-Ghafur", en: "The Pardoner", meaning: "Le Pardonneur qui pardonne continuellement", benefit: "Demandez pardon à Allah à chaque moment.", occurrences: 91, verse: "2:173 - L'Indulgent", practice: "Repentez-vous sincèrement et ne désespérez jamais de la miséricorde d'Allah." },
  { ar: "الشَّكُور", fr: "As-Shakur", en: "The Grateful", meaning: "Celui qui apprécie et récompense", benefit: "Soyez reconnaissant et Allah multipliera Ses bénédictions.", occurrences: 5, verse: "35:30 - C'est lui qui reconnaît", practice: "Soyez toujours reconnaissant pour chaque bénédiction reçue." },
  { ar: "الْعَلِيّ", fr: "Al-Aliy", en: "The Most High", meaning: "Le Très-Haut au-dessus de tout", benefit: "Élevez votre cœur vers les réalités spirituelles.", occurrences: 10, verse: "42:4 - Rien n'est semblable", practice: "Élevez vos pensées et aspirations vers Allah." },
  { ar: "الْكَبِير", fr: "Al-Kabir", en: "The Great", meaning: "Le Grand et le Majestueux", benefit: "Reconnaître la grandeur d'Allah apaise les soucis.", occurrences: 18, verse: "22:74 - Le Grand", practice: "Gardez à l'esprit la grandeur infinie d'Allah." },
  { ar: "الْحَفِيظ", fr: "Al-Hafiz", en: "The Preserver", meaning: "Le Protecteur et le Conservateur", benefit: "Confiez vos affaires à Allah pour protection.", occurrences: 5, verse: "11:57 - Le Gardien", practice: "Confiez-vous à Allah pour votre protection et conservation." },
  { ar: "الْمُقِيت", fr: "Al-Muqit", en: "The Sustainer", meaning: "Celui qui pourvoit aux besoins", benefit: "Allah suffit à tous vos besoins.", occurrences: 1, verse: "4:85 - C'est Lui le Soutien", practice: "Dépendez d'Allah pour la nourriture et le soutien spirituel." },
  { ar: "الْحَسِيب", fr: "Al-Hasib", en: "The Reckoner", meaning: "Le Suffisant et le Comptable", benefit: "Allah est Suffisant pour tous vos comptes.", occurrences: 2, verse: "4:6 - Allah suffit", practice: "Confiez votre comptabilité spirituelle à Allah." },
  { ar: "الْجَلِيل", fr: "Al-Jalil", en: "The Majestic", meaning: "Le Majestueux possédant la dignité", benefit: "Honorez la majesté d'Allah en tous vos actes.", occurrences: 2, verse: "55:27 - Glorieux", practice: "Traitez les symboles d'Allah avec dignité et respect." },
  { ar: "الْكَرِيم", fr: "Al-Karim", en: "The Generous", meaning: "Le Généreux et le Noble", benefit: "La générosité d'Allah n'a pas de limites.", occurrences: 4, verse: "96:3 - Le Généreux", practice: "Soyez généreux envers les autres comme Allah l'est envers vous." },
  { ar: "الرَّقِيب", fr: "Ar-Raqib", en: "The Watchful", meaning: "Le Vigilant qui surveille tout", benefit: "Vivez consciemment sous le regard d'Allah.", occurrences: 6, verse: "5:117 - J'étais témoin", practice: "Soyez vigilant dans votre comportement et vos pensées." },
  { ar: "الْمُجِيب", fr: "Al-Mujib", en: "The Responder", meaning: "Celui qui répond aux invocations", benefit: "Vos prières sincères seront exaucées.", occurrences: 4, verse: "11:61 - Répondeur", practice: "Invoquez Allah avec sincérité et certitude dans Ses réponses." },
  { ar: "الْوَاسِع", fr: "Al-Wasi", en: "The Vast", meaning: "L'Immense et l'Infini", benefit: "L'amplitude d'Allah dépasse toute mesure.", occurrences: 7, verse: "2:261 - Vaste", practice: "Reconnaissez l'immensité de la connaissance et la miséricorde d'Allah." },
  { ar: "الْحَكِيم", fr: "Al-Hakim", en: "The Wise", meaning: "Le Sage avec sagesse infinie", benefit: "Confiez-vous à la sagesse parfaite d'Allah.", occurrences: 97, verse: "2:129 - Le Sage", practice: "Cherchez la sagesse dans le Coran et la Sunna." },
  { ar: "الْوَدُود", fr: "Al-Wadud", en: "The Loving", meaning: "Le Aimant de Ses créatures", benefit: "Allah vous aime plus que vous ne vous aimez.", occurrences: 3, verse: "85:14 - Aimant", practice: "Répondez à l'amour d'Allah en L'aimant et en servant Ses créatures." },
  { ar: "الْمَجِيد", fr: "Al-Majid", en: "The Glorious", meaning: "Le Glorieux et l'Illustre", benefit: "Entrez dans la gloire divine.", occurrences: 2, verse: "11:73 - Le Glorieux", practice: "Célébrez la gloire d'Allah dans vos actes quotidiens." },
  { ar: "الْبَاعِث", fr: "Al-Baith", en: "The Resurrector", meaning: "Celui qui ressuscite les morts", benefit: "Croyez en la résurrection et en la vie éternelle.", occurrences: 6, verse: "22:5 - Celui qui suscite", practice: "Vivez avec la conscience de la résurrection prochaine." },
  { ar: "الشَّهِيد", fr: "As-Shahid", en: "The Witness", meaning: "Le Témoin de toutes choses", benefit: "Allah est témoin de tous vos actes.", occurrences: 41, verse: "22:17 - Témoin", practice: "Agissez toujours comme si Allah vous observe directement." },
  { ar: "الْحَقّ", fr: "Al-Haqq", en: "The Truth", meaning: "La Vérité absolue", benefit: "Cherchez la vérité à travers Allah.", occurrences: 6, verse: "20:114 - La Vérité", practice: "Recherchez et défendez la vérité en toutes circonstances." },
  { ar: "الْوَكِيل", fr: "Al-Wakil", en: "The Trustee", meaning: "Celui sur qui on peut se confier", benefit: "Confiez tous vos soucis à Allah.", occurrences: 15, verse: "3:173 - Le Suffisant", practice: "Confiez-vous complètement à Allah dans tous vos affaires." },
  { ar: "الْقَوِيّ", fr: "Al-Qawiy", en: "The Strong", meaning: "Le Fort et le Puissant", benefit: "Puisez votre force dans la force d'Allah.", occurrences: 8, verse: "22:40 - Le Fort", practice: "Cherchez votre force spirituelle auprès d'Allah." },
  { ar: "مَتِين", fr: "Al-Matin", en: "The Firm", meaning: "Le Ferme et l'Inébranlable", benefit: "Restez ferme dans votre foi.", occurrences: 1, verse: "51:58 - Le Ferme", practice: "Soyez inébranlable dans votre adhésion à la foi." },
  { ar: "الْوَلِيّ", fr: "Al-Waliy", en: "The Ally", meaning: "Le Maître et le Protecteur", benefit: "Allah est votre meilleur allié.", occurrences: 13, verse: "4:45 - L'Allié", practice: "Cherchez l'amitié d'Allah avant celle des autres." },
  { ar: "الْحَمِيد", fr: "Al-Hamid", en: "The Praiseworthy", meaning: "Le Digne de louange et de gloire", benefit: "Louez Allah en toutes circonstances.", occurrences: 17, verse: "4:2 - Loué", practice: "Louez Allah dans la prospérité et l'adversité." },
  { ar: "الْمُحْصِي", fr: "Al-Muhsi", en: "The Reckoner", meaning: "Celui qui dénombre toutes choses", benefit: "Allah connaît le nombre exact de tout.", occurrences: 3, verse: "19:94 - En a compté", practice: "Sachant qu'Allah compte tout, soyez précis et juste." },
  { ar: "الْمُبْدِئ", fr: "Al-Mubdi", en: "The Originator", meaning: "L'Initiateur de la création", benefit: "Appréciez l'origine de toute chose.", occurrences: 3, verse: "85:13 - L'Originateur", practice: "Respectez le cycle de création et de vie." },
  { ar: "الْمُعِيد", fr: "Al-Mu'id", en: "The Restorer", meaning: "Celui qui remet en état", benefit: "Allah restaure tout pour de nouveaux cycles.", occurrences: 3, verse: "85:13 - Le Réitérateur", practice: "Accueillez les nouveaux débuts avec espoir et dévotion." },
  { ar: "الْمُحْيِي", fr: "Al-Muhyi", en: "The Giver of Life", meaning: "Celui qui donne la vie", benefit: "Chérissez la vie comme un don d'Allah.", occurrences: 3, verse: "30:50 - Celui qui vivifie", practice: "Respectez la vie sous toutes ses formes." },
  { ar: "الْمُمِيت", fr: "Al-Mumit", en: "The Bringer of Death", meaning: "Celui qui ôte la vie", benefit: "Acceptez la mort comme une partie de la vie.", occurrences: 3, verse: "30:50 - Celui qui fait mourir", practice: "Acceptez l'inévitabilité de la mort et préparez-vous." },
  { ar: "الْحَيّ", fr: "Al-Hayy", en: "The Ever-Living", meaning: "Le Vivant pour l'éternité", benefit: "Allah vit éternellement sans nécessité.", occurrences: 3, verse: "2:255 - Le Vivant", practice: "Cherchez la vie éternelle à travers Allah." },
  { ar: "الْقَيُّوم", fr: "Al-Qayyum", en: "The Self-Subsisting", meaning: "L'Autosuffisant qui subsiste par Lui-même", benefit: "Tout dépend d'Allah, rien ne dépend de nous.", occurrences: 4, verse: "2:255 - Le Subsistant", practice: "Reconnaissez votre dépendance totale envers Allah." },
  { ar: "الْوَاجِد", fr: "Al-Wajid", en: "The Finder", meaning: "Celui qui trouve, le Riche", benefit: "Allah possède tout et ne manque de rien.", occurrences: 1, verse: "89:28 - Celui qui trouve", practice: "Cherchez Allah et trouvez la richesse véritable." },
  { ar: "الْمَاجِد", fr: "Al-Majid", en: "The Noble", meaning: "Le Glorieux et le Noble", benefit: "La noblesse d'Allah est suprême.", occurrences: 1, verse: "11:73 - Le Glorieux", practice: "Soyez noble dans vos actes et paroles." },
  { ar: "الْوَاحِد", fr: "Al-Wahid", en: "The One", meaning: "L'Un, l'Unique sans égal", benefit: "Il n'existe rien de comparable à Allah.", occurrences: 1, verse: "13:16 - L'Unique", practice: "Unifiez votre adoration et concentration sur Allah seul." },
  { ar: "الصَّمَد", fr: "As-Samad", en: "The Eternal", meaning: "Le Maître absolu, celui vers qui on se tourne", benefit: "Tournez-vous toujours vers Allah.", occurrences: 1, verse: "112:2 - Le Maître absolu", practice: "Tournez-vous toujours vers Allah pour vos besoins." },
  { ar: "الْقَادِر", fr: "Al-Qadir", en: "The Able", meaning: "Le Puissant capable de tout", benefit: "Rien n'est impossible pour Allah.", occurrences: 9, verse: "36:81 - Le Capable", practice: "Croyez qu'Allah peut faire n'importe quoi." },
  { ar: "الْمُقْتَدِر", fr: "Al-Muqtadir", en: "The Powerful", meaning: "Le Tout-Puissant maître du pouvoir", benefit: "Toute puissance appartient à Allah.", occurrences: 1, verse: "54:42 - Le Puissant", practice: "Cherchez le pouvoir véritable auprès d'Allah." },
  { ar: "الْمُقَدِّم", fr: "Al-Muqaddim", en: "The Expediter", meaning: "Celui qui place en avant", benefit: "Allah avance ce qui est bon pour vous.", occurrences: 1, verse: "Implicite dans plusieurs versets", practice: "Acceptez ce qu'Allah place devant vous avec gratitude." },
  { ar: "الْمُؤَخِّر", fr: "Al-Mu'akhir", en: "The Delayer", meaning: "Celui qui retarde et place en arrière", benefit: "Allah recule ce qui ne vous convient pas.", occurrences: 1, verse: "Implicite dans plusieurs versets", practice: "Acceptez ce qu'Allah retarde avec patience." },
  { ar: "الْأَوَّل", fr: "Al-Awwal", en: "The First", meaning: "Le Premier, il n'y a rien avant Lui", benefit: "Allah est avant tout.", occurrences: 1, verse: "57:3 - Le Premier", practice: "Placez Allah en premier dans tous vos priorités." },
  { ar: "الْآخِر", fr: "Al-Akhir", en: "The Last", meaning: "Le Dernier, il n'y a rien après Lui", benefit: "Tout revient finalement à Allah.", occurrences: 1, verse: "57:3 - Le Dernier", practice: "Vivez avec la conscience que tout se termine auprès d'Allah." },
  { ar: "الظَّاهِر", fr: "Az-Zahir", en: "The Manifest", meaning: "L'Apparent et le Manifeste", benefit: "Les preuves d'Allah sont partout visibles.", occurrences: 1, verse: "57:3 - L'Apparent", practice: "Voyez les signes manifestes d'Allah autour de vous." },
  { ar: "الْبَاطِن", fr: "Al-Batin", en: "The Hidden", meaning: "L'Intérieur et le Caché", benefit: "Allah connaît les secrets du cœur.", occurrences: 1, verse: "57:3 - L'Occulte", practice: "Gardez vos intentions pures car Allah connaît vos secrets." },
  { ar: "الْوَالِي", fr: "Al-Waliy", en: "The Governor", meaning: "Le Maître, le Protecteur", benefit: "Allah gouverne l'univers avec justice.", occurrences: 1, verse: "Implicite dans plusieurs versets", practice: "Acceptez la gouvernance d'Allah avec confiance." },
  { ar: "الْمُتَعَالِي", fr: "Al-Muta'ali", en: "The Most Exalted", meaning: "Le Très-Haut au-dessus de toute atteinte", benefit: "Allah est au-delà de tout ce que nous pouvons concevoir.", occurrences: 1, verse: "13:9 - L'Elevé", practice: "Reconnaissez le statut suprême d'Allah." },
  { ar: "الْبِرّ", fr: "Al-Birr", en: "The Good", meaning: "Le Bienveillant et le Bon", benefit: "La bonté d'Allah embrasse tout.", occurrences: 1, verse: "52:28 - Le Bienveillant", practice: "Soyez bon et bienveillant envers tous." },
  { ar: "التَّوَّاب", fr: "At-Tawwab", en: "The Ever-Returning", meaning: "Celui qui ramène à Lui, qui accepte le repentir", benefit: "Allah accepte toujours le repentir sincère.", occurrences: 9, verse: "2:128 - Le Repentant", practice: "Revenez constamment à Allah par la repentance." },
  { ar: "الْمُنْتَقِم", fr: "Al-Muntaqim", en: "The Avenger", meaning: "Le Vengeur de l'injustice", benefit: "Allah vengera l'injustice au Jour du Jugement.", occurrences: 5, verse: "32:22 - Le Vengeur", practice: "Confiez la vengeance à Allah et cherchez la justice." },
  { ar: "الْعَفُو", fr: "Al-Afu", en: "The Pardoner", meaning: "Le Pardonnant qui pardonne les offenses", benefit: "Pardonnez comme Allah pardonne.", occurrences: 5, verse: "22:60 - Le Pardon", practice: "Pardonnez généreusement et oubliez les offenses." },
  { ar: "الرَّؤُوف", fr: "Ar-Rauf", en: "The Compassionate", meaning: "Le Compatissant plein de tendresse", benefit: "La compassion d'Allah enveloppe tout.", occurrences: 9, verse: "3:30 - Le Compatissant", practice: "Soyez compatissant et tendre envers les faibles." },
  { ar: "مَالِك الْمُلْك", fr: "Malik-ul-Mulk", en: "Master of the Kingdom", meaning: "Le Maître de la souveraineté absolue", benefit: "Toute royauté appartient à Allah.", occurrences: 3, verse: "3:26 - Qui a la royauté", practice: "Reconnaissez que tout règne vient d'Allah." },
  { ar: "ذُو الْجَلَالِ وَالْإِكْرَام", fr: "Dhu-l-Jalal", en: "Possessor of Majesty", meaning: "Possesseur de Majesté et de Générosité", benefit: "Honorez la majesté d'Allah dans vos actions.", occurrences: 2, verse: "55:27 - Le Majestueux", practice: "Traitez les symboles d'Allah avec respect et dignité." },
  { ar: "الْمُقْسِط", fr: "Al-Muqsit", en: "The Just", meaning: "Celui qui juge avec équité", benefit: "Pratiquez la justice envers tous.", occurrences: 1, verse: "26:182 - Celui qui fait équité", practice: "Soyez juste dans tous les actes commerciaux et personnels." },
  { ar: "الْجَامِع", fr: "Al-Jami", en: "The Gatherer", meaning: "Celui qui rassemble toute chose", benefit: "Allah rassemblera tout le monde le Jour dernier.", occurrences: 2, verse: "3:9 - Celui qui rassemble", practice: "Attendez le jour où Allah réunira toute l'humanité." },
  { ar: "الْغَنِيّ", fr: "Al-Ghani", en: "The Rich", meaning: "Le Riche, celui qui n'a besoin de rien", benefit: "Allah n'a besoin de personne, vous avez besoin d'Allah.", occurrences: 13, verse: "4:131 - Le Riche", practice: "Reconnaissez la richesse infinie d'Allah." },
  { ar: "الْمُغْنِي", fr: "Al-Mughni", en: "The Enricher", meaning: "Celui qui enrichit et rend riche", benefit: "C'est Allah qui enrichit réellement.", occurrences: 5, verse: "9:28 - Celui qui enrichit", practice: "Confiez-vous à Allah pour votre enrichissement." },
  { ar: "الْمَانِع", fr: "Al-Mani", en: "The Withholder", meaning: "Celui qui empêche et refuse", benefit: "Ce qu'Allah refuse ne peut être obtenu.", occurrences: 1, verse: "Implicite", practice: "Acceptez les refus d'Allah avec grâce." },
  { ar: "الضَّارّ", fr: "Ad-Dar", en: "The Harmer", meaning: "Celui qui nuit et cause du mal", benefit: "Seul Allah peut causer du mal ou du bien.", occurrences: 1, verse: "Implicite", practice: "Cherchez protection auprès d'Allah contre le mal." },
  { ar: "النَّافِع", fr: "An-Nafi", en: "The Benefiter", meaning: "Celui qui profite et procure l'utilité", benefit: "Cherchez l'utilité auprès d'Allah.", occurrences: 1, verse: "Implicite", practice: "Soyez utile à la société et à l'humanité." },
  { ar: "النُّور", fr: "An-Nur", en: "The Light", meaning: "La Lumière qui illumine tout", benefit: "Allah est la Lumière des cieux et de la terre.", occurrences: 1, verse: "24:35 - La Lumière", practice: "Soyez une lumière pour les autres par vos bonnes actions." },
  { ar: "الْهَادِي", fr: "Al-Hadi", en: "The Guide", meaning: "Le Guide vers le droit chemin", benefit: "Demandez à Allah de vous guider.", occurrences: 5, verse: "14:5 - Le Guide", practice: "Guidez les autres vers Allah par l'exemple." },
  { ar: "بَدِيع السَّمَاوَاتِ وَالْأَرْضِ", fr: "Badi-us-Samawat", en: "Innovator of Heavens", meaning: "L'Innovateur des cieux et de la terre", benefit: "Admirez la création originale d'Allah.", occurrences: 2, verse: "2:117 - L'Innovateur", practice: "Admirez l'originalité dans la création d'Allah." },
  { ar: "الْبَاقِي", fr: "Al-Baqi", en: "The Eternal", meaning: "L'Éternel qui demeure à jamais", benefit: "Tout périra sauf Allah.", occurrences: 1, verse: "55:27 - L'Éternel", practice: "Cherchez l'éternité par Allah." },
  { ar: "الْوَارِث", fr: "Al-Warith", en: "The Inheritor", meaning: "L'Héritier de tout après la disparition", benefit: "Allah hérite de tout.", occurrences: 4, verse: "15:23 - C'est Nous qui donnons l'héritage", practice: "Reconnaissez qu'Allah héritera de toute chose." },
  { ar: "الرَّشِيد", fr: "Ar-Rashid", en: "The Rightly Guided", meaning: "Le Bien-Guidé qui guide avec sagesse", benefit: "Cherchez la droiture auprès d'Allah.", occurrences: 1, verse: "18:17 - Le Bien-Guidé", practice: "Soyez bien guidé et guidez les autres avec sagesse." },
  { ar: "الصَّبُور", fr: "As-Sabur", en: "The Patient", meaning: "Le Patient qui supporte tout", benefit: "Soyez patient comme Allah est patient.", occurrences: 1, verse: "103:3 - L'Homme est en perdition", practice: "Pratiquez la patience quotidiennement en toutes circonstances." }
];

// Fonction pour afficher les 99 Noms
function render99Names() {
  let filteredNames = names99Data;
  
  S.innerHTML = `
    <div class="screen">
      <div style="padding:16px 20px;background:var(--card);border-bottom:1px solid var(--border);display:flex;gap:12px;align-items:center">
        <button onclick="go('splash')" style="background:none;border:none;cursor:pointer;font-size:20px;padding:0">←</button>
        <div style="flex:1">
          <h2 style="color:var(--text);margin:0;font-size:16px;font-weight:700">Les 99 Noms d'Allah</h2>
          <p style="color:var(--muted);margin:0;font-size:11px">Asma ul-Husna</p>
        </div>
      </div>
      
      <div class="page-scroll">
        <div style="padding:16px 20px">
          <div style="position:relative;margin-bottom:20px">
            <input 
              type="text" 
              id="names-search" 
              placeholder="Rechercher un nom..."
              style="width:100%;background:var(--card);border:1px solid var(--border);border-radius:20px;padding:12px 16px;padding-left:36px;color:var(--text);font-size:14px;outline:none"
              oninput="filterNames99(this.value)"
            />
            <span style="position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:16px;opacity:0.5">🔍</span>
          </div>
          
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px" id="names-grid">
            ${names99Data.map((name, idx) => `
              <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center;transition:all 0.3s;cursor:pointer" onmouseover="this.style.boxShadow='0 8px 20px rgba(30,136,229,0.15)';this.style.borderColor='var(--gold)';this.style.transform='translateY(-2px)'" onmouseout="this.style.boxShadow='none';this.style.borderColor='var(--border)';this.style.transform='translateY(0)'" onclick="showNameDetail(${idx})" data-name="${name.fr.toLowerCase()}">
                <p style="color:var(--text);font-size:11px;margin:0;opacity:0.5">Name ${idx + 1}</p>
                <p style="color:var(--gold);font-size:20px;margin:0;font-weight:700;direction:rtl">${name.ar}</p>
                <p style="color:var(--text);font-size:13px;margin:0;font-weight:600">${name.fr}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
  
  window.filterNames99 = (query) => {
    const grid = document.getElementById('names-grid');
    const cards = grid.querySelectorAll('div[data-name]');
    const lowerQuery = query.toLowerCase();
    
    cards.forEach(card => {
      const name = card.dataset.name;
      if (name.includes(lowerQuery) || query === '') {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  };
}

// Fonction pour afficher le détail d'un Nom
window.showNameDetail = (idx) => {
  const name = names99Data[idx];
  const isMemorized = JSON.parse(localStorage.getItem('names99_memorized') || '[]').some(m => m.fr === name.fr);
  
  S.innerHTML = `
    <div class="screen">
      <div style="padding:16px 20px;background:var(--card);border-bottom:1px solid var(--border);display:flex;gap:12px;align-items:center">
        <button onclick="render99Names()" style="background:none;border:none;cursor:pointer;font-size:20px;padding:0">←</button>
        <div style="flex:1">
          <h2 style="color:var(--text);margin:0;font-size:16px;font-weight:700">${name.fr}</h2>
          <p style="color:var(--muted);margin:0;font-size:11px">Name ${idx + 1}</p>
        </div>
      </div>
      
      <div class="page-scroll">
        <div style="padding:20px;display:flex;flex-direction:column;gap:20px">
          <!-- Nom Arabe -->
          <div style="background:linear-gradient(135deg, var(--card) 0%, var(--card-light) 100%);border:2px solid var(--gold);border-radius:16px;padding:24px;text-align:center">
            <p style="color:var(--muted);font-size:12px;margin:0 0 8px;font-weight:600">LE NOM ARABE</p>
            <p style="color:var(--gold);font-size:48px;margin:0;font-weight:700;direction:rtl;line-height:1.2">${name.ar}</p>
          </div>
          
          <!-- Translittérations -->
          <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:12px">
            <div>
              <p style="color:var(--muted);font-size:11px;margin:0;font-weight:600;text-transform:uppercase">Translittération Française</p>
              <p style="color:var(--text);font-size:16px;margin:0;font-weight:600">${name.fr}</p>
            </div>
            <div style="border-top:1px solid var(--border);padding-top:12px">
              <p style="color:var(--muted);font-size:11px;margin:0;font-weight:600;text-transform:uppercase">Anglais</p>
              <p style="color:var(--text);font-size:16px;margin:0;font-weight:600">${name.en}</p>
            </div>
          </div>
          
          <!-- Occurrences Coraniques -->
          <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:16px">
            <p style="color:var(--text);font-size:12px;margin:0 0 8px;font-weight:600;text-transform:uppercase">📊 Occurrences dans le Qur'an</p>
            <p style="color:var(--gold);font-size:24px;margin:0;font-weight:700">${name.occurrences}x</p>
          </div>
          
          <!-- Versets Coraniques -->
          ${name.verse ? `
          <div style="background:var(--card);border:1px solid var(--border);border-radius:12px;padding:16px">
            <p style="color:var(--text);font-size:12px;margin:0 0 12px;font-weight:600;text-transform:uppercase">📖 Verset Principal</p>
            <div style="background:var(--card-light);border-left:4px solid var(--gold);border-radius:8px;padding:12px;margin:0">
              <p style="color:var(--text);font-size:13px;margin:0;line-height:1.6;font-style:italic">"${name.verse}"</p>
            </div>
          </div>
          ` : ''}
          
          <!-- Signification -->
          <div style="background:var(--card);border-left:4px solid var(--gold);border-radius:12px;padding:16px">
            <p style="color:var(--gold);font-size:13px;margin:0 0 8px;font-weight:700;text-transform:uppercase">📖 Signification</p>
            <p style="color:var(--text);font-size:14px;margin:0;line-height:1.6">${name.meaning}</p>
          </div>
          
          <!-- Bénéfice de la récitation -->
          <div style="background:var(--card);border-left:4px solid #42A5F5;border-radius:12px;padding:16px">
            <p style="color:#42A5F5;font-size:13px;margin:0 0 8px;font-weight:700;text-transform:uppercase">✨ Bénéfice de la Récitation</p>
            <p style="color:var(--text);font-size:14px;margin:0;line-height:1.6">${name.benefit}</p>
          </div>
          
          <!-- Comment Vivre ce Nom -->
          ${name.practice ? `
          <div style="background:var(--card);border-left:4px solid #1E88E5;border-radius:12px;padding:16px">
            <p style="color:#1E88E5;font-size:13px;margin:0 0 8px;font-weight:700;text-transform:uppercase">💡 Comment Vivre ce Nom</p>
            <p style="color:var(--text);font-size:14px;margin:0;line-height:1.6">${name.practice}</p>
          </div>
          ` : ''}
          
          <!-- Actions -->
          <div style="display:flex;flex-direction:column;gap:10px;padding-top:10px">
            <button onclick="toggleNameMemorized(${idx})" style="background:${isMemorized ? 'var(--gold)' : 'var(--card-light)'};color:${isMemorized ? '#fff' : 'var(--text)'};border:none;border-radius:10px;padding:14px;cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">✅ ${isMemorized ? 'Mémorisé' : 'Mémoriser ce Nom'}</button>
            <button onclick="copyNameToClipboard('${name.ar}', '${name.fr}')" style="background:var(--gold);color:#fff;border:none;border-radius:10px;padding:14px;cursor:pointer;font-weight:600;font-size:14px;transition:all 0.2s" onmouseover="this.style.opacity='0.9'" onmouseout="this.style.opacity='1'">📋 Copier le Nom</button>
          </div>
        </div>
      </div>
    </div>
  `;
};

// Fonction pour copier le nom
window.copyNameToClipboard = (ar, fr) => {
  const text = ar + " (" + fr + ")";
  navigator.clipboard.writeText(text).then(() => {
    styledAlert("✅ Nom copié: " + text);
  });
};

// Fonction pour ajouter aux favoris
window.addNameToFavorites = (idx) => {
  const name = names99Data[idx];
  const favorites = JSON.parse(localStorage.getItem('names99_favorites') || '[]');
  
  if (!favorites.find(f => f.fr === name.fr)) {
    favorites.push(name);
    localStorage.setItem('names99_favorites', JSON.stringify(favorites));
    styledAlert("⭐ Ajouté aux favoris!");
  } else {
    styledAlert("❌ Déjà dans les favoris");
  }
};

// Fonction pour basculer la mémorisation d'un nom
window.toggleNameMemorized = (idx) => {
  const name = names99Data[idx];
  const memorized = JSON.parse(localStorage.getItem('names99_memorized') || '[]');
  const index = memorized.findIndex(m => m.fr === name.fr);
  
  if (index > -1) {
    memorized.splice(index, 1);
    styledAlert("❌ Nom supprimé de la mémorisation");
  } else {
    memorized.push(name);
    styledAlert("✅ Nom marqué comme mémorisé!");
  }
  
  localStorage.setItem('names99_memorized', JSON.stringify(memorized));
  // Rafraîchir l'affichage
  showNameDetail(idx);
};

// Fonction pour obtenir les noms mémorisés
window.getMemorizedNames99 = () => {
  return JSON.parse(localStorage.getItem('names99_memorized') || '[]');
};

// Données pour les Douas et Rabana
const citadelData = {
  matin: [
    { title: "Doua du matin", ar: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", trans: "Allahumma bika asbahna wa bika amsayna wa bika nahya wa bika namutu wa ilayka an-nushur", fr: "Nous voici au matin, et la Souveraineté appartient à Allah. La louange appartient à Allah. Il n'y a de divinité qu'Allah, l'Unique, sans associé.", source: "Muslim" },
    { title: "Protection du matin", ar: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ", trans: "Bismillahi alladhi la yadurru ma'a ismihi shay'un fi al-ardi wa la fi as-sama wa huwa as-Samee' al-'Alim", fr: "Au nom d'Allah, avec Son nom rien ne peut nuire ni sur terre ni dans les cieux, et Il est l'Audient, l'Omniscient.", source: "Abu Dawud" },
    { title: "Glorification d'Allah", ar: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ وَرِضَا نَفْسِهِ وَزِنَةَ عَرْشِهِ وَمِدَادَ كَلِمَاتِهِ", trans: "Subhana Allahi wa bihamdih 'adada khalqih wa rida nafsih wa zinata 'arshih wa midad kalimatihi", fr: "Gloire et louanges à Allah, en nombre égal à Sa création et à Sa satisfaction, et en poids égal à Son Trône et à l'encre de Ses paroles.", source: "Muslim" }
  ],
  soir: [
    { title: "Doua du soir", ar: "اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", fr: "Nous voici au soir, et la Souveraineté appartient à Allah. La louange appartient à Allah. Il n'y a de divinité qu'Allah, l'Unique, sans associé.", source: "Muslim" },
    { title: "Ayat al-Kursi", ar: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ", fr: "Allah, il n'existe aucune divinité que Lui, le Vivant, le Subsistant. Ni somnolence ni sommeil ne Le saisissent.", source: "Al-Baqarah" }
  ],
  priere: [
    { title: "Avant la prière", ar: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ", fr: "O Allah, aide-moi à Te mentionner, à Te remercier, et à T'adorer correctement.", source: "Abu Dawud" },
    { title: "Pendant la prière", ar: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ", fr: "Gloire à Toi, ô Allah, et louanges à Toi. Que Ton nom soit béni, que Ton statut soit sublime, et il n'y a de divinité que Toi.", source: "At-Tirmidhi" }
  ],
  repas: [
    { title: "Avant de manger", ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", fr: "Au nom d'Allah, le Miséricordieux, le Très Miséricordieux.", source: "Coran" },
    { title: "Après avoir mangé", ar: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مِنَ الْمُسْلِمِينَ", fr: "La louange appartient à Allah qui nous a nourris, abreuvés, et a fait de nous des Musulmans.", source: "Abu Dawud" }
  ],
  sommeil: [
    { title: "Avant de dormir", ar: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا", fr: "En Ton nom, ô Allah, je meurs et je vis.", source: "Al-Bukhari" },
    { title: "Doua du sommeil", ar: "اللَّهُمَّ إِنِّي أَسْلَمْتُ وَجْهِي إِلَيْكَ وَفَوَّضْتُ أَمْرِي إِلَيْكَ وَوَجَّهْتُ نِيَّتِي إِلَيْكَ", fr: "O Allah, j'ai soumis mon visage à Toi, j'ai confié mes affaires à Toi et j'ai tourné mon intention vers Toi.", source: "Muslim" }
  ],
  voyage: [
    { title: "En commençant un voyage", ar: "اللَّهُمَّ بِكَ أَسْتَفْتِحُ وَبِكَ أَسْتَنْجِحُ وَبِكَ أَسْتَشِيرُ", fr: "O Allah, par Toi je commence, par Toi je réussis, et par Toi je prends conseil.", source: "At-Tirmidhi" },
    { title: "Protection du voyage", ar: "الْحَمْدُ لِلَّهِ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ", fr: "La louange appartient à Allah qui nous a facilité cela, nous n'aurions pas pu le faire sans Lui, et c'est vers notre Seigneur que nous retournerons.", source: "Muslim" }
  ],
  istighfar: [
    { title: "Istighfar (Pardon)", ar: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ", fr: "Je demande pardon à Allah le Tout-Puissant, il n'y a de divinité que Lui, le Vivant, le Subsistant, et je me repens auprès de Lui.", source: "At-Tirmidhi" },
    { title: "Pardon sincère", ar: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ دِقَّهُ وَجِلَّهُ أَوَّلَهُ وَآخِرَهُ وَعَلَانِيَتَهُ وَسِرَّهُ", fr: "O Allah, pardonne-moi tous mes péchés, les petits et les grands, les premiers et les derniers, ceux manifestes et ceux secrets.", source: "Muslim" }
  ],
  entree: [
    { title: "En entrant à la maison", ar: "بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا", fr: "Au nom d'Allah nous entrons et au nom d'Allah nous sortons, et en Allah notre Seigneur nous plaçons notre confiance.", source: "At-Tirmidhi" }
  ],
  sortie: [
    { title: "En sortant de la maison", ar: "بِسْمِ اللَّهِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْمَخْرَجِ، وَخَيْرَ مَا بَعْدَهُ", fr: "Au nom d'Allah. O Allah, je Te demande le bien de cette sortie et le bien de ce qui en suit.", source: "Abu Dawud" }
  ],
  toilettes: [
    { title: "Avant les toilettes", ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبْثِ وَالْخَبَائِثِ", fr: "O Allah, je me réfugie auprès de Toi des êtres et des lieux impurs.", source: "Al-Bukhari" },
    { title: "Après les toilettes", ar: "غُفْرَانَكَ", fr: "Je Te demande pardon.", source: "Abu Dawud" }
  ],
  wudu: [
    { title: "Pendant les ablutions", ar: "اللَّهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ", fr: "O Allah, fais de moi parmi ceux qui se repentent et parmi ceux qui se purifient.", source: "At-Tirmidhi" }
  ],
  vetements: [
    { title: "En mettant un vêtement", ar: "الْحَمْدُ لِلَّهِ الَّذِي كَسَانِي هَذَا الثَّوْبَ وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ", fr: "La louange appartient à Allah qui m'a vêtu de ce vêtement et me l'a accordé sans force ni puissance de ma part.", source: "At-Tirmidhi" }
  ],
  miroir: [
    { title: "En se regardant au miroir", ar: "اللَّهُمَّ كَمَا حَسَّنْتَ خَلْقِي فَحَسِّنْ خُلُقِي", fr: "O Allah, de même que Tu as embelli mon physique, embellis mon caractère.", source: "Ahmad" }
  ],
  sante: [
    { title: "Pour la santé", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ", fr: "O Allah, je Te demande le pardon et la santé en ce monde et dans l'au-delà.", source: "Ibn Majah" }
  ],
  maladie: [
    { title: "Quand on est malade", ar: "الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ", fr: "La louange appartient à Allah dans tous les états.", source: "At-Tirmidhi" },
    { title: "Doua pour le malade", ar: "بِسْمِ اللَّهِ ثَلَاثًا وَقُلْ سَبْعَ مَرَّاتٍ أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ", fr: "Au nom d'Allah trois fois. Puis dis sept fois: Je me réfugie auprès d'Allah et de Sa puissance contre le mal de ce que je ressens et ce que je crains.", source: "Muslim" }
  ],
  peur: [
    { title: "En cas de peur", ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخَوْفِ", fr: "O Allah, je me réfugie auprès de Toi contre la peur.", source: "Abu Dawud" }
  ],
  tristesse: [
    { title: "En cas de tristesse", ar: "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ لَا إِلَهَ إِلَّا اللَّهُ رَبُّ السَّمَاوَاتِ وَالْأَرْضِ وَرَبُّ الْعَرْشِ الْعَظِيمِ", fr: "Il n'y a de divinité qu'Allah le Puissant, le Clément. Il n'y a de divinité qu'Allah, le Seigneur des cieux, de la terre et du Trône magnifique.", source: "Al-Bukhari" }
  ],
  voiture: [
    { title: "En montant dans une voiture", ar: "بِسْمِ اللَّهِ وَالْحَمْدُ لِلَّهِ سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ", fr: "Au nom d'Allah et la louange appartient à Allah. Gloire à Celui qui nous a facilité cela, nous n'aurions pas pu le faire sans Lui, et nous reviendrons vers notre Seigneur.", source: "At-Tirmidhi" }
  ],
  marche: [
    { title: "En commençant à marcher", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا فِيهَا", fr: "O Allah, je Te demande le bien de cette nuit et le bien de ce qu'elle contient.", source: "At-Tirmidhi" }
  ],
  marche_de_nuit: [
    { title: "La nuit en marchant", ar: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ", fr: "O Vivant, O Subsistant, par Ta miséricorde je cherche secours.", source: "At-Tirmidhi" }
  ],
  tonnerre: [
    { title: "Lors du tonnerre", ar: "سُبْحَانَ الَّذِي يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ وَالْمَلَائِكَةُ مِنْ خِيفَتِهِ", fr: "Gloire à Celui pour qui le tonnerre proclame la gloire avec Ses louanges, ainsi que les anges par crainte de Lui.", source: "Abu Dawud" }
  ],
  pluie: [
    { title: "Lors de la pluie", ar: "اللَّهُمَّ صَيِّبًا نَافِعًا", fr: "O Allah, une pluie bénéfique.", source: "Al-Bukhari" }
  ],
  vent: [
    { title: "Lors du vent", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ الرِّيحِ وَخَيْرَ مَا فِيهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ", fr: "O Allah, je Te demande le bien de ce vent, le bien de ce qu'il contient et le bien de ce pour quoi il a été envoyé.", source: "Abu Dawud" }
  ],
  vent_fort: [
    { title: "Lors d'un vent violent", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَخَيْرَ مَا أُرْسِلَتْ بِهِ وَأَعُوذُ بِكَ مِنْ شَرِّهَا وَشَرِّ مَا أُرْسِلَتْ بِهِ", fr: "O Allah, je Te demande son bien et le bien de ce pour quoi elle a été envoyée, et je me réfugie auprès de Toi contre son mal et le mal de ce pour quoi elle a été envoyée.", source: "Muslim" }
  ],
  chaleur: [
    { title: "Lors d'une grande chaleur", ar: "وَيُرْسِلُ الصَّوَاعِقَ فَيُصِيبُ بِهَا مَنْ يَشَاءُ", fr: "La chaleur est une bouffée du feu de l'Enfer, donc quand vous ressentirez une chaleur extrême, cherchez la fraîcheur dans la prière.", source: "Al-Bukhari" }
  ],
  famille: [
    { title: "Pour la famille", ar: "اللَّهُمَّ اجْعَلْنَا لِزَوْجِنَا قَاسِمِينَ، وَلِأَرْزَاقِنَا قَاسِمِينَ، وَلِمَا آتَيْتَنَا شَاكِرِينَ", fr: "O Allah, fais-nous des compagnons justes pour notre épouse, des distributeurs équitables de nos biens, et des reconnaissants envers les faveurs que Tu nous as accordées.", source: "Ibn Majah" }
  ],
  enfants: [
    { title: "Pour les enfants", ar: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِكُلِّ مَنْ دَخَلَ بَيْتِي مُؤْمِنًا", fr: "Seigneur, pardonne-moi, ainsi qu'à mes parents et à tous ceux qui entrent dans ma maison en tant que croyants.", source: "Coran" }
  ],
  travail: [
    { title: "Au travail", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ، تَيْسِيرَهُ وَنَصْرَهُ وَنُورَهُ وَبَرَكَتَهُ وَهِدَايَتَهُ", fr: "O Allah, je Te demande le bien de ce jour, sa facilité, son succès, sa lumière, sa bénédiction et sa guidance.", source: "Abu Dawud" }
  ],
  etude: [
    { title: "Avant d'étudier", ar: "اللَّهُمَّ إِنِّي أَسْأَلُكَ فِهْمَ النَّبِيِّينَ وَحِفْظَ الْمُرْسَلِينَ", fr: "O Allah, je Te demande la compréhension des Prophètes et la mémoire des Messagers.", source: "At-Tirmidhi" }
  ],
  oubli: [
    { title: "Contre l'oubli", ar: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الشَّيْطَانِ الرَّجِيمِ وَمِنْ هَمْزِهِ وَنَفْخِهِ وَنَفْثِهِ", fr: "O Allah, je me réfugie auprès de Toi contre le démon maudit, ses suggestions, son orgueil et ses calomnies.", source: "Abu Dawud" }
  ],
  debts: [
    { title: "Pour l'endettement", ar: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ", fr: "O Allah, suffis-moi par ce qui est licite plutôt que par ce qui ne l'est pas, et enrichis-moi par Ta grâce au lieu de dépendre d'autres que Toi.", source: "At-Tirmidhi" }
  ],
  argent: [
    { title: "Pour avoir de l'argent", ar: "اللَّهُمَّ ارْزُقْنِي رِزْقًا حَلَالًا طَيِّبًا مُبَارَكًا", fr: "O Allah, accorde-moi une subsistance licite, bonne et bénie.", source: "At-Tirmidhi" }
  ],
  rabana: [] // Les données rabana sont chargées depuis rabbanas.json
};

// Charger les données des Rabana depuis le fichier JSON
async function loadRabbanaData() {
  try {
    const response = await fetch('rabbanas.json');
    if (!response.ok) throw new Error('Impossible de charger rabbanas.json');
    citadelData.rabana = await response.json();
    console.log(`${citadelData.rabana.length} Rabana chargés avec succès`);
  } catch (error) {
    console.error('Erreur lors du chargement des Rabana:', error);
    citadelData.rabana = [];
  }
}

// Fonction pour afficher les Rabana (Invocations du Coran)
function renderRabana() {
  const rabanas = citadelData.rabana || [];
  const profile = profiles[currentProfile];
  if (!profile.rabanaLearning) {
    profile.rabanaLearning = {};
  }
  
  let rabanaList = rabanas.map((rabana, idx) => {
    const status = profile.rabanaLearning[idx] || 'not-learned';
    const statusEmoji = status === 'memorized' ? '🟩' : status === 'learning' ? '🟧' : '🟥';
    
    return `
    <div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:16px;margin-bottom:12px;cursor:pointer;transition:all 0.3s;display:flex;justify-content:space-between;align-items:flex-start;gap:12px" onclick="showRabanaDetail(${idx})" onmouseover="this.style.boxShadow='0 8px 24px rgba(30,136,229,0.15)';this.style.transform='translateY(-2px)'" onmouseout="this.style.boxShadow='none';this.style.transform='translateY(0)'">
      <div style="flex:1">
        <h3 style="color:var(--text);font-size:16px;font-weight:700;margin:0 0 12px">${rabana.title}</h3>
        <p style="color:var(--gold);font-size:18px;margin:0 0 12px;direction:rtl;text-align:right;line-height:1.8">${rabana.ar}</p>
        <p style="color:var(--muted);font-size:13px;margin:0;line-height:1.6">${rabana.fr}</p>
      </div>
      <div style="font-size:24px;flex-shrink:0">${statusEmoji}</div>
    </div>
  `;
  }).join('');
  
  S.innerHTML = `
    <div class="screen">
      <div style="padding:16px 20px;background:var(--card);border-bottom:1px solid var(--border);display:flex;gap:12px;align-items:center">
        <button onclick="go('splash')" style="background:none;border:none;cursor:pointer;font-size:20px;padding:0">←</button>
        <div style="flex:1">
          <h2 style="color:var(--text);margin:0;font-size:16px;font-weight:700">🤲 Rabana (Invocations)</h2>
        </div>
      </div>
      
      <div class="page-scroll" id="rabana-scroll-container">
        <div style="padding:16px 20px">
          ${rabanaList}
        </div>
      </div>
    </div>
  `;
  
  // Restaurer la position de scroll sauvegardée
  setTimeout(() => {
    const scrollContainer = document.getElementById('rabana-scroll-container');
    if (scrollContainer && window.rabanaScrollPosition !== undefined) {
      scrollContainer.scrollTop = window.rabanaScrollPosition;
    }
  }, 0);
  
  window.showRabanaDetail = (index) => {
    // Sauvegarder la position scroll avant de partir
    const scrollContainer = document.getElementById('rabana-scroll-container');
    if (scrollContainer) {
      window.rabanaScrollPosition = scrollContainer.scrollTop;
    }
    
    const rabana = rabanas[index];
    const currentStatus = profile.rabanaLearning[index] || 'not-learned';
    const statusEmoji = currentStatus === 'memorized' ? '🟩' : currentStatus === 'learning' ? '🟧' : '🟥';
    const statusLabel = currentStatus === 'memorized' ? 'Mémorisé' : currentStatus === 'learning' ? 'En cours' : 'Non appris';
    
    const updateStatus = (newStatus) => {
      profile.rabanaLearning[index] = newStatus;
      saveProfiles();
      showRabanaDetail(index); // Rafraîchir le détail
    };
    
    S.innerHTML = `
      <div class="screen">
        <div style="padding:16px 20px;background:var(--card);border-bottom:1px solid var(--border);display:flex;gap:12px;align-items:center;justify-content:space-between">
          <button onclick="renderRabana()" style="background:none;border:none;cursor:pointer;font-size:20px;padding:0">←</button>
          <h2 style="color:var(--text);margin:0;font-size:16px;font-weight:700;flex:1">📖 Invocation</h2>
          <div style="display:flex;gap:8px">
            <button onclick="window.updateRabanaStatus(${index}, 'not-learned')" style="background:none;border:none;cursor:pointer;font-size:24px;opacity:${currentStatus === 'not-learned' ? '1' : '0.4'};transition:all 0.2s;padding:4px;border-radius:6px" onmouseover="this.style.background='rgba(255,107,107,0.2)'" onmouseout="this.style.background='none'">🟥</button>
            <button onclick="window.updateRabanaStatus(${index}, 'learning')" style="background:none;border:none;cursor:pointer;font-size:24px;opacity:${currentStatus === 'learning' ? '1' : '0.4'};transition:all 0.2s;padding:4px;border-radius:6px" onmouseover="this.style.background='rgba(255,165,0,0.2)'" onmouseout="this.style.background='none'">🟧</button>
            <button onclick="window.updateRabanaStatus(${index}, 'memorized')" style="background:none;border:none;cursor:pointer;font-size:24px;opacity:${currentStatus === 'memorized' ? '1' : '0.4'};transition:all 0.2s;padding:4px;border-radius:6px" onmouseover="this.style.background='rgba(16,185,129,0.2)'" onmouseout="this.style.background='none'">🟩</button>
          </div>
        </div>
        
        <div class="page-scroll">
          <div style="padding:20px">
            <!-- Titre -->
            <h3 style="color:var(--text);font-size:18px;font-weight:700;margin:0 0 20px;text-align:center">${rabana.title}</h3>
            
            <!-- Contenu de l'invocation -->
            <div style="background:var(--card);border:1px solid var(--border);border-radius:16px;padding:20px;margin-bottom:20px">
              <!-- Texte Arabe -->
              <div style="background:var(--card-light);border-radius:12px;padding:16px;text-align:center;direction:rtl;margin-bottom:16px">
                <p style="color:var(--gold);font-size:20px;margin:0;line-height:2;font-weight:600">${rabana.ar}</p>
              </div>
              
              <!-- Translittération -->
              <div style="border-top:1px solid var(--border);padding-top:16px;margin-bottom:16px">
                <p style="color:var(--text);font-size:14px;margin:0;line-height:1.8;font-style:italic;text-align:center">${rabana.trans || 'Translittération non disponible'}</p>
              </div>
              
              <!-- Traduction -->
              <div style="border-top:1px solid var(--border);padding-top:16px">
                <p style="color:var(--text);font-size:14px;margin:0;line-height:1.8">${rabana.fr}</p>
              </div>
            </div>
            
            <!-- Source -->
            <p style="color:var(--muted);font-size:12px;text-align:center;margin:20px 0 0">${rabana.source}</p>
          </div>
        </div>
      </div>
    `;
    
    // Stocker la fonction de mise à jour
    window.updateRabanaStatus = (idx, newStatus) => {
      profile.rabanaLearning[idx] = newStatus;
      saveProfiles();
      showRabanaDetail(idx); // Rafraîchir le détail
    };
  };
}

// Start
loadRabbanaData().then(() => {
  go('splash');
});
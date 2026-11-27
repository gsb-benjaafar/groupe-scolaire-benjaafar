const cyclesData = {
  maternelle: {
    badge: "Cycle 1 • 3 à 5 ans",
    title: "Maternelle (Petite, Moyenne et Grande Section)",
    description: "Un espace chaleureux et sécurisé conçu pour stimuler la curiosité, la motricité, la socialisation et l'éveil linguistique dès le plus jeune âge.",
    levels: ["Petite Section (PS)", "Moyenne Section (MS)", "Grande Section (GS)"],
    highlights: [
      "Initiation ludique à l'Arabe, au Français et à l'Anglais",
      "Ateliers d'éveil sensoriel, psychomotricité et arts plastiques",
      "Développement de l'autonomie et de la confiance en soi",
      "Encadrement attentif par des éducatrices spécialisées"
    ]
  },
  primaire: {
    badge: "Cycle 2 • 6 à 11 ans",
    title: "École Primaire (du CP au CM2 / 6ème AEP)",
    description: "Acquisition solide des savoirs fondamentaux : lecture, expression écrite et orale, mathématiques, éveil scientifique et culture numérique.",
    levels: ["1ère année (CP)", "2ème année (CE1)", "3ème année (CE2)", "4ème année (CM1)", "5ème année (CM2)", "6ème année (6ème AEP)"],
    highlights: [
      "Enseignement trilingue renforcé (Arabe, Français, Anglais)",
      "Initiation à l'informatique, au calcul mental et aux sciences",
      "Suivi individualisé des devoirs et remédiation pédagogique",
      "Activités culturelles, théâtre, lecture et éducation citoyenne"
    ]
  },
  college: {
    badge: "Cycle 3 • 12 à 14 ans",
    title: "Enseignement Secondaire Collégial (1AC • 2AC • 3AC)",
    description: "Une étape charnière pour développer la rigueur intellectuelle, l'autonomie dans le travail et préparer avec succès l'examen normalisé régional.",
    levels: ["1ère Année Collège (1AC)", "2ème Année Collège (2AC)", "3ème Année Collège (3AC - Brevet)"],
    highlights: [
      "Approfondissement en Mathématiques, Physique-Chimie et SVT",
      "Travaux pratiques en laboratoire et projets interdisciplinaires",
      "Encadrement méthodologique et préparation intensive aux examens",
      "Orientation progressive vers les filières du lycée"
    ]
  },
  lycee: {
    badge: "Cycle 4 • 15 à 18 ans",
    title: "Lycée Qualifiant (Tronc Commun • 1ère Bac • 2ème Bac)",
    description: "Un accompagnement d'excellence vers le Baccalauréat et les études supérieures, avec un suivi rigoureux des contrôles continus et examens nationaux.",
    levels: [
      "Tronc Commun Scientifique / Lettres",
      "1ère Bac Sciences Mathématiques / Sciences Expérimentales / Économie",
      "2ème Bac Sciences Mathématiques A & B",
      "2ème Bac Sciences Physiques (PC) & SVT",
      "2ème Bac Sciences Économiques et Gestion"
    ],
    highlights: [
      "Préparation ciblée aux examens Régionaux et Nationaux du Bac",
      "Séances de renforcement, examens blancs et coaching d'orientation",
      "Maîtrise des langues étrangères et compétences numériques",
      "Préparation aux concours des grandes écoles post-bac"
    ]
  }
};

const levelsByCycle = {
  maternelle: ["Petite Section (PS)", "Moyenne Section (MS)", "Grande Section (GS)"],
  primaire: ["1ère année (CP)", "2ème année (CE1)", "3ème année (CE2)", "4ème année (CM1)", "5ème année (CM2)", "6ème année (6ème AEP)"],
  college: ["1ère Année Collège (1AC)", "2ème Année Collège (2AC)", "3ème Année Collège (3AC)"],
  lycee: [
    "Tronc Commun Scientifique",
    "Tronc Commun Lettres & Sciences Humaines",
    "1ère Bac Sciences Mathématiques",
    "1ère Bac Sciences Expérimentales",
    "1ère Bac Sciences Économiques",
    "2ème Bac Sciences Mathématiques (A / B)",
    "2ème Bac Sciences Physiques (PC)",
    "2ème Bac Sciences de la Vie et de la Terre (SVT)",
    "2ème Bac Sciences Économiques & Gestion"
  ]
};

const newsItems = [
  {
    id: 1,
    category: "culture",
    categoryLabel: "Culture & Patriotisme",
    date: "18 Novembre 2026",
    title: "في رحاب التاريخ وذاكرة الوطن — Célébration de la Fête de l'Indépendance",
    summary: "Nos élèves ont présenté des spectacles artistiques, chants patriotiques et tableaux historiques célébrant la mémoire nationale.",
    fullText: "À l'occasion du 18 novembre, les élèves du Groupe Scolaire Benjaafar (de la Maternelle au Lycée) ont animé une journée culturelle riche en émotions : chants patriotiques, poésie, théâtre et fresques historiques mettant à l'honneur l'histoire du Maroc."
  },
  {
    id: 2,
    category: "academique",
    categoryLabel: "Académique & Examens",
    date: "Octobre 2026",
    title: "Lancement des ateliers de préparation au Brevet et au Baccalauréat",
    summary: "Mise en place d'un programme de soutien méthodologique et d'examens blancs pour nos élèves de 3AC, 1ère Bac et 2ème Bac.",
    fullText: "Afin d'assurer les meilleurs taux de réussite aux examens régionaux et nationaux, l'équipe pédagogique du collège et du lycée a lancé des séances hebdomadaires d'approfondissement en mathématiques, sciences physiques, SVT et langues."
  },
  {
    id: 3,
    category: "clubs",
    categoryLabel: "Clubs & Vie Scolaire",
    date: "Septembre 2026",
    title: "Ouverture des clubs parascolaires : Robotique, Théâtre, Lecture & Sport",
    summary: "Chaque mercredi et samedi, nos élèves développent leurs talents créatifs, scientifiques et sportifs au sein de l'école.",
    fullText: "Parce que la réussite scolaire passe aussi par l'épanouissement personnel, le Groupe Scolaire Benjaafar propose cette année des clubs encadrés : initiation au codage et à la robotique, atelier théâtre bilingue, club de lecture et tournois sportifs."
  }
];

function selectCycle(cycleKey) {
  const data = cyclesData[cycleKey];
  document.querySelectorAll('.cycle-tab').forEach(btn => {
    btn.classList.remove('bg-navy-900', 'text-white', 'shadow-md');
    btn.classList.add('bg-white', 'text-slate-700');
  });
  const activeBtn = document.getElementById(`tab-${cycleKey}`);
  if (activeBtn) {
    activeBtn.classList.remove('bg-white', 'text-slate-700');
    activeBtn.classList.add('bg-navy-900', 'text-white', 'shadow-md');
  }

  const container = document.getElementById('cycleContent');
  container.innerHTML = `
    <div class="grid lg:grid-cols-12 gap-8 items-center">
      <div class="lg:col-span-7 space-y-5">
        <span class="inline-block bg-amber-500/15 text-amber-700 font-bold text-xs px-3.5 py-1.5 rounded-full">${data.badge}</span>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-navy-900">${data.title}</h3>
        <p class="text-slate-600 leading-relaxed">${data.description}</p>
        <div class="space-y-2.5 pt-2">
          ${data.highlights.map(item => `
            <div class="flex items-start gap-3">
              <span class="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">✓</span>
              <span class="text-sm text-slate-700 font-medium">${item}</span>
            </div>
          `).join('')}
        </div>
        <div class="pt-4">
          <a href="#inscriptions" onclick="preselectCycle('${cycleKey}')" class="inline-flex items-center gap-2 bg-navy-900 hover:bg-amber-500 text-white hover:text-navy-950 font-bold px-6 py-3 rounded-xl text-sm transition">
            <span>Préinscrire un élève dans ce cycle →</span>
          </a>
        </div>
      </div>

      <div class="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h4 class="font-extrabold text-navy-900 mb-4 text-sm uppercase tracking-wider">Niveaux & Classes proposés</h4>
        <div class="space-y-2.5">
          ${data.levels.map(lvl => `
            <div class="bg-white border border-slate-200/80 px-4 py-3 rounded-xl text-sm font-semibold text-navy-900 flex items-center justify-between">
              <span>${lvl}</span>
              <span class="text-amber-500 font-bold">•</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function preselectCycle(cycleKey) {
  const select = document.getElementById('cycleSelect');
  if (select) {
    select.value = cycleKey;
    updateLevelOptions();
  }
}

function updateLevelOptions() {
  const cycle = document.getElementById('cycleSelect').value;
  const levelSelect = document.getElementById('levelSelect');
  const levels = levelsByCycle[cycle] || [];
  levelSelect.innerHTML = levels.map(l => `<option value="${l}">${l}</option>`).join('');
}

function renderNews(filter = 'all') {
  const grid = document.getElementById('newsGrid');
  const filtered = filter === 'all' ? newsItems : newsItems.filter(n => n.category === filter);

  grid.innerHTML = filtered.map(item => `
    <article class="bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-lg transition">
      <div class="p-6 space-y-3">
        <div class="flex items-center justify-between text-xs">
          <span class="bg-amber-500/15 text-amber-700 font-bold px-3 py-1 rounded-full">${item.categoryLabel}</span>
          <span class="text-slate-400 font-medium">${item.date}</span>
        </div>
        <h3 class="font-extrabold text-lg text-navy-900 leading-snug">${item.title}</h3>
        <p class="text-sm text-slate-600 leading-relaxed">${item.summary}</p>
      </div>
      <div class="px-6 pb-6 pt-2">
        <button onclick="openModal(${item.id})" class="text-sm font-bold text-navy-900 hover:text-amber-600 transition cursor-pointer">
          Lire la suite →
        </button>
      </div>
    </article>
  `).join('');
}

function filterNews(filter) {
  document.querySelectorAll('.news-filter').forEach(btn => {
    btn.classList.remove('bg-navy-900', 'text-white');
    btn.classList.add('bg-slate-100', 'text-slate-700');
    if (btn.dataset.filter === filter) {
      btn.classList.remove('bg-slate-100', 'text-slate-700');
      btn.classList.add('bg-navy-900', 'text-white');
    }
  });
  renderNews(filter);
}

function openModal(id) {
  const item = newsItems.find(n => n.id === id);
  if (!item) return;
  document.getElementById('modalCategory').textContent = item.categoryLabel;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalDate').textContent = item.date;
  document.getElementById('modalBody').textContent = item.fullText;
  document.getElementById('newsModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('newsModal').classList.add('hidden');
}

function handlePreinscription(e) {
  e.preventDefault();
  const parent = document.getElementById('parentName').value.trim();
  const phone = document.getElementById('parentPhone').value.trim();
  const student = document.getElementById('studentName').value.trim();
  const level = document.getElementById('levelSelect').value;

  const result = document.getElementById('formResult');
  result.classList.remove('hidden');
  result.innerHTML = `
    <p class="font-bold mb-1">✓ Demande de préinscription enregistrée !</p>
    <p>Merci <strong>${parent}</strong>. La demande pour l'élève <strong>${student}</strong> en <strong>${level}</strong> a bien été préparée. L'administration du Groupe Scolaire Benjaafar vous contactera au <strong>${phone}</strong>.</p>
  `;
}

function sendViaWhatsApp() {
  const parent = document.getElementById('parentName').value.trim() || "Parent";
  const student = document.getElementById('studentName').value.trim() || "Élève";
  const level = document.getElementById('levelSelect').value;
  const notes = document.getElementById('notes').value.trim();

  const text = `Bonjour Groupe Scolaire Benjaafar, je souhaite faire une préinscription :%0A- Parent : ${encodeURIComponent(parent)}%0A- Élève : ${encodeURIComponent(student)}%0A- Niveau : ${encodeURIComponent(level)}${notes ? `%0A- Note : ${encodeURIComponent(notes)}` : ''}`;
  window.open(`https://wa.me/212661079798?text=${text}`, '_blank');
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('hidden');
}

let currentLang = 'fr';
const arTranslations = {
  brand_name: "مجموعة مدارس بنجعفر - فاس",
  brand_sub: "فاس • من التعليم الأولي إلى البكالوريا",
  nav_home: "الرئيسية",
  nav_about: "المؤسسة",
  nav_cycles: "الأسلاك الدراسية",
  nav_news: "الحياة المدرسية",
  nav_contact: "اتصل بنا",
  nav_cta: "التسجيل القبلي",
  hero_badge: "التسجيل مفتوح • من التعليم الأولي إلى البكالوريا",
  hero_title: "نبني مستقبل أبنائكم بالتميز والقيم",
  hero_desc: "تقع مجموعة مدارس بنجعفر بطريق عين الشقف بفاس، وتواكب التلاميذ من التعليم الأولي إلى الثانوي التأهيلي في بيئة تربوية متميزة.",
  hero_btn_primary: "طلب التسجيل القبلي",
  hero_btn_secondary: "اكتشف الأسلاك الدراسية",
  stat_1: "أسلاك تعليمية متكاملة",
  stat_2: "توصية من أولياء الأمور",
  stat_3: "متابع على فيسبوك",
  about_tag: "مؤسستنا",
  about_title: "فضاء تربوي يجمع بين التفوق الدراسي والقيم المواطنة",
  cycles_tag: "المسار الدراسي",
  cycles_title: "من التعليم الأولي إلى الثانوي التأهيلي",
  tab_mat: "التعليم الأولي",
  tab_pri: "الابتدائي",
  tab_col: "الإعدادي",
  tab_lyc: "الثانوي التأهيلي",
  news_tag: "أنشطة المؤسسة",
  news_title: "المستجدات والحياة المدرسية"
};

const frDefaults = {};

function toggleLanguage() {
  const html = document.documentElement;
  const btn = document.getElementById('langToggle');

  if (currentLang === 'fr') {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (!frDefaults[key]) frDefaults[key] = el.innerHTML;
      if (arTranslations[key]) el.textContent = arTranslations[key];
    });
    html.setAttribute('dir', 'rtl');
    html.setAttribute('lang', 'ar');
    btn.textContent = 'Français';
    currentLang = 'ar';
  } else {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (frDefaults[key]) el.innerHTML = frDefaults[key];
    });
    html.setAttribute('dir', 'ltr');
    html.setAttribute('lang', 'fr');
    btn.textContent = 'العربية';
    currentLang = 'fr';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  selectCycle('maternelle');
  updateLevelOptions();
  renderNews('all');
});

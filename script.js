/* ============================================================
   PORTFOLIO SCRIPT — Abdulrahman Yahya
   ============================================================ */

/* ===== SMOOTH SCROLLING ===== */
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || !href.startsWith('#')) return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

/* ===== DARK MODE TOGGLE ===== */
const themeToggle = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
}
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

/* ===== ANIMATED TYPING EFFECT ===== */
const roles = [
    "Computer Scientist",
    "Computer Repair Specialist",
    "Phone Engineer",
    "Game Developer",
    "App Builder"
];
const typedEl = document.getElementById('typed-text');
let roleIndex = 0, charIndex = 0, isDeleting = false;

function typeEffect() {
    if (!typedEl) return;
    const current = roles[roleIndex];
    if (!isDeleting) {
        typedEl.textContent = current.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }
    } else {
        typedEl.textContent = current.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeEffect, isDeleting ? 50 : 100);
}
typeEffect();

/* ===== CONTACT FORM (Formspree) ===== */
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
form.addEventListener('submit', async function (e) {
    e.preventDefault();
    formStatus.textContent = 'Sending...';
    formStatus.className = 'form-status';
    try {
        const response = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        });
        if (response.ok) {
            formStatus.textContent = '✅ Message sent! I will reply soon.';
            formStatus.className = 'form-status success';
            form.reset();
        } else {
            formStatus.textContent = '❌ Something went wrong. Try again.';
            formStatus.className = 'form-status error';
        }
    } catch (err) {
        formStatus.textContent = '❌ Network error. Please try again.';
        formStatus.className = 'form-status error';
    }
});

/* ===== REVEAL ON SCROLL ===== */
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('section').forEach(sec => {
    sec.style.opacity = '0';
    sec.style.transform = 'translateY(30px)';
    sec.style.transition = 'all 0.7s ease';
    observer.observe(sec);
});

/* ===== FLOATING WHATSAPP ENTRANCE ===== */
window.addEventListener('load', () => {
    const wa = document.querySelector('.whatsapp-float');
    if (wa) {
        wa.style.opacity = '0';
        wa.style.transform = 'scale(0.5)';
        wa.style.transition = 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
        setTimeout(() => {
            wa.style.opacity = '1';
            wa.style.transform = 'scale(1)';
        }, 1000);
    }
});

/* ============================================================
   MULTI-LANGUAGE SUPPORT
   ============================================================ */
const translations = {
    en: {
        nav_home: "Home", nav_about: "About", nav_skills: "Skills",
        nav_projects: "Projects", nav_testimonials: "Testimonials",
        nav_blog: "Blog", nav_contact: "Contact",
        hero_greeting: "Hi, I'm Abdulrahman Yahya",
        hero_i_am: "I am a",
        hero_desc: "I build software, solve technical problems, and repair mobile devices. Passionate about games, apps, and systems that make life easier.",
        btn_download_cv: "⬇️ Download My CV",
        btn_view_cv: "👁️ View CV",
        btn_contact_me: "Contact Me",
        about_title: "About Me",
        about_p1: "I'm Abdulrahman Yahya, a versatile technology professional with a strong foundation in computer science and hands-on experience in computer repair and maintenance and mobile phone engineering.",
        about_p2: "I enjoy turning ideas into working software — from games and mobile apps to academic management systems. Whether it's writing code or repairing a device, I love the challenge of solving problems with technology.",
        skills_title: "Skills & Expertise",
        skill_cs_title: "💻 Computer Science",
        skill_cs_desc: "Software development, algorithms, problem solving, and system design.",
        skill_it_title: "🔧 Computer Repair & Maintenance",
        skill_it_desc: "Hardware repair, preventive maintenance, upgrades, and diagnostics for desktop and laptop systems.",
        skill_phone_title: "📱 Phone Engineering",
        skill_phone_desc: "Mobile device repair, flashing, diagnostics, and hardware troubleshooting.",
        tag_programming: "Programming", tag_gamedev: "Game Dev", tag_appdev: "App Dev",
        tag_hw_repair: "Hardware Repair", tag_maintenance: "Maintenance", tag_upgrades: "Upgrades",
        tag_repairs: "Repairs", tag_flashing: "Flashing", tag_diagnostics: "Diagnostics",
        projects_title: "My Projects",
        proj_game_title: "Game Development",
        proj_game_desc: "Designed and built interactive games, focusing on gameplay mechanics, logic, and user experience.",
        proj_app_title: "App Building",
        proj_app_desc: "Developed mobile/desktop applications that solve real-world problems with clean, functional interfaces.",
        proj_academic_title: "Academic Performance System",
        proj_academic_desc: "Built a system to record, manage, and analyze students' academic performance — helping schools track results easily.",
        proj_repair_title: "Computer Repair & Maintenance",
        proj_repair_desc: "Diagnosed, repaired, and maintained desktop and laptop systems — from hardware failures to full system upgrades and preventive servicing.",
        tag_gamedesign: "Game Design", tag_logic: "Logic",
        github_title: "GitHub Activity",
        github_subtitle: "A live snapshot of my open-source activity",
        github_visit: "🐙 Visit My GitHub Profile",
        testimonials_title: "What People Say",
        testimonials_subtitle: "Feedback from clients and collaborators",
        testimonial_1_text: "YahyaTech fixed my phone in under an hour and explained everything clearly. Highly professional and honest work.",
        testimonial_1_role: "Client — Phone Repair",
        testimonial_2_text: "My laptop wouldn't boot and I thought I'd lost everything. YahyaTech recovered my data and got it running better than new. Outstanding repair work.",
        testimonial_2_role: "Laptop Repair Client",
        testimonial_3_text: "A talented developer. He turned our game concept into a working prototype in record time — brilliant problem solver.",
        testimonial_3_role: "Startup Founder",
        blog_title: "Latest From My Blog",
        blog_subtitle: "Thoughts, tutorials, and lessons from my work",
        blog_tag_repair: "Phone Repair", blog_tag_dev: "Game Development", blog_tag_systems: "Systems", blog_tag_maintenance: "Maintenance",
        blog_1_title: "5 Common Phone Problems and How to Fix Them",
        blog_1_excerpt: "From slow charging to overheating — here are the issues I see most often and practical steps you can take before bringing your phone in.",
        blog_2_title: "How I Built My First Game — Lessons Learned",
        blog_2_excerpt: "The challenges, mistakes, and wins from designing my first game from scratch — and what I would do differently next time.",
        blog_3_title: "Designing an Academic Performance System",
        blog_3_excerpt: "How I approached database design, user flows, and reporting for a school management system — from planning to launch.",
        blog_4_title: "5 Signs Your Computer Needs Maintenance",
        blog_4_excerpt: "Slow performance, loud fans, overheating — here are the warning signs that your computer needs professional maintenance before it fails.",
        blog_read_more: "Read More →",
        contact_title: "Get In Touch",
        contact_subtitle: "Have a project or need a repair? Let's talk.",
        form_name: "Your Name", form_email: "Your Email",
        form_message: "Your Message", form_send: "Send Message",
        whatsapp_tooltip: "Chat with me"
    },
    sw: {
        nav_home: "Nyumbani", nav_about: "Kuhusu", nav_skills: "Ujuzi",
        nav_projects: "Miradi", nav_testimonials: "Ushuhuda",
        nav_blog: "Blogu", nav_contact: "Wasiliana",
        hero_greeting: "Habari, mimi ni Abdulrahman Yahya",
        hero_i_am: "Mimi ni",
        hero_desc: "Ninatengeneza programu, kutatua matatizo ya kiufundi, na kurekebisha simu. Ninapenda michezo, programu, na mifumo inayorahisisha maisha.",
        btn_download_cv: "⬇️ Pakua CV Yangu",
        btn_view_cv: "👁️ Tazama CV",
        btn_contact_me: "Wasiliana Nami",
        about_title: "Kuhusu Mimi",
        about_p1: "Mimi ni Abdulrahman Yahya, mtaalamu wa teknolojia mwenye msingi imara wa sayansi ya kompyuta na uzoefu wa vitendo katika ukarabati na matengenezo ya kompyuta na uhandisi wa simu.",
        about_p2: "Napenda kubadilisha mawazo kuwa programu zinazofanya kazi — kutoka michezo na programu za simu hadi mifumo ya usimamizi wa masomo. Iwe ni kuandika msimbo au kurekebisha kifaa, napenda changamoto ya kutatua matatizo kwa teknolojia.",
        skills_title: "Ujuzi na Utaalamu",
        skill_cs_title: "💻 Sayansi ya Kompyuta",
        skill_cs_desc: "Uendelezaji wa programu, algoriti, utatuzi wa matatizo, na muundo wa mifumo.",
        skill_it_title: "🔧 Ukarabati na Matengenezo ya Kompyuta",
        skill_it_desc: "Ukarabati wa vifaa, matengenezo ya kuzuia, uboreshaji, na uchunguzi wa mifumo ya kompyuta za mezani na mkononi.",
        skill_phone_title: "📱 Uhandisi wa Simu",
        skill_phone_desc: "Ukaguzi wa vifaa, flashing, uchunguzi, na utatuzi wa matatizo ya vifaa.",
        tag_programming: "Programu", tag_gamedev: "Michezo", tag_appdev: "Programu za Simu",
        tag_hw_repair: "Ukarabati wa Vifaa", tag_maintenance: "Matengenezo", tag_upgrades: "Uboreshaji",
        tag_repairs: "Ukarabati", tag_flashing: "Flashing", tag_diagnostics: "Uchunguzi",
        projects_title: "Miradi Yangu",
        proj_game_title: "Uendelezaji wa Michezo",
        proj_game_desc: "Nilitengeneza michezo ya mwingiliano, nikizingatia mbinu za uchezaji, mantiki, na uzoefu wa mtumiaji.",
        proj_app_title: "Ujenzi wa Programu",
        proj_app_desc: "Nilitengeneza programu za simu/kompyuta zinazotatua matatizo halisi kwa violesura safi na vinavyofanya kazi.",
        proj_academic_title: "Mfumo wa Ufaulu wa Masomo",
        proj_academic_desc: "Nilitengeneza mfumo wa kurekodi, kusimamia, na kuchambua ufaulu wa wanafunzi — kusaidia shule kufuatilia matokeo kwa urahisi.",
        proj_repair_title: "Ukarabati na Matengenezo ya Kompyuta",
        proj_repair_desc: "Nilichunguza, nilirekebisha, na nilifanya matengenezo ya mifumo ya kompyuta za mezani na mkononi — kutoka hitilafu za vifaa hadi uboreshaji kamili na huduma za kuzuia.",
        tag_gamedesign: "Muundo wa Michezo", tag_logic: "Mantiki",
        github_title: "Shughuli za GitHub",
        github_subtitle: "Muhtasari wa moja kwa moja wa shughuli zangu za chanzo huria",
        github_visit: "🐙 Tembelea Wasifu Wangu wa GitHub",
        testimonials_title: "Watu Wanasema Nini",
        testimonials_subtitle: "Maoni kutoka kwa wateja na washirika",
        testimonial_1_text: "YahyaTech alirekebisha simu yangu kwa chini ya saa moja na kueleza kila kitu wazi. Kazi ya kitaalamu na ya uaminifu.",
        testimonial_1_role: "Mteja — Ukarabati wa Simu",
        testimonial_2_text: "Kompyuta yangu ya mkononi haikuanza na nilidhani nimepoteza kila kitu. YahyaTech alirejesha data yangu na akaifanya ifanye kazi vizuri kuliko mpya. Kazi bora ya ukarabati.",
        testimonial_2_role: "Mteja wa Ukarabati wa Kompyuta",
        testimonial_3_text: "Msanidi programu mwenye kipaji. Aligeuza dhana yetu ya mchezo kuwa mfano wa kazi kwa muda mfupi — mtaalamu wa kutatua matatizo.",
        testimonial_3_role: "Mwanzilishi wa Kampuni",
        blog_title: "Mpya Kutoka Blogu Yangu",
        blog_subtitle: "Mawazo, mafunzo, na masomo kutoka kazini kwangu",
        blog_tag_repair: "Ukarabati wa Simu", blog_tag_dev: "Uendelezaji wa Michezo", blog_tag_systems: "Mifumo", blog_tag_maintenance: "Matengenezo",
        blog_1_title: "Matatizo 5 ya Kawaida ya Simu na Jinsi ya Kuyarekebisha",
        blog_1_excerpt: "Kutoka kuchaji polepole hadi kuzidi joto — hapa ni matatizo ninayoyaona mara nyingi na hatua za vitendo unazoweza kuchukua kabla ya kuleta simu yako.",
        blog_2_title: "Jinsi Nilivyounda Mchezo Wangu wa Kwanza — Masomo Niliyojifunza",
        blog_2_excerpt: "Changamoto, makosa, na mafanikio kutoka kubuni mchezo wangu wa kwanza kutoka mwanzo — na kile ningefanya tofauti wakati ujao.",
        blog_3_title: "Kubuni Mfumo wa Ufaulu wa Masomo",
        blog_3_excerpt: "Jinsi nilivyoshughulikia muundo wa hifadhidata, mtiririko wa watumiaji, na utoaji wa ripoti kwa mfumo wa usimamizi wa shule — kutoka kupanga hadi kuzindua.",
        blog_4_title: "Dalili 5 Zinazoonyesha Kompyuta Yako Inahitaji Matengenezo",
        blog_4_excerpt: "Utendaji wa polepole, feni zenye kelele, joto kupita kiasi — hizi ni dalili za onyo kwamba kompyuta yako inahitaji matengenezo ya kitaalamu kabla ya kuharibika.",
        blog_read_more: "Soma Zaidi →",
        contact_title: "Wasiliana Nami",
        contact_subtitle: "Una mradi au unahitaji ukarabati? Hebu tuzungumze.",
        form_name: "Jina Lako", form_email: "Barua Pepe Yako",
        form_message: "Ujumbe Wako", form_send: "Tuma Ujumbe",
        whatsapp_tooltip: "Zungumza nami"
    },
    ar: {
        nav_home: "الرئيسية", nav_about: "نبذة", nav_skills: "المهارات",
        nav_projects: "المشاريع", nav_testimonials: "الشهادات",
        nav_blog: "المدونة", nav_contact: "اتصل",
        hero_greeting: "مرحباً، أنا عبدالرحمن يحيى",
        hero_i_am: "أنا",
        hero_desc: "أبني البرمجيات، وأحل المشاكل التقنية، وأصلح الهواتف المحمولة. شغوف بالألعاب والتطبيقات والأنظمة التي تسهل الحياة.",
        btn_download_cv: "⬇️ تحميل سيرتي الذاتية",
        btn_view_cv: "👁️ عرض السيرة الذاتية",
        btn_contact_me: "اتصل بي",
        about_title: "نبذة عني",
        about_p1: "أنا عبدالرحمن يحيى، متخصص تقني متعدد المواهب مع أساس قوي في علوم الحاسوب وخبرة عملية في إصلاح وصيانة الحاسوب وهندسة الهواتف المحمولة.",
        about_p2: "أستمتع بتحويل الأفكار إلى برمجيات تعمل — من الألعاب والتطبيقات إلى أنظمة إدارة الأداء الأكاديمي. سواء كان كتابة كود أو إصلاح جهاز، أحب تحدي حل المشاكل بالتكنولوجيا.",
        skills_title: "المهارات والخبرات",
        skill_cs_title: "💻 علوم الحاسوب",
        skill_cs_desc: "تطوير البرمجيات، الخوارزميات، حل المشاكل، وتصميم الأنظمة.",
        skill_it_title: "🔧 إصلاح وصيانة الحاسوب",
        skill_it_desc: "إصلاح الأجهزة، الصيانة الوقائية، الترقيات، والتشخيص لأنظمة الحاسوب المكتبية والمحمولة.",
        skill_phone_title: "📱 هندسة الهواتف",
        skill_phone_desc: "إصلاح الأجهزة المحمولة، الفلاش، التشخيص، واستكشاف أعطال الأجهزة.",
        tag_programming: "البرمجة", tag_gamedev: "تطوير الألعاب", tag_appdev: "تطوير التطبيقات",
        tag_hw_repair: "إصلاح الأجهزة", tag_maintenance: "الصيانة", tag_upgrades: "الترقيات",
        tag_repairs: "الإصلاحات", tag_flashing: "الفلاش", tag_diagnostics: "التشخيص",
        projects_title: "مشاريعي",
        proj_game_title: "تطوير الألعاب",
        proj_game_desc: "صممت وبنيت ألعاب تفاعلية، مع التركيز على آليات اللعب والمنطق وتجربة المستخدم.",
        proj_app_title: "بناء التطبيقات",
        proj_app_desc: "طورت تطبيقات للهواتف المحمولة والحواسيب تحل مشاكل واقعية بواجهات نظيفة وعملية.",
        proj_academic_title: "نظام الأداء الأكاديمي",
        proj_academic_desc: "بنيت نظاماً لتسجيل وإدارة وتحليل الأداء الأكاديمي للطلاب — لمساعدة المدارس على تتبع النتائج بسهولة.",
        proj_repair_title: "إصلاح وصيانة الحاسوب",
        proj_repair_desc: "قمت بتشخيص وإصلاح وصيانة أنظمة الحاسوب المكتبية والمحمولة — من أعطال الأجهزة إلى الترقيات الكاملة والخدمة الوقائية.",
        tag_gamedesign: "تصميم الألعاب", tag_logic: "المنطق",
        github_title: "نشاط GitHub",
        github_subtitle: "لمحة حية عن نشاطي في المصادر المفتوحة",
        github_visit: "🐙 زيارة ملفي على GitHub",
        testimonials_title: "ماذا يقول الناس",
        testimonials_subtitle: "آراء من العملاء والمتعاونين",
        testimonial_1_text: "أصلح عبدالرحمن هاتفي في أقل من ساعة وشرح كل شيء بوضوح. عمل احترافي وصادق.",
        testimonial_1_role: "عميل — إصلاح هاتف",
        testimonial_2_text: "حاسوبي المحمول لم يعد يعمل واعتقدت أنني فقدت كل شيء. استعاد عبدالرحمن بياناتي وجعله يعمل أفضل من الجديد. عمل إصلاح متميز.",
        testimonial_2_role: "عميل إصلاح حاسوب",
        testimonial_3_text: "مطور موهوب. حول فكرة لعبتنا إلى نموذج أولي يعمل في وقت قياسي — حلال مشاكل بارع.",
        testimonial_3_role: "مؤسس شركة ناشئة",
        blog_title: "أحدث ما في مدونتي",
        blog_subtitle: "أفكار ودروس ودروس مستفادة من عملي",
        blog_tag_repair: "إصلاح الهواتف", blog_tag_dev: "تطوير الألعاب", blog_tag_systems: "الأنظمة", blog_tag_maintenance: "الصيانة",
        blog_1_title: "5 مشاكل شائعة في الهواتف وكيفية إصلاحها",
        blog_1_excerpt: "من الشحن البطيء إلى السخونة الزائدة — هذه هي المشاكل التي أراها كثيراً والخطوات العملية التي يمكنك اتخاذها قبل إحضار هاتفك.",
        blog_2_title: "كيف بنيت لعبتي الأولى — دروس مستفادة",
        blog_2_excerpt: "التحديات والأخطاء والانتصارات من تصميم لعبتي الأولى من الصفر — وما سأفعله بشكل مختلف في المرة القادمة.",
        blog_3_title: "تصميم نظام الأداء الأكاديمي",
        blog_3_excerpt: "كيف تعاملت مع تصميم قاعدة البيانات وتدفقات المستخدم وإعداد التقارير لنظام إدارة المدرسة — من التخطيط إلى الإطلاق.",
        blog_4_title: "5 علامات تدل على أن حاسوبك يحتاج إلى صيانة",
        blog_4_excerpt: "الأداء البطيء، المراوح الصاخبة، الحرارة الزائدة — هذه هي علامات التحذير التي تشير إلى أن حاسوبك يحتاج إلى صيانة احترافية قبل أن يتعطل.",
        blog_read_more: "اقرأ المزيد ←",
        contact_title: "تواصل معي",
        contact_subtitle: "لديك مشروع أو تحتاج إلى إصلاح؟ لنتحدث.",
        form_name: "اسمك", form_email: "بريدك الإلكتروني",
        form_message: "رسالتك", form_send: "إرسال الرسالة",
        whatsapp_tooltip: "تحدث معي"
    }
};

let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (key === 'hero_greeting') {
                el.innerHTML = translations[lang][key].replace(
                    'Abdulrahman Yahya',
                    '<span>Abdulrahman Yahya</span>'
                );
            } else {
                el.textContent = translations[lang][key];
            }
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang] && translations[lang][key]) {
            el.placeholder = translations[lang][key];
        }
    });
}

document.getElementById('language-select').value = currentLang;
setLanguage(currentLang);

document.getElementById('language-select').addEventListener('change', function () {
    setLanguage(this.value);
});

console.log('✅ Portfolio loaded — Abdulrahman Yahya (Yahovicc)');
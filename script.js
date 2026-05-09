// ========== TYPED.JS EFFECT START ==========
var typed = new Typed('#typed', {
    strings: ['Frontend Developer', 'React Developer', 'WordPress Developer', 'Full Stack Developer', 'Node.js Developer'],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});
// ========== TYPED.JS EFFECT END ==========

// ========== MOBILE MENU TOGGLE START ==========
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
// ========== MOBILE MENU TOGGLE END ==========

// ========== SMOOTH SCROLLING START ==========
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
            navLinks.classList.remove("active");
        }
    });
});
// ========== SMOOTH SCROLLING END ==========

// ========== PROGRESS BAR ANIMATION ON SCROLL START ==========
const progressBars = document.querySelectorAll(".progress");
const observerOptions = {
    threshold: 0.5,
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            const progress = entry.target;
            const width = progress.style.width;
            progress.style.width = "0";
            setTimeout(() => {
                progress.style.width = width;
            }, 100);
            observer.unobserve(progress);
        }
    });
}, observerOptions);

progressBars.forEach((bar) => observer.observe(bar));
// ========== PROGRESS BAR ANIMATION ON SCROLL END ==========

// ========== FADE UP ANIMATION ON SCROLL START ==========
const fadeElements = document.querySelectorAll('.fade-up');
const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

fadeElements.forEach(el => fadeObserver.observe(el));
// ========== FADE UP ANIMATION ON SCROLL END ==========

// ========== DARK MODE TOGGLE START ==========
const darkModeToggle = document.getElementById('darkModeToggle');
const prefersDark = localStorage.getItem('darkMode');

if (prefersDark === 'light') {
    document.body.classList.add('light-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    document.body.classList.remove('light-mode');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        localStorage.setItem('darkMode', 'light');
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('darkMode', 'dark');
        darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});
// ========== DARK MODE TOGGLE END ==========

// ========== LANGUAGE TOGGLE (ARABIC / ENGLISH) START ==========
const languageToggle = document.getElementById('languageToggle');
let currentLang = localStorage.getItem('language') || 'en';

const translations = {
    en: {
        home: 'Home', about: 'About', skills: 'Skills', projects: 'Projects',
        experience: 'Experience', contact: 'Contact', hireMe: 'Hire Me',
        hello: "Hello, I'm", heroDesc: "Frontend Developer specializing in React & WordPress",
        hireMeBtn: "Hire Me", downloadCV: "Download CV",
        aboutTitle: "About Me", aboutSubtitle: "A passionate Frontend Developer specializing in React & WordPress",
        aboutP1: "I'm Sandy Magdy, a dedicated Frontend Developer with hands-on experience in designing, developing, and maintaining modern web applications. I specialize in building responsive applications using React, JavaScript, TypeScript, and modern CSS frameworks.",
        aboutP2: "My journey began where I earned my Bachelor's in Business Information System. Since then, I've completed multiple intensive training programs and built diverse projects — including responsive websites, custom WordPress themes, and e-commerce solutions with WooCommerce.",
        projectsCompleted: "Projects Completed", certifications: "Certifications",
        skillsTitle: "My Tech Stack", frontend: "Frontend", backendTools: "Backend & Tools",
        softSkills: "Soft Skills", cleanCode: "Clean Code", responsiveDesign: "Responsive Design",
        performance: "Performance Optimization", projectsTitle: "My Work",
        project1Desc: "Built a responsive single-page portfolio using Bootstrap framework demonstrating frontend layout and component skills.",
        project2Desc: "Responsive login page with form validation, social login buttons, gradient background, and subtle animations.",
        project3Desc: "Full-featured online store with cart, payment integration, admin panel, and inventory management using React.",
        liveDemo: "Live Demo", experienceTitle: "Experience",
        exp1Title: "React Web Developer Trainee", exp1Date: "DIGILIANS | Feb 2026 - Present",
        exp1Desc: "Developed custom WordPress sites with custom themes, plugins, and WooCommerce. Collaborated with clients across 5+ industries to deliver projects on schedule.",
        exp2Title: "WordPress Developer", exp2Date: "FMG Agency | Nov 2025 - Feb 2026",
        exp2Desc: "Managed client portfolios through strategic planning and proactive communication. Moderated platforms by handling inquiries, resolving complaints, and ensuring compliance.",
        exp3Title: "Freelance Frontend & WordPress Developer", exp3Date: "Freelance | Jan 2025 - Present",
        exp3Desc: "Built 5+ responsive websites using React, JavaScript, Tailwind CSS, Bootstrap, HTML5, and CSS3. Developed custom WordPress sites including themes, plugins, and WooCommerce.",
        contactTitle: "Let's Talk", contactSubtitle: "Have a project or just want to say hi?",
        contactDesc: "I'd love to hear from you. Let's build something amazing together.",
        location: "Cairo, Egypt", namePlaceholder: "Your Name", emailPlaceholder: "Your Email",
        messagePlaceholder: "Your Message", sendMsg: "Send Message", copyright: "All rights reserved.",
        follow: "Follow me :"
    },
    ar: {
        home: 'الرئيسية', about: 'عني', skills: 'المهارات', projects: 'المشاريع',
        experience: 'الخبرات', contact: 'اتصل بي', hireMe: 'وظفني',
        hello: "مرحباً، أنا", heroDesc: "مطورة واجهات أمامية متخصصة في React و WordPress",
        hireMeBtn: "وظفني", downloadCV: "تحميل السيرة الذاتية",
        aboutTitle: "عني", aboutSubtitle: "مطورة واجهات أمامية شغوفة بمجال React و WordPress",
        aboutP1: "أنا ساندي مجدي، مطورة واجهات أمامية مخلصة لعملي، لدي خبرة عملية في تصميم وتطوير وصيانة تطبيقات الويب الحديثة. أتخصص في بناء تطبيقات متجاوبة باستخدام React و JavaScript و TypeScript وأطر CSS الحديثة.",
        aboutP2: "بدأت رحلتي عندما حصلت على بكالوريوس نظم معلومات الأعمال. ومنذ ذلك الحين، أكملت برامج تدريبية مكثفة متعددة وقمت ببناء مشاريع متنوعة - بما في ذلك مواقع ويب متجاوبة وقوالب ووردبريس مخصصة وحلول التجارة الإلكترونية مع WooCommerce.",
        projectsCompleted: "مشاريع مكتملة", certifications: "شهادات",
        skillsTitle: "التقنيات التي أستخدمها", frontend: "واجهات أمامية", backendTools: "الخلفية والأدوات",
        softSkills: "المهارات الشخصية", cleanCode: "كود نظيف", responsiveDesign: "تصميم متجاوب",
        performance: "تحسين الأداء", projectsTitle: "أعمالي",
        project1Desc: "بناء بورتفوليو متجاوب من صفحة واحدة باستخدام Bootstrap لإظهار مهارات التخطيط والمكونات.",
        project2Desc: "صفحة تسجيل دخول متجاوبة مع التحقق من صحة البيانات وأزرار تسجيل اجتماعي وخلفية متدرجة وتأثيرات بسيطة.",
        project3Desc: "متجر إلكتروني متكامل مع سلة الدفع وتكامل الدفع ولوحة تحكم وإدارة المخزون باستخدام React.",
        liveDemo: "عرض مباشر", experienceTitle: "الخبرات",
        exp1Title: "متدربة مطورة React Web", exp1Date: "ديجيليانز | فبراير 2026 - حتى الآن",
        exp1Desc: "تطوير مواقع ووردبريس مخصصة بقوالب وإضافات مخصصة وWooCommerce. التعاون مع عملاء من أكثر من 5 صناعات لتسليم المشاريع في الموعد المحدد.",
        exp2Title: "مطورة ووردبريس", exp2Date: "FMG Agency | نوفمبر 2025 - فبراير 2026",
        exp2Desc: "إدارة محافظ العملاء من خلال التخطيط الاستراتيجي والتواصل الاستباقي. الإشراف على المنصات من خلال معالجة الاستفسارات وحل الشكاوى وضمان الامتثال.",
        exp3Title: "مطورة واجهات أمامية ووردبريس حرة", exp3Date: "عمل حر | يناير 2025 - حتى الآن",
        exp3Desc: "بناء أكثر من 5 مواقع ويب متجاوبة باستخدام React و JavaScript و Tailwind CSS و Bootstrap و HTML5 و CSS3. تطوير مواقع ووردبريس مخصصة بما في ذلك القوالب والإضافات وWooCommerce.",
        contactTitle: "دعنا نتحدث", contactSubtitle: "هل لديك مشروع أو تريد فقط إلقاء التحية؟",
        contactDesc: "يسعدني سماع رأيك. دعونا نصنع شيئاً رائعاً معاً.",
        location: "القاهرة، مصر", namePlaceholder: "اسمك", emailPlaceholder: "بريدك الإلكتروني",
        messagePlaceholder: "رسالتك", sendMsg: "إرسال الرسالة", copyright: "جميع الحقوق محفوظة.",
        follow: "تابعوني :"
    }
};

function applyLanguage(lang) {
    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
    
    if (lang === 'ar') {
        document.body.classList.add('rtl');
        languageToggle.innerHTML = '<i class="fas fa-globe"></i> EN';
    } else {
        document.body.classList.remove('rtl');
        languageToggle.innerHTML = '<i class="fas fa-language"></i>';
    }

    const t = translations[lang];
    
    // Update navigation
    const navLinkItems = document.querySelectorAll('.nav-links a:not(.nav-btn)');
    const navKeys = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    navLinkItems.forEach((link, idx) => {
        if (idx < navKeys.length) {
            link.textContent = t[navKeys[idx]];
        }
    });
    
    // Update Hire Me button
    document.querySelector('.nav-btn').textContent = t.hireMe;
    
    // Update hero section
    document.querySelector('.hero-content h3').textContent = t.hello;
    document.querySelector('.hero-content p').textContent = t.heroDesc;
    document.querySelector('#home .btn:not(.btn-outline)').textContent = t.hireMeBtn;
    
    // Update CV buttons
    document.querySelectorAll('#downloadCVBtn, #downloadCVBtn2').forEach(btn => {
        btn.textContent = t.downloadCV;
    });
    
    // Update Follow me text
    const followSpan = document.querySelector('.social-links-home span');
    if (followSpan) followSpan.textContent = t.follow;
    
    // Update about section
    document.querySelector('#about .section-title').textContent = t.aboutTitle;
    document.querySelector('#about .about-text h3').textContent = t.aboutSubtitle;
    const aboutParagraphs = document.querySelectorAll('#about .about-text p');
    if (aboutParagraphs[0]) aboutParagraphs[0].textContent = t.aboutP1;
    if (aboutParagraphs[1]) aboutParagraphs[1].textContent = t.aboutP2;
    
    // Update stat cards
    const statDivs = document.querySelectorAll('.stat-card div:last-child');
    if (statDivs[0]) statDivs[0].textContent = t.projectsCompleted;
    if (statDivs[1]) statDivs[1].textContent = t.certifications;
    
    // Update skills section
    document.querySelector('#skills .section-title').textContent = t.skillsTitle;
    const skillTitles = document.querySelectorAll('.skill-category h3');
    if (skillTitles[0]) skillTitles[0].textContent = t.frontend;
    if (skillTitles[1]) skillTitles[1].textContent = t.backendTools;
    if (skillTitles[2]) skillTitles[2].textContent = t.softSkills;
    
    const softSkillSpans = document.querySelectorAll('.skill-category:last-child .skill-info span:first-child');
    if (softSkillSpans[0]) softSkillSpans[0].textContent = t.cleanCode;
    if (softSkillSpans[1]) softSkillSpans[1].textContent = t.responsiveDesign;
    if (softSkillSpans[2]) softSkillSpans[2].textContent = t.performance;
    
    // Update projects section
    document.querySelector('#projects .section-title').textContent = t.projectsTitle;
    const projectDescs = document.querySelectorAll('.project-card p');
    if (projectDescs[0]) projectDescs[0].textContent = t.project1Desc;
    if (projectDescs[1]) projectDescs[1].textContent = t.project2Desc;
    if (projectDescs[2]) projectDescs[2].textContent = t.project3Desc;
    
    // Update experience section
    document.querySelector('#experience .section-title').textContent = t.experienceTitle;
    const expTitles = document.querySelectorAll('.timeline-item h3');
    const expDates = document.querySelectorAll('.timeline-item p:first-of-type');
    const expDescs = document.querySelectorAll('.timeline-item p:last-of-type');
    if (expTitles[0]) expTitles[0].textContent = t.exp1Title;
    if (expTitles[1]) expTitles[1].textContent = t.exp2Title;
    if (expTitles[2]) expTitles[2].textContent = t.exp3Title;
    if (expDates[0]) expDates[0].textContent = t.exp1Date;
    if (expDates[1]) expDates[1].textContent = t.exp2Date;
    if (expDates[2]) expDates[2].textContent = t.exp3Date;
    if (expDescs[0]) expDescs[0].textContent = t.exp1Desc;
    if (expDescs[1]) expDescs[1].textContent = t.exp2Desc;
    if (expDescs[2]) expDescs[2].textContent = t.exp3Desc;
    
    // Update contact section
    document.querySelector('#contact .section-title').textContent = t.contactTitle;
    document.querySelector('.contact-info h3').textContent = t.contactSubtitle;
    document.querySelector('.contact-info > p').textContent = t.contactDesc;
    
    const locationP = document.querySelector('.contact-details p:first-child');
    if (locationP) {
        locationP.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${t.location}`;
    }
    
    document.getElementById('name').placeholder = t.namePlaceholder;
    document.getElementById('email').placeholder = t.emailPlaceholder;
    document.getElementById('message').placeholder = t.messagePlaceholder;
    document.querySelector('.contact-form .btn').textContent = t.sendMsg;
    
    const footerSpan = document.querySelector('footer p');
    if (footerSpan) {
        footerSpan.innerHTML = `&copy; 2026 Sandy Magdy. ${t.copyright}`;
    }
    
    localStorage.setItem('language', lang);
    currentLang = lang;
}

const savedLang = localStorage.getItem('language');
if (savedLang === 'ar') {
    applyLanguage('ar');
} else {
    applyLanguage('en');
}

languageToggle.addEventListener('click', () => {
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage(newLang);
});
// ========== LANGUAGE TOGGLE (ARABIC / ENGLISH) END ==========

// ========== CONTACT FORM (MAILTO) START ==========
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const mailtoLink = `mailto:sandymagd09@gmail.com?subject=Portfolio Contact from ${name}&body=Name: ${name}%0AEmail: ${email}%0A%0AMessage:%0A${message}`;
    showToast(currentLang === 'ar' ? "جاري فتح بريدك الإلكتروني..." : "Opening your email client...");
    window.location.href = mailtoLink;
    document.getElementById("contactForm").reset();
});

function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
// ========== CONTACT FORM (MAILTO) END ==========

// ========== DOWNLOAD CV FUNCTION START ==========
function downloadCV() {
    const cvContent = `SANDY MAGDY - Frontend Developer

Contact:
Phone: 01063520522
Email: sandymagd09@gmail.com
Location: Cairo, Egypt
LinkedIn: linkedin.com/in/sandymagdy
GitHub: github.com/Sandy-Magdy

SUMMARY
Frontend Developer skilled in React, JavaScript, TypeScript, Tailwind CSS, and Bootstrap. Experienced in building responsive, high-performance UIs and optimizing for speed and usability. WordPress developer with expertise in custom themes and WooCommerce. Full Stack Developer with Node.js and Express.js experience.

EXPERIENCE
React Web Developer Trainee - DIGILIANS (Feb 2026 - Present)
• Developed custom WordPress sites with custom themes, plugins, and WooCommerce
• Collaborated with clients across 5+ industries

WordPress Developer - FMG Agency (Nov 2025 - Feb 2026)
• Managed client portfolios and proactive communication

Freelance Frontend & WordPress Developer (Jan 2025 - Present)
• Built 5+ responsive websites using React, JavaScript, Tailwind CSS

EDUCATION
Bachelor of Business Information System (BIS)
Modern Academy for Science and Technology | GPA: 3.67/4.0 (Excellent)

CERTIFICATIONS
• Digital Egypt Pioneers Initiative - Full Stack ASP.NET Development
• Route Academy - Frontend Web Development

SKILLS
Frontend: React, TypeScript, JavaScript, HTML5, CSS, Bootstrap, Tailwind CSS
Backend: Node.js, Express.js, REST API, OOP
Database: MongoDB
Tools: Git, GitHub
Development: Clean Code, Responsive Design, Performance Optimization

LANGUAGES
Arabic: Native
English: B2`;

    const blob = new Blob([cvContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Sandy_Magdy_CV.txt";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(currentLang === 'ar' ? "تم تحميل السيرة الذاتية!" : "CV downloaded!");
}

document.getElementById("downloadCVBtn").addEventListener("click", function (e) {
    e.preventDefault();
    downloadCV();
});

document.getElementById("downloadCVBtn2").addEventListener("click", function (e) {
    e.preventDefault();
    downloadCV();
});
// ========== DOWNLOAD CV FUNCTION END ==========

// ========== NAVBAR BACKGROUND CHANGE ON SCROLL START ==========
window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.style.background = "rgba(10, 10, 10, 0.98)";
    } else {
        nav.style.background = "rgba(10, 10, 10, 0.95)";
    }
});

// ========== SKILLS TABS FUNCTIONALITY START ==========
// ========== SKILLS TABS FUNCTIONALITY START ==========
document.addEventListener('DOMContentLoaded', function() {
    // Get all tab buttons and tab contents
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // Function to switch tabs
    function switchTab(tabId) {
        // Remove active class from all buttons
        tabBtns.forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Remove active class from all contents
        tabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        // Add active class to the clicked button
        const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
        
        // Add active class to the corresponding content
        const activeContent = document.getElementById(`${tabId}-tab`);
        if (activeContent) {
            activeContent.classList.add('active');
        }
    }
    
    // Add click event to each tab button
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            console.log('Switching to tab:', tabId); // for debugging
            switchTab(tabId);
        });
    });
    
    // Make sure frontend tab is active on page load
    switchTab('frontend');
});
// ========== SKILLS TABS FUNCTIONALITY END ==========
// ========== NAVBAR BACKGROUND CHANGE ON SCROLL END ==========

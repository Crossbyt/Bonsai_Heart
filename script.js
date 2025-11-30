// ---------------------------------------
// PRELOADER
// ---------------------------------------
// ---------- PRELOADER ----------
(function () {
  const preloader = document.getElementById("preloader");
  const percentEl = document.getElementById("loaderPercent");

  if (!preloader || !percentEl) return;

  // lock scroll while loading
  document.body.classList.add("loading-lock");

  let current = 1;
  const totalDuration = 2200; // ms to go 1 -> 100
  const stepInterval = 20;    // ms
  const steps = totalDuration / stepInterval;
  const increment = (100 - current) / steps;

  function startCounter() {
    const timer = setInterval(() => {
      current += increment;
      if (current >= 100) {
        current = 100;
        clearInterval(timer);

        // small delay so user sees 100%
        setTimeout(() => {
          preloader.classList.add("hidden");
          document.body.classList.remove("loading-lock");
          document.body.classList.add("page-loaded");
        }, 300);
      }

      percentEl.textContent = Math.round(current) + "%";
    }, stepInterval);
  }

  // Start the counter when everything is loaded
  window.addEventListener("load", startCounter);
})();



// ---------------------------------------
// STICKY HEADER
// ---------------------------------------
const header = document.getElementById("site-header");
window.addEventListener("scroll", () => {
    if (window.scrollY > 60) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
});


// ---------------------------------------
// MOBILE NAV
// ---------------------------------------
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    mainNav.classList.toggle("open");
});

// Close menu when clicking any nav link
mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navToggle.classList.remove("open");
        mainNav.classList.remove("open");
    });
});


// ---------------------------------------
// SMOOTH SCROLL (FIXED)
// ---------------------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetID = this.getAttribute("href").slice(1);
        const targetEl = document.getElementById(targetID);

        if (targetEl) {
            e.preventDefault();
            window.scrollTo({
                top: targetEl.offsetTop - 80,
                behavior: "smooth",
            });
        }
    });
});


// ---------------------------------------
// MOUSE LIGHT FOLLOW
// ---------------------------------------
const pageLight = document.querySelector(".page-light");
window.addEventListener("mousemove", (e) => {
    document.documentElement.style.setProperty("--mouse-x", e.clientX + "px");
    document.documentElement.style.setProperty("--mouse-y", e.clientY + "px");
});


// ---------------------------------------
// GSAP ANIMATIONS
// ---------------------------------------
gsap.registerPlugin(ScrollTrigger);

// Hero text
gsap.from(".anim-hero > *", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    stagger: 0.12,
});

// Hero image fade
gsap.from(".anim-hero-image", {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.25,
});

// Parallax hero image
gsap.to(".hero-img-placeholder", {
    y: -40,
    ease: "none",
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
    },
});

// About image parallax
gsap.to(".about-image-frame", {
    y: -30,
    ease: "none",
    scrollTrigger: {
        trigger: ".about",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
    },
});

// Floating badge bounce
gsap.to(".hero-floating-badge", {
    y: -6,
    duration: 2.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
});

// Fade-up reusable animation
gsap.utils.toArray(".anim-fade-up").forEach((el) => {
    gsap.from(el, {
        scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
    });
});


// ---------------------------------------
// STAGGER GRIDS (opacity only)
// ---------------------------------------
function staggerGrid(selector) {
    const grid = document.querySelector(selector);
    if (!grid) return;

    gsap.from([...grid.children], {
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
            trigger: grid,
            start: "top 85%",
            once: true,
        },
    });
}

staggerGrid(".impact-grid");
staggerGrid(".programs-grid");
staggerGrid(".team-grid");
staggerGrid(".stories-grid");
staggerGrid(".blog-grid");
staggerGrid(".extra-stats-grid");


// ---------------------------------------
// STACK-SECTIONS PIN (page stacking effect)
// ---------------------------------------
gsap.utils.toArray(".stack-section").forEach((section) => {
    ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=100%",
        pin: true,
        pinSpacing: true,
        scrub: true,
    });
});


// ---------------------------------------
// COUNTERS
// ---------------------------------------
document.querySelectorAll(".counter").forEach((counter) => {
    const target = parseInt(counter.dataset.target, 10);

    gsap.fromTo(
        counter,
        { innerText: 0 },
        {
            innerText: target,
            duration: 1.6,
            ease: "power1.out",
            scrollTrigger: {
                trigger: counter.parentElement,
                start: "top 85%",
                once: true,
            },
            snap: { innerText: 1 },
            onUpdate: function () {
                counter.textContent = Math.round(counter.innerText).toLocaleString();
            },
        }
    );
});


// ---------------------------------------
// INFINITE MARQUEE FIX (NO GAPS)
// ---------------------------------------
document.querySelectorAll(".marquee-track").forEach((track) => {
    const clone = track.cloneNode(true);
    track.parentElement.appendChild(clone);
});

gsap.utils.toArray(".marquee-row").forEach((row) => {
    const direction = row.classList.contains("marquee-row--left") ? -1 : 1;

    gsap.to(row.children, {
        xPercent: direction * -100,
        repeat: -1,
        duration: 20,
        ease: "none",
    });
});


// ---------------------------------------
// MODAL (BLOG + STORIES)
// ---------------------------------------
const modal = document.getElementById("postModal");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalBody = document.getElementById("modalBody");
const modalClose = document.querySelector(".modal-close");
const modalBackdrop = document.querySelector(".modal-backdrop");

function openModal(title, meta, body) {
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalBody.textContent = body;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
}

document.querySelectorAll(".open-post").forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        openModal(link.dataset.title, link.dataset.meta, link.dataset.body);
    });
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// ===== FIX NAV SCROLL OFFSET =====
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetID = this.getAttribute("href");
    const target = document.querySelector(targetID);

    const offset = document.getElementById("site-header").offsetHeight;

    const top = target.getBoundingClientRect().top + window.pageYOffset - offset;

    window.scrollTo({
      top,
      behavior: "smooth"
    });
  });
});


// ===== BLOG CATEGORY FILTERING =====

// All blog data
const blogData = {
  guide: [
    {
      title: "10 questions to ask your doctor after diagnosis.",
      meta: "Guide · For parents",
      excerpt: "A simple checklist to help you feel less overwhelmed.",
    },
    {
      title: "Preparing for hospital visits",
      meta: "Guide · For parents",
      excerpt: "How to emotionally support your child during checkups.",
    },
    {
      title: "A parent’s guide to CHD basics",
      meta: "Guide · For parents",
      excerpt: "Understanding symptoms, red flags, and recovery tips."
    }
  ],

  mental: [
    {
      title: "How to talk to your child about their heart condition.",
      meta: "Mental health · Care",
      excerpt: "Age-wise explanation tips that balance honesty and hope.",
    },
    {
      title: "Helping your child regulate emotions",
      meta: "Mental health · Care",
      excerpt: "Small grounding techniques used in hospitals.",
    },
    {
      title: "Managing parental anxiety",
      meta: "Mental health · Care",
      excerpt: "You can’t pour from an empty cup. Here's how to cope."
    }
  ],

  volunteer: [
    {
      title: "Being present without fixing everything.",
      meta: "Volunteer tips",
      excerpt: "How volunteers can support families calmly.",
    },
    {
      title: "My first day volunteering",
      meta: "Volunteer story",
      excerpt: "A design student shares what she learned.",
    },
    {
      title: "How volunteers help parents breathe easier",
      meta: "Volunteer tips",
      excerpt: "Small gestures that make big differences."
    }
  ],

  care: [
    {
      title: "Tiny routines that help fragile hearts feel stronger.",
      meta: "Daily care",
      excerpt: "Little habits that build long-term wellbeing.",
    },
    {
      title: "Breathing games for kids",
      meta: "Daily care",
      excerpt: "Fun ways to strengthen lungs and confidence.",
    },
    {
      title: "Bedtime rituals for calmer nights",
      meta: "Daily care",
      excerpt: "Routines that build stability and ease."
    }
  ],

  community: [
    {
      title: "Why no parent should go through this alone.",
      meta: "Community",
      excerpt: "The power of support circles and shared stories.",
    },
    {
      title: "How communities change recovery",
      meta: "Community",
      excerpt: "Support systems are more powerful than medicine."
    },
    {
      title: "Building circles of trust",
      meta: "Community",
      excerpt: "Creating safe spaces for parents to talk."
    }
  ],

  expert: [
    {
      title: "A cardiologist answers your top 5 fears.",
      meta: "Expert Q&A",
      excerpt: "Doctors respond to the hardest questions.",
    },
    {
      title: "Understanding surgery risks",
      meta: "Expert Q&A",
      excerpt: "A doctor breaks down what happens step-by-step.",
    },
    {
      title: "Post-surgery care guide",
      meta: "Expert Q&A",
      excerpt: "What parents should expect at home."
    }
  ],
};


// Render blog cards
function renderBlogs(category) {
  const grid = document.getElementById("blogGrid");
  grid.innerHTML = "";

  blogData[category].forEach(item => {
    const card = document.createElement("article");
    card.className = "blog-card";

    card.innerHTML = `
      <div class="blog-image"></div>
      <div class="blog-body">
        <div class="blog-meta">${item.meta}</div>
        <h3 class="blog-title">${item.title}</h3>
        <p class="blog-excerpt">${item.excerpt}</p>
        <a href="#" class="blog-read">Read article</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== TAB CLICK LOGIC =====
document.querySelectorAll(".blog-tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".blog-tab.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;
    renderBlogs(category);
  });
});

// LOAD first category by default
renderBlogs("guide");

document.querySelectorAll(".marquee-track").forEach(track => {
  
  const content = track.querySelector(".marquee-content");

  // Clone the content
  const clone = content.cloneNode(true);
  track.appendChild(clone);

  // Get width of one group
  const contentWidth = content.offsetWidth;

  // Animation speed (bigger = slower)
  const speed = 10; // px per second

  let x = 0;

  function animate() {
    x -= 1; // move 1px per frame

    // When one group finishes, reset exactly at width
    if (Math.abs(x) >= contentWidth) {
      x = 0;
    }

    track.style.transform = `translateX(${x}px)`;
    requestAnimationFrame(animate);
  }

  animate();
});

document.addEventListener("DOMContentLoaded", function() {

  /* ---------------------------------------------------
        1. COUNTDOWN (Auto next 29 September)
  --------------------------------------------------- */

  function getNextWorldHeartDay() {
    const now = new Date();
    let year = now.getFullYear();
    const targetThisYear = new Date(year, 8, 29); // Sep = month 8

    if (now > targetThisYear) year++;
    return new Date(year, 8, 29);
  }

  const target = getNextWorldHeartDay().getTime();

  const d = document.getElementById("whd-days");
  const h = document.getElementById("whd-hours");
  const m = document.getElementById("whd-mins");
  const s = document.getElementById("whd-secs");

  function updateCountdown() {
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) return;

    d.innerText = Math.floor(diff / (1000 * 60 * 60 * 24));
    h.innerText = Math.floor((diff / (1000 * 60 * 60)) % 24);
    m.innerText = Math.floor((diff / (1000 * 60)) % 60);
    s.innerText = Math.floor((diff / 1000) % 60);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ---------------------------------------------------
       2. CONFETTI (Right side only)
  --------------------------------------------------- */

  const canvas = document.getElementById("whd-confetti");
  const confettiRight = confetti.create(canvas, { resize: true });

  // Burst when loading
  confettiRight({
    particleCount: 180,
    spread: 80,
    startVelocity: 32,
    origin: { x: 0.83, y: 0.05 }
  });

  // Small ongoing confetti on right
  setInterval(() => {
    confettiRight({
      particleCount: 6,
      spread: 80,
      startVelocity: 18,
      origin: { x: 0.85, y: 0 }
    });
  }, 350);


  /* ---------------------------------------------------
       3. FLOATING HEARTS + MUSIC NOTES
  --------------------------------------------------- */

  const whdSection = document.querySelector("#world-heart-day");
  const gifArea = document.querySelector(".whd-gif-family");

  function spawnHeart() {
    const el = document.createElement("div");
    el.className = "whd-heart-particle";
    el.innerHTML = "❤️";

    el.style.left = (gifArea.offsetLeft + 50 + Math.random() * 220) + "px";
    el.style.bottom = "40px";
    el.style.fontSize = (16 + Math.random() * 10) + "px";

    whdSection.appendChild(el);

    setTimeout(() => el.remove(), 6500);
  }

  function spawnNote() {
    const el = document.createElement("div");
    el.className = "whd-note";

    const notes = ["♪", "♫", "♬"];
    el.innerHTML = notes[Math.floor(Math.random() * notes.length)];

    el.style.left = (gifArea.offsetLeft + 80 + Math.random() * 200) + "px";
    el.style.bottom = "40px";

    whdSection.appendChild(el);
    setTimeout(() => el.remove(), 6500);
  }

  setInterval(spawnHeart, 1100);
  setInterval(spawnNote, 1700);


  /* ---------------------------------------------------
       4. SPOTLIGHT THAT FOLLOWS MOUSE
  --------------------------------------------------- */

  const sectionRect = whdSection.getBoundingClientRect();

  whdSection.addEventListener("mousemove", (e) => {
    const x = (e.clientX - sectionRect.left) / sectionRect.width * 100;
    const y = (e.clientY - sectionRect.top) / sectionRect.height * 100;

    whdSection.style.setProperty("--spot-x", x + "%");
    whdSection.style.setProperty("--spot-y", y + "%");
  });

  // fallback idle motion
  let idle = 0;
  setInterval(() => {
    idle += 0.5;
    whdSection.style.setProperty("--spot-x", (80 + Math.sin(idle) * 12) + "%");
    whdSection.style.setProperty("--spot-y", (30 + Math.cos(idle) * 6) + "%");
  }, 100);


});

// Map Impact Section

document.addEventListener("DOMContentLoaded", () => {

  const dots = document.querySelectorAll(".map-dot");
  const title = document.getElementById("impact-title");
  const desc = document.getElementById("impact-desc");

  const defaultTitle = "Bonsai Hearts Foundation";
  const defaultDesc = `
    We work across India to promote heart health, educate children & families,
    and run on-ground medical awareness campaigns.
    <br><br>
    Click on a red dot to view the campaign details.
  `;

  /* -------------------------------------------
     Load default details with slide-in animation
  ------------------------------------------- */
  function loadDefaultPanel() {
    title.innerHTML = defaultTitle;
    desc.innerHTML = defaultDesc;

    // animate
    setTimeout(() => {
      title.classList.add("slide-in");
      desc.classList.add("slide-in");
    }, 30);
  }

  loadDefaultPanel();


  /* -------------------------------------------
     Click → update panel with animation
  ------------------------------------------- */
  dots.forEach(dot => {
    dot.addEventListener("click", () => {

      // remove active from others
      dots.forEach(d => d.classList.remove("active"));
      dot.classList.add("active");

      // reset animation
      title.classList.remove("slide-in");
      desc.classList.remove("slide-in");

      setTimeout(() => {
        title.textContent = dot.dataset.campaign;
        desc.textContent = dot.dataset.content;

        title.classList.add("slide-in");
        desc.classList.add("slide-in");
      }, 10);
    });
  });
// MOBILE NAV TOGGLE
const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");

navToggle.addEventListener("click", () => {
  document.body.classList.toggle("nav-open");
});

// Close menu when clicking a link
mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
  });
});



  /* -------------------------------------------
     Filters → show/hide dots depending on type
  ------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {

      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const type = btn.dataset.filter;

      dots.forEach(dot => {
        if (type === "all" || dot.dataset.type === type) {
          dot.classList.remove("hidden");
        } else {
          dot.classList.add("hidden");
        }
      });

      // reset right panel on filter change
      loadDefaultPanel();
    });
  });

});





// ---------------------------------------
// LANGUAGE TOGGLE (EN <-> BN)
// ---------------------------------------
const languageToggle = document.getElementById("languageToggle");

// The translation dictionary
const i18n = {
    en: {
         nav_brand: "Bonsai Hearts Foundation",
    logo_sub: "Here we grow hope where fear once lived.",
    nav_home: "Home",
    nav_about: "About",
    nav_programs: "Programs",
    nav_team: "Team",
    nav_blog: "Blog",
    nav_stories: "Stories",
    nav_contact: "Contact",
    nav_volunteer: "Volunteer",
    nav_donate: "Join US",

    hero_eyebrow: "Bonsai Hearts Foundation🌱",
    hero_title: "Growing Resilience, One Tiny Heart at a Time❤️",
    hero_sub:
      "We support children born with heart and lung conditions through awareness, emotional care, and a community that never lets them feel alone.",
    hero_join: "Join our mission",
    hero_learn: "Learn more",
    hero_tag_nonprofit: "Non-profit",
    hero_tag_lives: "1000+ lives touched",
    hero_tag_partners: "6 medical partners",
    hero_badge:
      "Families feel more hopeful after 3 months of support.",

    about_since: "Since 2021",
    about_header: "About us",
    about_title:
      "We stand beside every child whose heartbeat needs extra care.",
    about_p1:
      "Our team works with doctors, families and volunteers to make sure every child born with a heart or lung condition gets the confidence, knowledge and emotional support they deserve.",
    about_p2:
      "Through camps, education and community circles, we help parents breathe easier and children grow into their own strength.",
    about_li1: "Free awareness sessions in hospitals, schools and communities.",
    about_li2:
      "Support circles where parents can share fears, questions and victories.",
    about_li3:
      "Special programs to rebuild confidence through play, art and movement.",
    about_tag:
      "92% Families feel more hopeful after 3 months of support.",

    marquee_join: "JOIN US NOW",
    marquee_bonsai: "BONSAI HEART FOUNDATION",

    impact_header: "Impact",
    impact_title: "Small hearts. Big courage. Real numbers.",
    impact_sub:
      "Every number here is a story of a child, a parent or a volunteer whose life changed even a little bit.",
    impact_lives: "Lives touched",
    impact_volunteers: "Volunteers",
    impact_partners: "Medical partners",
    impact_events: "Awareness events",

    programs_header: "Programs",
    programs_title:
      "What we do for little hearts and big feelings.",
    programs_sub:
      "Our programs are designed with pediatric experts so that care feels less like 'treatment' and more like growing up — just with extra love.",

    pg_heart_header: "TOP 3 HEART PROGRAMS (Congenital Heart Conditions)",
    pg_heart_1: "HeartStrong Kids",
    pg_heart_1_desc:
      "Heart-health and confidence-building program with safe physical activity, yoga, and awareness.",
    pg_heart_2: "Heart to Heart",
    pg_heart_2_desc:
      "A parent–child program focused on trust, emotional recovery, and understanding the child’s condition.",
    pg_heart_3: "Braveheart Buddies",
    pg_heart_3_desc:
      "A peer support system where older CHD survivors mentor younger children.",

    pg_lung_header: "TOP 3 LUNG PROGRAMS (Congenital Lung & Airway Conditions)",
    pg_lung_1: "Breathe Free",
    pg_lung_1_desc:
      "Breathing exercises, lung education, and parent guidance.",
    pg_lung_2: "Little Lungs Lab",
    pg_lung_2_desc:
      "Interactive workshops that teach children how lungs work.",
    pg_lung_3: "Calm Breath Camp",
    pg_lung_3_desc:
      "Mindfulness-based breathing and relaxation sessions.",

    pg_mental_header: "TOP 3 MENTAL HEALTH & RESILIENCE PROGRAMS",
    pg_mental_1: "Fear to Freedom",
    pg_mental_1_desc:
      "A transformation program helping children overcome fear through guided challenges.",
    pg_mental_2: "Mindful Hearts",
    pg_mental_2_desc:
      "Meditation, mindfulness, and emotional wellness sessions.",
    pg_mental_3: "Heart of Courage Lab",
    pg_mental_3_desc:
      "A structured emotional-strength curriculum with storytelling and leadership exercises.",

    pg_outdoor_header: "TOP 3 OUTDOOR & CONFIDENCE PROGRAMS",
    pg_outdoor_1: "Heart to Hills",
    pg_outdoor_1_desc:
      "Doctor-approved gentle treks and nature walks.",
    pg_outdoor_2: "Roots and Resilience",
    pg_outdoor_2_desc:
      "Nature-based activities that build grounding and confidence.",
    pg_outdoor_3: "Summit Within",
    pg_outdoor_3_desc:
      "A symbolic mini-trek where children conquer small summits.",

    pg_parent_header: "TOP 3 PARENT & COMMUNITY SUPPORT PROGRAMS",
    pg_parent_1: "Parent Heart Circle",
    pg_parent_1_desc:
      "Support circles for caregivers coping with diagnosis and healing.",
    pg_parent_2: "Safe Steps Initiative",
    pg_parent_2_desc:
      "Guidance on safe activities and encouraging play.",
    pg_parent_3: "Community Heartlines",
    pg_parent_3_desc:
      "Awareness programs breaking myths about heart & lung conditions.",

    pg_edu_header: "TOP 3 EDUCATION & HOSPITAL PROGRAMS",
    pg_edu_1: "The Heart Classroom",
    pg_edu_1_desc:
      "School-based curriculum on heart health and resilience.",
    pg_edu_2: "Pulse Points Program",
    pg_edu_2_desc:
      "Hospital orientation for newly diagnosed families.",
    pg_edu_3: "Growing Through Limits",
    pg_edu_3_desc:
      "A resilience curriculum inspired by the Bonsai metaphor.",

    team_header: "Dream Team",
    team_title: "The Hearts Behind the Mission.",
    team_sub:
      "Doctors, educators, designers and parents — all working together so every child feels safe and supported.",

    blog_header: "Blog",
    blog_title: "Learn More about Little Hearts & Everyday Care❤️",
    blog_sub:
      "Practical guides, gentle reminders and expert conversations for families and volunteers.",
    blog_read: "Read article",

    blog1_title:
      "10 questions to ask your doctor after diagnosis.",
    blog1_excerpt:
      "A simple checklist to help you feel less overwhelmed.",
    blog2_title:
      "How to talk to your child about their heart condition.",
    blog2_excerpt:
      "Gentle language that balances honesty with hope.",
    blog3_title:
      "Being present without fixing everything.",
    blog3_excerpt:
      "A guide for volunteers to support families calmly.",
    blog4_title:
      "Tiny routines that help fragile hearts feel stronger.",
    blog4_excerpt:
      "Small steps that support healing and confidence.",
    blog5_title:
      "Why no parent should go through this alone.",
    blog5_excerpt:
      "The power of support circles.",
    blog6_title:
      "A cardiologist answers your top 5 fears.",
    blog6_excerpt:
      "Doctors answer common worries from parents.",

    stories_header: "Stories",
    stories_title: "Hope, one heartbeat at a time.",
    stories_sub:
      "Stories from children, parents and doctors about resilience.",

    story1_title:
      "After the camp, my son finally ran without checking his chest.",
    story1_excerpt:
      "How play and support changed Rohan’s home life.",
    story2_title:
      "Why play is medicine for recovering hearts.",
    story2_excerpt:
      "A doctor explains the healing power of play.",
    story3_title:
      "I came to help. The kids helped me back.",
    story3_excerpt:
      "A volunteer shares her journey.",

    footprint_header: "Global footprint",
    footprint_title:
      "Growing tiny forests of hope around the world.",
    footprint_projects: "Projects",
    footprint_locations: "Locations",
    footprint_years: "Years",
    footprint_countries: "Countries",

    video_header: "Watch",
    video_title: "See how tiny hearts grow braver together.",
    video_sub:
    "A short film from our camps, family circles and hospital visits — showing what courage looks like in everyday moments.",


    cta_title: "Help a child breathe easier this month.",
    cta_sub:
      "Your support funds awareness camps, family circles and courageous moments.",
    cta_button: "Join Now",
    cta_alt: "Or become a volunteer instead →",

    footer_hello: "Bonsai Heart Foundation",
    footer_line1: "Born From a Journey of Courage.",
    footer_office: "Office",
    footer_links: "Links",
    footer_home: "Home",
    footer_team: "Our Team",
    footer_about: "About Us",
    footer_programs: "Programs",
    footer_contact: "Contacts",
    footer_get_touch: "Get in touch",
    footer_rights:
      "© 2025 Bonsai Hearts Foundation. All rights reserved.",
    footer_built: "Built with a lot of ❤️ for little hearts."
    },

    bn: {
    // NAV
    nav_home: "হোম",
    nav_about: "আমাদের সম্পর্কে",
    nav_programs: "প্রোগ্রাম",
    nav_team: "দল",
    nav_blog: "ব্লগ",
    nav_stories: "গল্পসমূহ",
    nav_contact: "যোগাযোগ",

    nav_volunteer: "স্বেচ্ছাসেবক",
    nav_donate: "দান করুন",

    // HERO
    hero_eyebrow: "হ্যালো",
    hero_title: "ছোট্ট হৃদয়ে সাহসের নতুন গল্প তৈরির যাত্রা।",
    hero_sub: "হৃদয় ও ফুসফুসজনিত অসুবিধা নিয়ে জন্মানো শিশুদের সচেতনতা, মানসিক যত্ন এবং ভালোবাসায় ভরা একটি কমিউনিটির মাধ্যমে আমরা সহায়তা করি।",
    hero_join: "আমাদের মিশনে যুক্ত হন",
    hero_learn: "আরও জানুন",
    hero_tag_nonprofit: "অলাভজনক",
    hero_tag_lives: "১০০০+ জীবনে স্পর্শ",
    hero_tag_partners: "৬ জন মেডিকেল পার্টনার",

    // ABOUT SECTION
    about_since: "২০১২১ সাল থেকে",
    about_title: "যে শিশুদের হৃদয়ের বাড়তি যত্ন দরকার – আমরা তাদের পাশে থাকি।",
    about_p1: "ডাক্তার, পরিবার ও স্বেচ্ছাসেবকদের সঙ্গে কাজ করে আমরা নিশ্চিত করি যে প্রতিটি শিশু আত্মবিশ্বাস, জ্ঞান এবং মানসিক সহায়তা পায়।",
    about_p2: "ক্যাম্প, সাপোর্ট সার্কেল ও শিক্ষা কার্যক্রমের মাধ্যমে আমরা পরিবারকে শক্ত করে দাঁড়াতে সাহায্য করি।",
    about_li1: "হাসপাতাল, স্কুল ও কমিউনিটিতে বিনামূল্যে সচেতনতা সেশন।",
    about_li2: "অভিভাবকদের জন্য অভিজ্ঞতা ও প্রশ্ন শেয়ারের নিরাপদ স্থান।",
    about_li3: "খেলা, আর্ট ও নড়াচড়ার মাধ্যমে আত্মবিশ্বাস গড়ে তোলার বিশেষ প্রোগ্রাম।",
    about_tag: "৩টি শহরের শিশু হৃদরোগ ও ফুসফুস বিশেষজ্ঞদের সাথে পার্টনারশিপ।",

    // MARQUEE
    marquee_join: "এখনই যুক্ত হন",
    marquee_bonsai: "বনসাই হার্টস ফাউন্ডেশন",

    // IMPACT
    impact_header: "প্রভাব",
    impact_title: "ছোট হৃদয়। বড় সাহস। সত্যিকারের সংখ্যা।",
    impact_p: "প্রতিটি সংখ্যা একটি গল্প — একজন শিশু, একজন অভিভাবক বা একজন স্বেচ্ছাসেবকের যাত্রা।",
    impact_lives: "ছোঁয়া হয়েছে",
    impact_volunteers: "স্বেচ্ছাসেবক",
    impact_partners: "মেডিকেল পার্টনার",
    impact_events: "সচেতনতা ইভেন্ট",

    impact_lives_note: "ইভেন্ট ও প্রোগ্রামের মাধ্যমে পরিবার ও শিশুদের কাছে পৌঁছানো হয়েছে।",
    impact_volunteers_note: "অনলাইন ও অন-গ্রাউন্ডে কাজ করা স্বেচ্ছাসেবক।",
    impact_partners_note: "হাসপাতাল ও ক্লিনিক যারা আমাদের দ্রুত শিশুদের কাছে পৌঁছাতে সাহায্য করে।",
    impact_events_note: "গত ১২ মাসে অনুষ্ঠিত ওয়ার্কশপ, ক্যাম্প ও সার্কেল।",

    // PROGRAM SECTION
    programs_header: "প্রোগ্রাম",
    programs_title: "ছোট্ট হৃদয় ও বড় অনুভূতির জন্য আমরা যা করি।",
    programs_sub: "শিশু বিশেষজ্ঞদের সহযোগিতায় তৈরি প্রোগ্রাম যা চিকিৎসা নয়—শৈশবকে আরও সহজ ও আনন্দময় করে তোলে।",

    // Category Titles
    cat_heart: "❤️ সেরা ৩টি হার্ট প্রোগ্রাম (জন্মগত হৃদরোগ)",
    cat_lung: "🌬 সেরা ৩টি ফুসফুস প্রোগ্রাম",
    cat_mh: "🧠 সেরা ৩টি মানসিক স্বাস্থ্য ও রেজিলিয়েন্স প্রোগ্রাম",
    cat_outdoor: "🌱 সেরা ৩টি আউটডোর ও আত্মবিশ্বাস প্রোগ্রাম",
    cat_parent: "🤝 সেরা ৩টি প্যারেন্ট ও কমিউনিটি সাপোর্ট প্রোগ্রাম",
    cat_edu: "🎓 সেরা ৩টি শিক্ষা ও হাসপাতাল প্রোগ্রাম",

    // HEART PROGRAMS
    p_h1: "হার্টস্ট্রং কিডস",
    p_h1_desc: "নিরাপদ শারীরিক কার্যকলাপ, যোগ ও সচেতনতাকে একত্রে আনা আপনার ফ্ল্যাগশিপ হার্ট-হেলথ প্রোগ্রাম।",

    p_h2: "হার্ট টু হার্ট",
    p_h2_desc: "অভিভাবক–শিশু প্রোগ্রাম যা আত্মবিশ্বাস, বোঝাপড়া ও আবেগ সামলাতে সাহায্য করে।",

    p_h3: "ব্রেভহার্ট বাডিজ",
    p_h3_desc: "যেখানে বড় CHD সারভাইভাররা ছোট শিশুদের মেন্টর করে আত্মবিশ্বাস তৈরি করে।",

    // LUNG PROGRAMS
    p_l1: "ব্রিদ ফ্রি",
    p_l1_desc: "নিঃশ্বাসের ব্যায়াম, ফুসফুসের শিক্ষা এবং অভিভাবক গাইডেন্স নিয়ে আপনার স্বাক্ষর প্রোগ্রাম।",

    p_l2: "লিটল লাংস ল্যাব",
    p_l2_desc: "ইন্টার‌্যাকটিভ সেশন যেখানে শিশুরা জানতে পারে ফুসফুস কীভাবে কাজ করে।",

    p_l3: "কাম ব্রেথ ক্যাম্প",
    p_l3_desc: "শ্বাস-প্রশ্বাস কেন্দ্রিক মননশীলতা সেশন যা ফুসফুস সমস্যায় ভোগা শিশুদের শান্ত করে।",

    // MENTAL HEALTH PROGRAMS
    p_m1: "ফিয়ার টু ফ্রিডম",
    p_m1_desc: "আপনার নিজের যাত্রা থেকে অনুপ্রাণিত শিশুদের ভয় কাটাতে সাহায্য করার গাইডেড চ্যালেঞ্জ প্রোগ্রাম।",

    p_m2: "মাইন্ডফুল হার্টস",
    p_m2_desc: "ধ্যান, মননশীলতা ও আবেগগত শক্তি গড়ার সেশন।",

    p_m3: "হার্ট অব কারেজ ল্যাব",
    p_m3_desc: "গল্প, ক্রিয়েটিভিটি ও নেতৃত্ব কার্যক্রমে তৈরি একটি আবেগ-শক্তি কারিকুলাম।",

    // OUTDOOR PROGRAMS
    p_o1: "হার্ট টু হিলস",
    p_o1_desc: "ডাক্তারের অনুমোদিত নিরাপদ ট্রেক ও প্রকৃতি ভ্রমণ যা শিশুদের শারীরিক আত্মবিশ্বাস ফিরিয়ে আনে।",

    p_o2: "রুটস অ্যান্ড রেজিলিয়েন্স",
    p_o2_desc: "গ্রাউন্ডিং, হাঁটা ও ছোট সফলতার মাধ্যমে আত্মবিশ্বাস তৈরি।",

    p_o3: "দ্য সামিট উইদিন",
    p_o3_desc: "ছোট ‘শিখর জয়’ করার প্রতীকী অভিজ্ঞতা যা ভেতরের শক্তি বাড়ায়।",

    // PARENT SUPPORT PROGRAMS
    p_p1: "প্যারেন্ট হার্ট সার্কেল",
    p_p1_desc: "অভিভাবকদের জন্য নিরাপদ সাপোর্ট গ্রুপ যেখানে ভয়, বোঝাপড়া ও আত্মবিশ্বাস গড়ে ওঠে।",

    p_p2: "সেফ স্টেপস ইনিশিয়েটিভ",
    p_p2_desc: "শিশুকে নিরাপদ রেখে আনন্দময় খেলা ও দৈনন্দিন কাজ শেখানোর গাইড।",

    p_p3: "কমিউনিটি হার্টলাইনস",
    p_p3_desc: "স্কুল, ক্লাব ও স্থানীয় কমিউনিটিতে সচেতনতা ও ভুল ধারণা ভাঙার প্রোগ্রাম।",

    // EDUCATION PROGRAMS
    p_e1: "দ্য হার্ট ক্লাসরুম",
    p_e1_desc: "স্কুলভিত্তিক হার্ট-লাং স্বাস্থ্য, রেজিলিয়েন্স ও অন্তর্ভুক্তির শিক্ষা।",

    p_e2: "পালস পয়েন্টস প্রোগ্রাম",
    p_e2_desc: "হাসপাতালে নতুন ডায়াগনোসিস পাওয়া অভিভাবকদের জন্য আবেগিক ও ব্যবহারিক গাইডেন্স।",

    p_e3: "গ্রোইং থ্রু লিমিটস",
    p_e3_desc: "বনসাই দর্শন থেকে অনুপ্রাণিত সীমাবদ্ধতা থেকেও শক্তি গড়ে তোলার পাঠ।",

    // TEAM
    team_header: "দল",
    team_title: "এই মিশনের পেছনের হৃদয়গুলো।",
    team_sub: "ডাক্তার, শিক্ষাবিদ, ডিজাইনার, অভিভাবক — সকলেই শিশুদের পাশে থাকার জন্য একত্র।",

    // STORIES
    stories_header: "গল্পসমূহ",
    stories_title: "আশা — একেকটি হৃদয়ের গল্প।",
    stories_sub: "শিশু, অভিভাবক ও ডাক্তারদের বাস্তব গল্প যা আমাদের কেন কাজ করি তা মনে করিয়ে দেয়।",

    // BLOG
    blog_header: "ব্লগ",
    blog_title: "হৃদয়ের যত্ন ও দৈনন্দিন সুস্থতার সহজ পথ।",
    blog_sub: "অভিভাবক, স্বেচ্ছাসেবক ও সমর্থকদের জন্য ব্যবহারিক গাইড।",

    // FOOTPRINT
    footprint_header: "গ্লোবাল উপস্থিতি",
    footprint_title: "বিশ্বের বিভিন্ন প্রান্তে ছোট্ট আশার বন তৈরি করছি।",

    footprint_projects: "প্রকল্প",
    footprint_locations: "অবস্থান",
    footprint_years: "বছর",
    footprint_countries: "দেশ",

    //VIDEO
    video_header: "ভিডিও",
    video_title: "দেখুন কীভাবে ছোট্ট হৃদয়গুলো আরও সাহসী হয়ে ওঠে।",
    video_sub:
    "ক্যাম্প, পরিবার সার্কেল ও হাসপাতাল ভিজিট থেকে নেওয়া কিছু মুহূর্ত — যেখানে প্রতিদিনের ছোট সাহসগুলো ধরা আছে।",


    // CTA
    cta_title: "এই মাসে একজন শিশুকে একটু সহজে শ্বাস নিতে সাহায্য করুন।",
    cta_sub: "আপনার সহায়তা সচেতনতা ক্যাম্প, পরিবার সার্কেল এবং সাহস জাগানো ক্ষুদ্র মুহূর্তগুলোকে সম্ভব করে।",
    cta_button: "এখনই দান করুন",
    cta_alt: "অথবা স্বেচ্ছাসেবক হিসেবে যুক্ত হোন →",

    // FOOTER
    footer_hello: "হ্যালো",
    footer_office: "অফিস",
    footer_links: "লিঙ্ক",
    footer_get_touch: "যোগাযোগ করুন",

    footer_line1: "আমরা সবসময় একটি বার্তার দূরত্বে আছি।",
    footer_home: "হোম",
    footer_team: "আমাদের দল",
    footer_about: "আমাদের সম্পর্কে",
    footer_programs: "প্রোগ্রাম",
    footer_contact: "যোগাযোগ",

    footer_rights: "© ২০২৫ বনসাই হার্টস ফাউন্ডেশন। সর্বস্বত্ব সংরক্ষিত।",
    footer_built: "ছোট্ট হৃদয়ের জন্য ভালোবাসা দিয়ে তৈরি।"
}

};

let currentLang = "en";

// Update all text elements
function applyLanguage() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
    });
}

// Toggle button
languageToggle.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "bn" : "en";
    applyLanguage();
});

// Initial load
applyLanguage();

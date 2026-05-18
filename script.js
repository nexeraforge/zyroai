// ZYRO. AI Web Agency - Interactive Experience Engine

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initial Page Loader Reveal
  initPageLoader();

  // 2. Custom Cursor Trail
  initCustomCursor();

  // 3. Lenis Smooth Scroll Setup
  const lenis = initSmoothScroll();

  // 4. GSAP & ScrollTrigger Scroll Animations
  initScrollAnimations();

  // 5. Magnetic Hover Interactions
  initMagneticButtons();

  // 6. Interactive AI Dashboard Simulator
  initAIDashboardSimulator();

  // 7. Workflow Timeline Glowing Line Beam
  initWorkflowTimeline();

  // 8. Bento Case Study Grid Hover Enhancements
  initBentoInteractions();

  // 9. Pricing Toggler (Single-Project Flat Rates vs Monthly Retainers)
  initPricingToggler();

  // 10. Simulated Booking Calendar Integration
  initBookingCalendar();

  // 11. FAQ Accordion Mechanics
  initFAQAccordion();

  // 12. Floating CTA Particles
  initCTAParticles();
});

/* ==========================================================================
   1. Initial Page Loader Reveal
   ========================================================================== */
function initPageLoader() {
  const loader = document.getElementById("page-loader");
  const progressFill = document.getElementById("loader-progress-fill");
  const percentText = document.getElementById("loader-percent");

  if (!loader || !progressFill || !percentText) return;

  let progress = 0;
  const duration = 1200; // ms
  const intervalTime = 30;
  const increment = 100 / (duration / intervalTime);

  const timer = setInterval(() => {
    progress += increment;
    if (progress >= 100) {
      progress = 100;
      clearInterval(timer);
      
      progressFill.style.width = "100%";
      percentText.innerText = "100%";

      // Fade out screen
      setTimeout(() => {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
          onComplete: () => {
            loader.style.display = "none";
            // Trigger Hero animations once loader finishes
            triggerHeroEntrance();
          }
        });
      }, 200);
    } else {
      progressFill.style.width = `${Math.floor(progress)}%`;
      percentText.innerText = `${Math.floor(progress)}%`;
    }
  }, intervalTime);
}

function triggerHeroEntrance() {
  // Let GSAP take care of animating the hero section text and mockups
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

  tl.to(".hero-title-reveal", {
    y: 0,
    opacity: 1,
    duration: 1.2,
    stagger: 0.15
  })
  .to(".hero-sub-reveal", {
    y: 0,
    opacity: 1,
    duration: 0.8
  }, "-=0.8")
  .to(".hero-cta-reveal", {
    scale: 1,
    opacity: 1,
    duration: 0.6,
    stagger: 0.1
  }, "-=0.6")
  .to(".hero-mockup-reveal", {
    x: 0,
    scale: 1,
    opacity: 1,
    duration: 1.2,
    ease: "elastic.out(1, 0.8)"
  }, "-=0.6");
}

/* ==========================================================================
   2. Custom Cursor Trail System
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById("custom-cursor");
  const trail = document.getElementById("custom-cursor-trail");

  if (!cursor || !trail) return;

  let cursorX = 0, cursorY = 0;
  let trailX = 0, trailY = 0;

  window.addEventListener("mousemove", (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    
    // Quick reposition for internal pointer dot
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
  });

  // Smooth trail circle physics
  function animateTrail() {
    let dx = cursorX - trailX;
    let dy = cursorY - trailY;
    
    // Linear interpolation
    trailX += dx * 0.12;
    trailY += dy * 0.12;
    
    trail.style.left = `${trailX}px`;
    trail.style.top = `${trailY}px`;
    
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  // Hover triggers for links/buttons
  const hoverables = document.querySelectorAll("a, button, [role='button'], .hover-trigger");
  hoverables.forEach(item => {
    item.addEventListener("mouseenter", () => {
      document.body.classList.add("cursor-hover");
    });
    item.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-hover");
    });
  });
}

/* ==========================================================================
   3. Lenis Smooth Scroll Setup
   ========================================================================== */
function initSmoothScroll() {
  if (typeof Lenis === 'undefined') return null;

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Linear - Apple ease-out
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Link GSAP to Lenis Scroll Trigger
  if (typeof ScrollTrigger !== 'undefined') {
    lenis.on('scroll', ScrollTrigger.update);
  }

  // Smooth scroll to anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        lenis.scrollTo(target, {
          offset: -80, // Header height offset
          immediate: false,
          duration: 1.2
        });
      }
    });
  });

  return lenis;
}

/* ==========================================================================
   4. GSAP & ScrollTrigger Scroll Animations
   ========================================================================== */
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  // Register ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // Reveal effect on sections
  const sections = document.querySelectorAll(".reveal-section");
  sections.forEach(sec => {
    gsap.from(sec, {
      scrollTrigger: {
        trigger: sec,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power2.out"
    });
  });

  // Stagger animate list items or card grids on entry
  const staggerContainers = document.querySelectorAll(".stagger-grid-trigger");
  staggerContainers.forEach(container => {
    const items = container.querySelectorAll(".stagger-item");
    gsap.from(items, {
      scrollTrigger: {
        trigger: container,
        start: "top 75%"
      },
      opacity: 0,
      y: 30,
      scale: 0.96,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out"
    });
  });

  // Pinning or parallax movement on mesh background blobs
  gsap.to(".mesh-orb-1", {
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.5
    },
    y: 350,
    x: 100
  });

  gsap.to(".mesh-orb-2", {
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.8
    },
    y: -300,
    x: -120
  });

  gsap.to(".mesh-orb-3", {
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 1.2
    },
    y: -250,
    x: 80
  });
}

/* ==========================================================================
   5. Magnetic Hover Interactions
   ========================================================================== */
function initMagneticButtons() {
  const magnets = document.querySelectorAll(".magnetic-btn");
  
  magnets.forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const btnX = rect.left + rect.width / 2;
      const btnY = rect.top + rect.height / 2;
      
      const mouseX = e.clientX;
      const mouseY = e.clientY;
      
      // Calculate distance offsets
      const distanceX = mouseX - btnX;
      const distanceY = mouseY - btnY;
      
      // Magnetic pull scaling factor (pull strength)
      const pullStrength = 0.35; 
      
      gsap.to(btn, {
        x: distanceX * pullStrength,
        y: distanceY * pullStrength,
        duration: 0.3,
        ease: "power2.out"
      });

      // Shift text/icon slightly inside button too
      const innerText = btn.querySelector(".btn-text");
      if (innerText) {
        gsap.to(innerText, {
          x: distanceX * (pullStrength * 0.5),
          y: distanceY * (pullStrength * 0.5),
          duration: 0.3,
          ease: "power2.out"
        });
      }
    });

    btn.addEventListener("mouseleave", () => {
      // Return back to center
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1.1, 0.6)"
      });

      const innerText = btn.querySelector(".btn-text");
      if (innerText) {
        gsap.to(innerText, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: "elastic.out(1.1, 0.6)"
        });
      }
    });
  });
}

/* ==========================================================================
   6. Interactive AI Dashboard Simulator
   ========================================================================== */
function initAIDashboardSimulator() {
  const prompts = [
    {
      id: "prompt-saas",
      command: "/generate landing-page theme:light --dashboard --seo-optimized",
      title: "SaaS Dashboard Preview",
      generateLayout: () => `
        <div class="h-full flex flex-col font-sans text-[10px] wireframe-element">
          <!-- Mockup Header -->
          <div class="border-b border-black/[0.04] px-3 py-2 flex items-center justify-between bg-white/80 backdrop-blur-md">
            <div class="flex items-center gap-1.5">
              <div class="w-2.5 h-2.5 rounded-full bg-[#6367FF]"></div>
              <span class="font-semibold text-black font-display tracking-tight text-[10px]">AETHER.</span>
            </div>
            <div class="flex items-center gap-2 text-black/50 text-[8px] font-medium">
              <span>Overview</span>
              <span>Analytics</span>
              <span>Billing</span>
            </div>
            <div class="bg-black text-white px-2 py-0.5 rounded-full text-[8px] font-medium">Pro</div>
          </div>
          <!-- Main Area -->
          <div class="flex-1 p-3 grid grid-cols-3 gap-2 bg-slate-50/50">
            <!-- Sidebar panel -->
            <div class="bg-white rounded-lg p-2 border border-black/[0.03] shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col justify-between">
              <div class="flex flex-col gap-1.5">
                <div class="h-2 w-10 bg-slate-100 rounded-sm"></div>
                <div class="h-4 w-full bg-slate-50 border border-slate-100 rounded-md"></div>
                <div class="h-4 w-full bg-slate-50 border border-slate-100 rounded-md"></div>
              </div>
              <div class="h-3 w-full bg-[#6367FF]/10 rounded-md flex items-center justify-center text-[7px] text-[#6367FF] font-semibold">Active Tier</div>
            </div>
            <!-- Center stats & Chart -->
            <div class="col-span-2 flex flex-col gap-2">
              <div class="grid grid-cols-2 gap-2">
                <div class="bg-white rounded-lg p-2 border border-black/[0.03] shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col gap-1">
                  <span class="text-black/40 text-[7px] font-medium">Conversion Rate</span>
                  <span class="text-xs font-bold text-black font-display">+3.24%</span>
                  <div class="w-full h-1 bg-emerald-500/10 rounded-full overflow-hidden">
                    <div class="h-full bg-emerald-500 w-3/4 rounded-full"></div>
                  </div>
                </div>
                <div class="bg-white rounded-lg p-2 border border-black/[0.03] shadow-[0_2px_8px_rgba(0,0,0,0.01)] flex flex-col gap-1">
                  <span class="text-black/40 text-[7px] font-medium">Active Users</span>
                  <span class="text-xs font-bold text-black font-display">12,482</span>
                  <div class="w-full h-1 bg-[#6367FF]/10 rounded-full overflow-hidden">
                    <div class="h-full bg-[#6367FF] w-[88%] rounded-full"></div>
                  </div>
                </div>
              </div>
              <!-- Simulated graph -->
              <div class="flex-1 bg-white rounded-lg border border-black/[0.03] shadow-[0_2px_8px_rgba(0,0,0,0.01)] p-2 flex flex-col justify-between">
                <div class="flex items-center justify-between text-[7px] font-medium text-black/50">
                  <span>Growth Velocity</span>
                  <span class="text-emerald-500 font-bold">+18.5% QoQ</span>
                </div>
                <div class="flex-grow flex items-end gap-1.5 h-10 px-1 mt-1">
                  <div class="h-[20%] w-full bg-slate-100 rounded-sm"></div>
                  <div class="h-[40%] w-full bg-slate-150 rounded-sm"></div>
                  <div class="h-[30%] w-full bg-slate-100 rounded-sm"></div>
                  <div class="h-[65%] w-full bg-slate-200 rounded-sm"></div>
                  <div class="h-[55%] w-full bg-[#6367FF]/40 rounded-sm"></div>
                  <div class="h-[80%] w-full bg-[#6367FF]/70 rounded-sm"></div>
                  <div class="h-[95%] w-full bg-[#6367FF] rounded-sm"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "prompt-commerce",
      command: "/generate commerce-store theme:glass --isometric-products",
      title: "Holographic Brand Store",
      generateLayout: () => `
        <div class="h-full flex flex-col font-sans text-[10px] wireframe-element bg-slate-50/20">
          <!-- Glass Nav -->
          <div class="px-3 py-2 flex items-center justify-between bg-white/60 backdrop-blur-md border-b border-black/[0.03]">
            <span class="font-bold text-black tracking-widest text-[8px] font-display">ZYLA.</span>
            <div class="flex gap-2 text-black/50 text-[7px] font-semibold">
              <span>Collection</span>
              <span>Archives</span>
              <span>Cart (0)</span>
            </div>
          </div>
          <!-- Product Showcase Grid -->
          <div class="flex-1 p-3 flex flex-col gap-2">
            <div class="text-[9px] font-bold text-black font-display tracking-tight flex justify-between">
              <span>EXPLORE DROPS</span>
              <span class="text-[#6367FF] cursor-pointer">Filter [2]</span>
            </div>
            <div class="grid grid-cols-2 gap-2 flex-grow">
              <!-- Card 1 -->
              <div class="bg-white/80 rounded-xl border border-black/[0.04] p-1.5 flex flex-col justify-between shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
                <div class="bg-gradient-to-tr from-[#6367FF]/10 to-[#FFDBFD]/40 aspect-square rounded-lg flex items-center justify-center overflow-hidden relative group">
                  <div class="w-7 h-7 rounded-full bg-white/70 backdrop-blur-sm border border-black/[0.04] shadow-md flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <span class="text-[8px]">✨</span>
                  </div>
                </div>
                <div class="mt-1 flex flex-col">
                  <span class="text-[8px] font-semibold text-black">Aero Sphere-01</span>
                  <div class="flex justify-between items-center text-[7px] text-black/50 mt-0.5">
                    <span>Digital Sneaker</span>
                    <span class="font-semibold text-black">$240</span>
                  </div>
                </div>
              </div>
              <!-- Card 2 -->
              <div class="bg-white/80 rounded-xl border border-black/[0.04] p-1.5 flex flex-col justify-between shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
                <div class="bg-gradient-to-tr from-[#FFDBFD]/40 to-[#8494FF]/20 aspect-square rounded-lg flex items-center justify-center overflow-hidden relative group">
                  <div class="w-7 h-7 rounded-full bg-white/70 backdrop-blur-sm border border-black/[0.04] shadow-md flex items-center justify-center">
                    <span class="text-[8px]">🔋</span>
                  </div>
                </div>
                <div class="mt-1 flex flex-col">
                  <span class="text-[8px] font-semibold text-black">Ion Vessel Pro</span>
                  <div class="flex justify-between items-center text-[7px] text-black/50 mt-0.5">
                    <span>Branding Capsule</span>
                    <span class="font-semibold text-[#6367FF]">$180</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "prompt-app",
      command: "/generate web-app theme:minimal --kanban-flow --insights",
      title: "AI Kanban Organizer",
      generateLayout: () => `
        <div class="h-full flex flex-col font-sans text-[10px] wireframe-element bg-[#ffffff]">
          <!-- Sub nav -->
          <div class="border-b border-black/[0.03] px-3 py-2 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="font-display font-semibold text-black text-[9px]">WORKSPACE</span>
              <span class="text-[7px] bg-slate-100 text-slate-500 px-1 rounded-sm">V2.4</span>
            </div>
            <div class="flex gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span class="text-[7px] text-slate-400 font-semibold">Active Sync</span>
            </div>
          </div>
          <!-- Columns -->
          <div class="flex-grow p-3 grid grid-cols-3 gap-2 bg-slate-50/20">
            <!-- Col 1 -->
            <div class="flex flex-col gap-1.5">
              <div class="flex justify-between items-center px-1 font-semibold text-black/50 text-[7px]">
                <span>Backlog</span>
                <span class="text-black/80 font-bold bg-slate-100 px-1 rounded-sm">3</span>
              </div>
              <div class="bg-white rounded-lg p-2 border border-black/[0.04] shadow-[0_2px_6px_rgba(0,0,0,0.01)] flex flex-col gap-1">
                <span class="text-[7px] text-[#6367FF] font-semibold bg-[#6367FF]/5 self-start px-1 rounded-sm">UX Audit</span>
                <span class="text-[8px] font-semibold text-black leading-tight">Revamp dashboard workspace layout</span>
              </div>
              <div class="bg-white rounded-lg p-2 border border-black/[0.04] shadow-[0_2px_6px_rgba(0,0,0,0.01)] flex flex-col gap-1">
                <span class="text-[8px] font-semibold text-black leading-tight">Integrate checkout payment hooks</span>
              </div>
            </div>
            <!-- Col 2 -->
            <div class="flex flex-col gap-1.5">
              <div class="flex justify-between items-center px-1 font-semibold text-black/50 text-[7px]">
                <span>In Progress</span>
                <span class="text-black/80 font-bold bg-[#6367FF]/10 text-[#6367FF] px-1 rounded-sm">1</span>
              </div>
              <div class="bg-white rounded-lg p-2 border border-black/[0.04] shadow-[0_2px_6px_rgba(0,0,0,0.01)] flex flex-col gap-1 relative border-l-2 border-l-[#6367FF]">
                <span class="text-[7px] text-[#6367FF] font-semibold bg-[#6367FF]/5 self-start px-1 rounded-sm">GSAP Anim</span>
                <span class="text-[8px] font-semibold text-black leading-tight">Craft fluid elastic loading system</span>
                <div class="flex justify-between items-center mt-1 pt-1 border-t border-slate-50">
                  <div class="flex -space-x-1">
                    <div class="w-3.5 h-3.5 rounded-full border border-white bg-slate-200"></div>
                    <div class="w-3.5 h-3.5 rounded-full border border-white bg-slate-300"></div>
                  </div>
                  <span class="text-[6px] text-slate-400">Due 2h</span>
                </div>
              </div>
            </div>
            <!-- Col 3 -->
            <div class="flex flex-col gap-1.5">
              <div class="flex justify-between items-center px-1 font-semibold text-black/50 text-[7px]">
                <span>Completed</span>
                <span class="text-emerald-500 font-bold bg-emerald-500/10 px-1 rounded-sm">8</span>
              </div>
              <div class="bg-white rounded-lg p-2 border border-black/[0.04] shadow-[0_2px_6px_rgba(0,0,0,0.01)] opacity-70 flex flex-col gap-1">
                <span class="text-[8px] font-semibold text-black leading-tight line-through">Setup design architecture config</span>
                <span class="text-[6px] text-emerald-500 font-bold">✓ Verified</span>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ];

  let activeIndex = 0;
  let typingTimer = null;
  const terminalText = document.getElementById("terminal-typing-text");
  const generateBtn = document.getElementById("simulator-generate-btn");
  const previewScreen = document.getElementById("dashboard-screen-content");
  const progressBar = document.getElementById("simulator-progress-fill");
  const progressText = document.getElementById("simulator-progress-percent");
  const tabTitle = document.getElementById("simulator-tab-title");

  if (!terminalText || !previewScreen || !progressBar || !progressText) return;

  // Click triggers on Prompt options
  prompts.forEach((p, index) => {
    const el = document.getElementById(p.id);
    if (el) {
      el.addEventListener("click", () => {
        // Toggle selected state classes in HTML
        prompts.forEach(item => {
          const itemEl = document.getElementById(item.id);
          if (itemEl) {
            itemEl.classList.remove("border-[#6367FF]", "bg-white", "shadow-sm");
            itemEl.classList.add("border-black/[0.05]", "bg-black/[0.02]");
          }
        });
        
        el.classList.remove("border-black/[0.05]", "bg-black/[0.02]");
        el.classList.add("border-[#6367FF]", "bg-white", "shadow-sm");
        
        activeIndex = index;
        runGenerationCycle(prompts[activeIndex]);
      });
    }
  });

  // Manual bottom click trigger
  if (generateBtn) {
    generateBtn.addEventListener("click", () => {
      // Toggle to next
      activeIndex = (activeIndex + 1) % prompts.length;
      
      // Update UI tabs focus
      prompts.forEach((p, idx) => {
        const itemEl = document.getElementById(p.id);
        if (itemEl) {
          if (idx === activeIndex) {
            itemEl.classList.remove("border-black/[0.05]", "bg-black/[0.02]");
            itemEl.classList.add("border-[#6367FF]", "bg-white", "shadow-sm");
          } else {
            itemEl.classList.remove("border-[#6367FF]", "bg-white", "shadow-sm");
            itemEl.classList.add("border-black/[0.05]", "bg-black/[0.02]");
          }
        }
      });

      runGenerationCycle(prompts[activeIndex]);
    });
  }

  // Execute initial cycle
  runGenerationCycle(prompts[0]);

  // Main process simulation loop
  function runGenerationCycle(promptObj) {
    if (typingTimer) clearInterval(typingTimer);
    
    // Reset visual indicators
    terminalText.innerText = "";
    progressBar.style.width = "0%";
    progressText.innerText = "0%";
    previewScreen.style.opacity = "0.2";
    
    let charIndex = 0;
    const textToType = promptObj.command;
    
    // Simulated command line typing speed
    typingTimer = setInterval(() => {
      if (charIndex < textToType.length) {
        terminalText.innerText += textToType.charAt(charIndex);
        charIndex++;
      } else {
        clearInterval(typingTimer);
        // Start simulated compiler loader progress bar
        runLoadingProgress(promptObj);
      }
    }, 25);
  }

  function runLoadingProgress(promptObj) {
    let progress = 0;
    const loadTimer = setInterval(() => {
      progress += Math.floor(Math.random() * 12) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(loadTimer);
        
        progressBar.style.width = "100%";
        progressText.innerText = "100%";
        
        // Draw layout
        setTimeout(() => {
          tabTitle.innerText = promptObj.title;
          previewScreen.innerHTML = promptObj.generateLayout();
          previewScreen.style.opacity = "1";
          
          // Sound trigger or trigger bounce
          gsap.fromTo(previewScreen, { scale: 0.98 }, { scale: 1, duration: 0.4, ease: "back.out(2)" });
        }, 150);
      } else {
        progressBar.style.width = `${progress}%`;
        progressText.innerText = `${progress}%`;
      }
    }, 60);
  }
}

/* ==========================================================================
   7. Workflow Timeline Glowing Line Beam
   ========================================================================== */
function initWorkflowTimeline() {
  const steps = document.querySelectorAll(".timeline-step");
  const beam = document.getElementById("timeline-scroll-beam");

  if (!steps.length || !beam) return;

  // Connect visual ScrollTrigger sequence
  gsap.timeline({
    scrollTrigger: {
      trigger: "#workflow-timeline",
      start: "top 60%",
      end: "bottom 30%",
      scrub: true,
      onUpdate: (self) => {
        // Draw the glowing connector trail
        const scaleVal = self.progress;
        beam.style.transform = `scaleX(${scaleVal})`;
        
        // Calculate step boundaries dynamically
        const stepTriggerThresholds = [0.05, 0.28, 0.52, 0.76, 0.95];
        steps.forEach((step, idx) => {
          if (scaleVal >= stepTriggerThresholds[idx]) {
            step.classList.add("active");
            gsap.to(step.querySelector(".step-inner-card"), {
              borderColor: "rgba(99, 103, 255, 0.25)",
              y: -5,
              opacity: 1,
              duration: 0.4,
              overwrite: "auto"
            });
          } else {
            step.classList.remove("active");
            gsap.to(step.querySelector(".step-inner-card"), {
              borderColor: "rgba(0, 0, 0, 0.05)",
              y: 0,
              opacity: 0.7,
              duration: 0.4,
              overwrite: "auto"
            });
          }
        });
      }
    }
  });

  // Let steps click update scroll position
  steps.forEach((step, idx) => {
    step.addEventListener("click", () => {
      const scrollSec = document.getElementById("workflow-timeline");
      if (!scrollSec) return;
      
      // Calculate smooth anchor scroll based on step index
      const totalScroll = scrollSec.getBoundingClientRect().height;
      const targetScroll = window.scrollY + scrollSec.getBoundingClientRect().top + (totalScroll * (idx / steps.length)) - 100;
      
      window.scrollTo({
        top: targetScroll,
        behavior: "smooth"
      });
    });
  });
}

/* ==========================================================================
   8. Bento Case Study Grid Hover Enhancements
   ========================================================================== */
function initBentoInteractions() {
  const bentoCards = document.querySelectorAll(".bento-card");
  
  bentoCards.forEach(card => {
    // Add dynamic cursor coordinates tracker to cards for gradient border flow
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

/* ==========================================================================
   9. Pricing Toggler (Project Pricing vs Monthly Retention)
   ========================================================================== */
function initPricingToggler() {
  const checkbox = document.getElementById("pricing-toggle-checkbox");
  const plans = {
    starter: { price: document.getElementById("price-starter"), period: document.getElementById("period-starter"), valueProject: "$1,490", periodProject: "/Project", valueRetainer: "$990", periodRetainer: "/Month" },
    pro: { price: document.getElementById("price-pro"), period: document.getElementById("period-pro"), valueProject: "$3,490", periodProject: "/Project", valueRetainer: "$2,490", periodRetainer: "/Month" },
    enterprise: { price: document.getElementById("price-enterprise"), period: document.getElementById("period-enterprise"), valueProject: "Custom", periodProject: "", valueRetainer: "Custom", periodRetainer: "" }
  };

  if (!checkbox) return;

  checkbox.addEventListener("change", () => {
    const isRetainer = checkbox.checked;
    
    // Toggle active label styles in navigation switcher
    const pLabel = document.getElementById("label-project-rates");
    const rLabel = document.getElementById("label-monthly-retainers");
    
    if (isRetainer) {
      if (pLabel) pLabel.classList.remove("text-black", "font-bold");
      if (pLabel) pLabel.classList.add("text-slate-400");
      if (rLabel) rLabel.classList.remove("text-slate-400");
      if (rLabel) rLabel.classList.add("text-black", "font-bold");
    } else {
      if (rLabel) rLabel.classList.remove("text-black", "font-bold");
      if (rLabel) rLabel.classList.add("text-slate-400");
      if (pLabel) pLabel.classList.remove("text-slate-400");
      if (pLabel) pLabel.classList.add("text-black", "font-bold");
    }

    // Smooth counter updates using GSAP
    Object.keys(plans).forEach(planKey => {
      const plan = plans[planKey];
      if (!plan.price) return;
      
      const targetVal = isRetainer ? plan.valueRetainer : plan.valueProject;
      const targetPeriod = isRetainer ? plan.periodRetainer : plan.periodProject;

      // Animate text changes
      gsap.to(plan.price, {
        opacity: 0,
        y: -10,
        duration: 0.15,
        onComplete: () => {
          plan.price.innerText = targetVal;
          if (plan.period) plan.period.innerText = targetPeriod;
          
          gsap.to(plan.price, {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "back.out(1.5)"
          });
        }
      });
    });
  });
}

/* ==========================================================================
   10. Simulated Booking Calendar Integration
   ========================================================================== */
function initBookingCalendar() {
  const daysContainer = document.getElementById("calendar-days-grid");
  const activeMonthLabel = document.getElementById("calendar-month-year");
  const selectIndicator = document.getElementById("booking-selection-details");
  const bookingConfirmBtn = document.getElementById("submit-booking-btn");
  const slotsPanel = document.getElementById("calendar-slots-panel");
  const calendarSuccessBox = document.getElementById("calendar-success-screen");
  
  if (!daysContainer || !activeMonthLabel || !selectIndicator || !bookingConfirmBtn || !slotsPanel) return;

  // State Machine
  let selectedDate = null;
  let selectedTime = null;

  // Let's model June 2026
  const currentMonthIdx = 5; // June (0-indexed)
  const currentYear = 2026;
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  
  activeMonthLabel.innerText = `${monthNames[currentMonthIdx]} ${currentYear}`;

  // First day of June 2026 is Monday (index 1 in getDay terms if Sun=0, so Mon=1)
  // Let's generate 30 days
  const daysInMonth = 30;
  const startDayPadding = 1; // 1 padding element since June 1st is Monday

  // Render Padding Blocks
  for (let i = 0; i < startDayPadding; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "h-9 w-9";
    daysContainer.appendChild(emptyCell);
  }

  // Render Active Days
  for (let day = 1; day <= daysInMonth; day++) {
    const dayBtn = document.createElement("button");
    dayBtn.type = "button";
    dayBtn.className = "calendar-day-btn h-9 w-9 flex items-center justify-center rounded-full text-xs font-semibold border border-transparent text-slate-800 focus:outline-none";
    dayBtn.innerText = day;

    // Simulate disable weekend days (June 6, 7, 13, 14, 20, 21, 27, 28)
    const weekDay = (day + startDayPadding - 1) % 7; 
    const isWeekend = (weekDay === 0 || weekDay === 6); // Sat or Sun

    if (isWeekend) {
      dayBtn.classList.add("opacity-25", "cursor-not-allowed");
      dayBtn.disabled = true;
    } else {
      // Setup day select trigger
      dayBtn.addEventListener("click", () => {
        // Deselect previous
        const selectedBtn = daysContainer.querySelector(".selected");
        if (selectedBtn) selectedBtn.classList.remove("selected");
        
        dayBtn.classList.add("selected");
        selectedDate = `June ${day}, 2026`;
        selectedTime = null; // Reset slot
        
        updateSelectionStatus();
        revealAvailableSlots();
      });
    }
    daysContainer.appendChild(dayBtn);
  }

  // Morning and Afternoon Slot Lists
  const mockTimeSlots = [
    { text: "09:00 AM", available: true },
    { text: "10:30 AM", available: true },
    { text: "11:00 AM", available: false },
    { text: "01:30 PM", available: true },
    { text: "03:00 PM", available: true },
    { text: "04:30 PM", available: true }
  ];

  function revealAvailableSlots() {
    slotsPanel.innerHTML = "";
    slotsPanel.classList.remove("hidden");
    
    // Add Title
    const header = document.createElement("p");
    header.className = "text-[10px] uppercase tracking-wider text-slate-400 font-bold col-span-2 mb-1";
    header.innerText = "Available Slots EST";
    slotsPanel.appendChild(header);

    mockTimeSlots.forEach(slot => {
      const slotBtn = document.createElement("button");
      slotBtn.type = "button";
      slotBtn.className = "time-slot-btn border border-black/[0.05] rounded-xl py-2 px-3 text-[11px] font-semibold text-slate-700 bg-white shadow-sm flex items-center justify-center transition-all focus:outline-none";
      slotBtn.innerText = slot.text;

      if (!slot.available) {
        slotBtn.classList.add("opacity-40", "line-through", "cursor-not-allowed");
        slotBtn.disabled = true;
      } else {
        slotBtn.addEventListener("click", () => {
          const selectedSlot = slotsPanel.querySelector(".selected");
          if (selectedSlot) selectedSlot.classList.remove("selected");
          
          slotBtn.classList.add("selected");
          selectedTime = slot.text;
          updateSelectionStatus();
        });
      }
      slotsPanel.appendChild(slotBtn);
    });
  }

  function updateSelectionStatus() {
    if (selectedDate && selectedTime) {
      selectIndicator.innerHTML = `
        <span class="inline-flex items-center gap-1 text-emerald-500 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full text-[10px]">
          ✓ Selected: ${selectedDate} at ${selectedTime}
        </span>
      `;
      bookingConfirmBtn.disabled = false;
      bookingConfirmBtn.classList.remove("opacity-50", "cursor-not-allowed");
    } else if (selectedDate) {
      selectIndicator.innerHTML = `<span class="text-slate-400 text-[10px]">📅 Date set. Now select a time slot...</span>`;
      bookingConfirmBtn.disabled = true;
      bookingConfirmBtn.classList.add("opacity-50", "cursor-not-allowed");
    } else {
      selectIndicator.innerHTML = `<span class="text-slate-400 text-[10px]">👈 Click a day on the calendar to start...</span>`;
      bookingConfirmBtn.disabled = true;
      bookingConfirmBtn.classList.add("opacity-50", "cursor-not-allowed");
    }
  }

  // Confirmation Event
  bookingConfirmBtn.addEventListener("click", () => {
    if (!selectedDate || !selectedTime) return;
    
    // Disable form components
    bookingConfirmBtn.disabled = true;
    
    // Animate to success screen
    gsap.to(calendarSuccessBox, {
      opacity: 1,
      scale: 1,
      pointerEvents: "auto",
      duration: 0.5,
      ease: "power3.out",
      onComplete: () => {
        document.getElementById("success-time-slot").innerText = `${selectedDate} — ${selectedTime} (EST)`;
      }
    });
  });

  // Success screen close
  const successCloseBtn = document.getElementById("close-success-btn");
  if (successCloseBtn) {
    successCloseBtn.addEventListener("click", () => {
      gsap.to(calendarSuccessBox, {
        opacity: 0,
        scale: 0.95,
        pointerEvents: "none",
        duration: 0.3,
        onComplete: () => {
          // Reset status
          selectedDate = null;
          selectedTime = null;
          const activeBtn = daysContainer.querySelector(".selected");
          if (activeBtn) activeBtn.classList.remove("selected");
          slotsPanel.classList.add("hidden");
          updateSelectionStatus();
        }
      });
    });
  }
}

/* ==========================================================================
   11. FAQ Accordion Mechanics
   ========================================================================== */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  
  faqItems.forEach(item => {
    const trigger = item.querySelector(".faq-trigger");
    const content = item.querySelector(".faq-content");
    
    if (!trigger || !content) return;
    
    trigger.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      
      // Close other opened questions
      faqItems.forEach(other => {
        if (other !== item && other.classList.contains("active")) {
          other.classList.remove("active");
          other.querySelector(".faq-content").style.maxHeight = "0px";
        }
      });
      
      // Toggle current
      if (isActive) {
        item.classList.remove("active");
        content.style.maxHeight = "0px";
      } else {
        item.classList.add("active");
        content.style.maxHeight = `${content.scrollHeight + 24}px`; // padding buffer
      }
    });
  });
}

/* ==========================================================================
   12. Floating CTA Particles
   ========================================================================== */
function initCTAParticles() {
  const ctaContainer = document.getElementById("final-cta-container");
  if (!ctaContainer) return;

  // Let's spawn 15 subtle particles dynamically inside the container
  const particleCount = 15;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.className = "cta-particle";
    
    // Set random widths and locations
    const size = Math.random() * 6 + 2; // 2px to 8px
    const left = Math.random() * 100; // 0% to 100%
    const delay = Math.random() * 6; // 0s to 6s delay
    const duration = Math.random() * 4 + 4; // 4s to 8s rising duration
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}%`;
    particle.style.animationDelay = `${delay}s`;
    particle.style.animationDuration = `${duration}s`;
    
    // Subtle colors: white, soft highlight, or primary tint
    const colorChance = Math.random();
    if (colorChance < 0.4) {
      particle.style.background = "#ffffff";
    } else if (colorChance < 0.7) {
      particle.style.background = "#FFDBFD"; // softHighlight
    } else {
      particle.style.background = "#C9BEFF"; // Accent
    }

    ctaContainer.appendChild(particle);
  }
}

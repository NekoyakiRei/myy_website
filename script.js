/**
 * Tabbed Content Viewport Router
 * Prevents vertical scrolling between different pages; contents are accessible
 * strictly by clicking the top navigation panel tab links.
 */
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a, .hero-buttons .btn, .contact-item a");
  const sections = document.querySelectorAll(".section, .hero");
  const menuBtn = document.querySelector(".menu");
  const navList = document.querySelector("nav ul");
  const header = document.querySelector(".site-header");

  // --- 1. Tab Switching Core Module ---
  function switchTab(targetId) {
    const cleanId = targetId.replace("#", "");
    const targetSection = document.getElementById(cleanId);

    if (targetSection) {
      // Deactivate all sections and interactive links
      sections.forEach(sec => sec.classList.remove("active-tab"));
      document.querySelectorAll("nav a").forEach(link => link.classList.remove("active-link"));

      // Active target views
      targetSection.classList.add("active-tab");

      // Set active indicator line on matching navigation item
      const matchingNavLink = document.querySelector(`nav a[href="#${cleanId}"]`);
      if (matchingNavLink) {
        matchingNavLink.classList.add("active-link");
      }

      // Snap screen layout to top safely
      window.scrollTo({
        top: 0,
        behavior: "instant"
      });

      // Handle structural header background states depending on page context
      if (cleanId === "hero" || targetSection.classList.contains("hero")) {
        header.classList.remove("scrolled");
      } else {
        header.classList.add("scrolled");
      }
    }
  }

  // --- 2. Action Interface Event Interception ---
  navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      
      // Filter out non-anchor structural values or missing references
      if (targetId && targetId.startsWith("#")) {
        e.preventDefault();
        switchTab(targetId);
        
        // Auto-close responsive mobile layout navigation blocks
        if (navList && navList.classList.contains("show")) {
          navList.classList.remove("show");
        }
      }
    });
  });

  // --- 3. Responsive Mobile Drawer Interaction ---
  if (menuBtn && navList) {
    menuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      navList.classList.toggle("show");
    });

    // Close mobile dropdown if user clicks anywhere else on screen layout canvas
    document.addEventListener("click", (e) => {
      if (!navList.contains(e.target) && !menuBtn.contains(e.target)) {
        navList.classList.remove("show");
      }
    });
  }

  // --- 4. Deep Initialization Routing Execution ---
  const currentHash = window.location.hash;
  if (currentHash && document.getElementById(currentHash.replace("#", ""))) {
    switchTab(currentHash);
  } else {
    // Standardize entry: Default to the Main Hero profile layout wrapper canvas card element
    const heroSection = document.querySelector(".hero");
    if (heroSection) {
      heroSection.classList.add("active-tab");
      const defaultHeroLink = document.querySelector('nav a[href="#hero"]');
      if (defaultHeroLink) {
        defaultHeroLink.classList.add("active-link");
      }
    } else if (sections.length > 0) {
      // Fallback architecture anchor safely to index position zero container component
      sections[0].classList.add("active-tab");
    }
  }
});
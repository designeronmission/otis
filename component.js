const headerHTML = `
<nav class="navbar navbar-expand-lg fixed-top site-nav" id="mainNav" data-bs-theme="dark" aria-label="Main">
  <div class="container">
    <a class="navbar-brand me-lg-4" href="#home" aria-label="Otis, has you covered. Home"><img src="assets/headerlogo.png" alt="Otis, has you covered." width="520" height="340"></a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navPanel" aria-controls="navPanel" aria-expanded="false" aria-label="Toggle menu"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="navPanel">
      <ul class="navbar-nav ms-lg-auto gap-lg-1">
        <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="index.html#how">How it works</a></li>
        <li class="nav-item"><a class="nav-link" href="index.html#features">Features</a></li>
        <li class="nav-item"><a class="nav-link" href="index.html#why">Why Otis</a></li>
        <li class="nav-item"><a class="nav-link" href="index.html#pricing">Pricing</a></li>
        <li class="nav-item"><a class="nav-link" href="index.html#faq">FAQ</a></li>
        <li class="nav-item"><a class="nav-link" href="contact.html">Contact Us</a></li>
      </ul>
      <a class="btn btn-primary mt-2 mt-lg-0 ms-lg-3" href="index.html#get">Get Started</a>
    </div>
  </div>
</nav>
`;


const footerHTML = `
        <!-- Footer Bottom -->
<footer class="site-footer" data-bs-theme="dark">
  <div class="container">
    <div class="row g-5">
      <div class="col-lg-4">
        <img src="assets/headerlogo.png" width="520" height="340" alt="Otis, has you covered." style="height:64px;width:auto" class="mb-3">
        <p class="mb-0" style="max-width:26rem">Earned wage access and financial wellness tools to help you plan your month, save toward goals and find offers.</p>
      </div>
      <div class="col-6 col-lg-2 offset-lg-1">
        <h2>Company</h2>
        <ul class="list-unstyled mb-0"><li><a href="#features">Features</a></li><li><a href="#how">How it works</a></li><li><a href="#pricing">Pricing</a></li><li><a href="#faq">FAQs</a></li></ul>
      </div>
      <div class="col-6 col-lg-3">
        <h2>Contact us</h2>
        <ul class="list-unstyled mb-0"><li><a href="mailto:app@otis.com">app@otis.com</a></li> <li class="small">26610 Agoura Road, Suite 209, Calabasas, CA 91302, United States</li> <li class="small">Monday to Friday<br>9:00 AM to 6:00 PM ET</li></ul>
      </div>
      <div class="col-12 col-lg-2">
        <h2>Legal and compliance</h2>
        <ul class="list-unstyled mb-0"><li><a href="termsofuse.html">Terms of Use</a></li><li><a href="privacypolicy.html">Privacy Policy</a></li><li><a href="opt_out_form.html">Opt Out Request</a></li><li><a href="california_privacy_policy.html">California Privacy Policy</a></li><li><a href="cancellation_policy.html">Cancellation Policy</a></li><li><a href="cookie_policy.html">Cookie Policy</a></li></ul>
      </div>
    </div>
    <div class="ft-disclosure mt-5 pt-4" style="border-top:1px solid rgba(150,185,255,.14)">
      <p>Otis financial insights, budgeting tools and financial health indicators are provided for informational purposes only and do not constitute financial, investment, tax or legal advice. Information is based on available account data and may not reflect all of your financial activity.</p>
      <p>Offers and marketplace services may be provided by independent third-party providers and are subject to their respective terms, eligibility requirements and fees.</p>
      <p>Earned wage advances are subject to eligibility, available advance limits, income verification, applicable terms and geographic availability. Approval and funding are not guaranteed. Any fees, transfer options and repayment terms will be disclosed before you confirm an advance.</p>
      <p>Certain features, products and services may be provided by independent third-party providers. Otis is a financial technology platform, not a bank.</p>
    </div>
    <div class="ft-bar d-flex flex-column flex-md-row justify-content-between gap-2">
      <span>&#169; <span id="yr">2026</span> Otis. All rights reserved.</span>
      <span>Otis is not a bank.</span>
    </div>
  </div>
</footer>
`;

document.addEventListener("DOMContentLoaded", function () {
    // 1. Inject Header and Footer
    const header = document.getElementById('header-placeholder');
    const footer = document.getElementById('footer-placeholder');

    if (header) {
        header.innerHTML = headerHTML;
    }

    if (footer) {
        footer.innerHTML = footerHTML;
    }

    // Initialize theme after header injection
    if (typeof window.initThemeToggle === "function") {
        window.initThemeToggle();
    }

    // 2. Re-initialize the Active Nav Logic
    initActiveNav();
});

// Function to highlight the active nav link
function initActiveNav() {
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    if (navLinks.length === 0) return;

    // ---- NEW: Handle standalone pages (e.g., contact.html) ----
    // Get the current page filename from the URL
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    // If we're on contact.html, mark the "Contact Us" nav link active
    // and skip the scroll-based observer entirely.
    if (currentPath === "contact.html") {
        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes("contact.html")) {
                link.classList.add("active");
            }
        });
        return; // No scroll-based highlighting needed on a single-page view
    }

    // ---- Existing scroll-based logic for index.html ----
    const sections = document.querySelectorAll("section[id], header[id]");

    if (sections.length === 0) return;

    const navObserverOptions = {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");

                navLinks.forEach((link) => {
                    link.classList.remove("active");
                    if (link.getAttribute("href").includes(`#${id}`)) {
                        link.classList.add("active");
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach((section) => {
        navObserver.observe(section);
    });

    // Set Home as active if at the very top
    window.addEventListener('scroll', () => {
        if (window.scrollY < 100) {
            navLinks.forEach(link => link.classList.remove('active'));
            const firstLink = document.querySelector('.navbar-nav .nav-link[href*="#home"]');
            if (firstLink) firstLink.classList.add('active');
        }
    });
}
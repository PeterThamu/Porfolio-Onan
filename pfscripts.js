function showMessage() {
    const file = "../files/Peter-Cv.pdf";

    fetch(file, { method: "HEAD" })
        .then(response => {
            if (response.ok) {
                alert("✅ Downloaded Successfully");
            } else {
                alert("❌ File Not Found!");
            }
        })
        .catch(() => {
            alert("❌ Download Failed!");
        });

    return true;
}

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const section = document.querySelector(
            this.getAttribute('href')
        );

        section.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });

        // Remove and re-add animation class
        section.classList.remove('focus-section');

        void section.offsetWidth; // Force reflow

        section.classList.add('focus-section');

        setTimeout(() => {
            section.classList.remove('focus-section');
        }, 1500);
    });
});

/* Mobile Navigation Menu Toggle */
document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (!navToggle || !navLinks) return;

  // Expand or collapse when clicking the three-line button
  navToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('show');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Collapse automatically after clicking a navigation link
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Collapse if the user taps anywhere outside the menu
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      navLinks.classList.remove('show');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

/* =========================================================================
   FETCH & RENDER PORTFOLIO DATA FROM portfolio.json
   ========================================================================= */
async function loadPortfolioFromJson() {
  try {
    const response = await fetch("portfolio.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();

    // Render Projects
    const projectsEl = document.getElementById("projectsContainer");
    if (projectsEl && data.projects) {
      projectsEl.innerHTML = data.projects.map(p => `
        <a class="links" href="${p.url}" target="_blank" rel="noopener noreferrer">
          <div class="projectcards">
            <div>
              <h4>${p.title}</h4>
              <p>${p.description}</p>
            </div>
            <span class="card-cta">Open App &rarr;</span>
          </div>
        </a>
      `).join("");
    }

    // Render Education
    const eduEl = document.getElementById("educationTimeline");
    if (eduEl && data.education) {
      eduEl.innerHTML = data.education.map(edu => `
        <div class="education-item">
          <span class="year-tag" style="color: ${edu.color || "gold"};">${edu.period}</span>
          <h3>${edu.degree}</h3>
          ${edu.certificate ? `<p style="color: white; font-weight: 600;">${edu.certificate}</p>` : ""}
          <p>${edu.school}</p>
        </div>
      `).join("");
    }

    // Render Career
    const careerEl = document.getElementById("careerContainer");
    if (careerEl && data.career) {
      careerEl.innerHTML = data.career.map(job => `
        <div class="careerpath">
          <span class="year-tag" style="color: ${job.color || "gold"};">${job.period}</span>
          <h3>${job.role}</h3>
          <p>${job.company}</p>
        </div>
      `).join("");
    }

// Render Footer
const footerEl = document.getElementById("footerText");
if (footerEl && data.footer) {
  const year = data.footer.year === "auto"
    ? new Date().getFullYear()
    : data.footer.year;
  footerEl.innerHTML = `&copy; ${year} ${data.footer.owner}. ${data.footer.rights}`;
}

    // Render Skills
    const skillsEl = document.getElementById("skillsList");
    if (skillsEl && data.skills) {
      skillsEl.innerHTML = data.skills
        .map(skill => `<li>${skill}</li>`)
        .join("");
    }
  } catch (error) {
    console.error("Failed to load portfolio.json:", error);
  }
}

document.addEventListener("DOMContentLoaded", loadPortfolioFromJson);

/* =========================================================================
   CONTACT FORM - WEB3FORMS EMAIL DELIVERY
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    const submitBtn = document.getElementById("contactSubmit");
    const statusEl = document.getElementById("formStatus");

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const originalText = submitBtn.textContent;

        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";

        statusEl.textContent = "Sending your message...";
        statusEl.style.color = "#245B4A";

        try {
            const formData = new FormData(contactForm);

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const result = await response.json();

            if (response.ok && result.success) {
                statusEl.textContent =
                    "Your message has been submitted successfully. Thank you for reaching out!";

                statusEl.style.color = "#245B4A";

                contactForm.reset();
            } else {
                throw new Error(result.message || "Submission failed.");
            }

        } catch (error) {
            console.error("Contact form error:", error);

            statusEl.textContent =
                "Sorry, your message could not be sent. Please try again later.";

            statusEl.style.color = "#B42318";

        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    });
});

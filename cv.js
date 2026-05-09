const themeToggleBtn = document.getElementById("theme-toggle-btn");
const copyEmailBtn = document.getElementById("copy-email-btn");
const emailLink = document.getElementById("email-link");
const yearNode = document.getElementById("year");

if (yearNode) {
  yearNode.textContent = ` | ${new Date().getFullYear()}`;
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
  });
}

if (copyEmailBtn && emailLink) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = emailLink.textContent?.trim() || "";
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Email Copied";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 1200);
    } catch {
      copyEmailBtn.textContent = "Copy Failed";
      setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
      }, 1200);
    }
  });
}

const sectionNodes = document.querySelectorAll("main section, main article");
sectionNodes.forEach((node) => node.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

sectionNodes.forEach((node) => observer.observe(node));

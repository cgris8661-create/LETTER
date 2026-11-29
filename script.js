
// Find the elements we want to control
const surpriseBtn = document.getElementById("surpriseBtn");
const secretMessage = document.getElementById("secretMessage");
const envelopeButton = document.querySelector(".envelope-button");
const letterLoading = document.getElementById("letterLoading");
const galleryLink = document.querySelector(".gallery-link");
const memoriesLoading = document.getElementById("memoriesLoading");

function showPageLoading(link, loader) {
  if (!link || !loader) {
    return;
  }

  link.addEventListener("click", (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    loader.hidden = false;
    loader.setAttribute("aria-hidden", "false");

    window.setTimeout(() => {
      window.location.href = link.href;
    }, 800);
  });
}

showPageLoading(envelopeButton, letterLoading);
showPageLoading(galleryLink, memoriesLoading);

// Reveal the secret message
if (surpriseBtn && secretMessage) {
  surpriseBtn.addEventListener("click", () => {
    const isHidden = secretMessage.classList.contains("hidden");

    secretMessage.classList.toggle("hidden");
    surpriseBtn.textContent = isHidden
      ? "Okay, that's enough emotional damage 😂"
      : "One last important message 👀";

    if (isHidden) {
      secretMessage.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });
}

if (memoriesLoading && document.body.contains(memoriesLoading) && !galleryLink) {
  window.setTimeout(() => {
    memoriesLoading.hidden = true;
    memoriesLoading.setAttribute("aria-hidden", "true");
  }, 800);
}

// Log a friendly message while developing
console.log("Your friendship scrapbook is ready! 💌");

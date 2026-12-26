/* ==========================================================================
   SDB Builders — Configuration & Interactivity
   ========================================================================== */

const BUSINESS_CONFIG = {
  name: "SDB Builders",
  city: "Walajapet and surrounding areas",
  primaryWhatsApp: "919344134129",
  secondaryWhatsApp: "916382912938",
  callPhone: "917639939522",
  instagram: "https://www.instagram.com/sdb.builders",
  email: "sdbbuilders1@gmail.com",
  officeAddress: "Poondi, Walajapet",
  yearsOfExperience: "40 years",
};

/**
 * Project Gallery Media
 * Add image or video filenames inside the /photos folder, e.g.:
 *   { file: "photos/project-01.jpg", type: "image", caption: "" }
 *   { file: "photos/project-01.mp4", type: "video", caption: "" }
 * Captions are kept blank until you share exact project titles/details.
 */
const PROJECT_PHOTOS = [
  { file: "photos/project-01.jpg", type: "image", caption: "" },
  { file: "photos/project-01.mp4", type: "video", caption: "" },
];

/* --------------------------------------------------------------------------
   Mobile Navigation
   -------------------------------------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   Current Year in Footer
   -------------------------------------------------------------------------- */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   Projects Gallery & Lightbox
   -------------------------------------------------------------------------- */
const galleryGrid = document.getElementById("galleryGrid");
const galleryEmpty = document.getElementById("galleryEmpty");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxVideo = document.getElementById("lightboxVideo");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let currentPhotoIndex = 0;

function isVideoItem(item) {
  return item.type === "video" || /\.(mp4|webm|mov)$/i.test(item.file || "");
}

function renderGallery() {
  if (!galleryGrid || !galleryEmpty) return;

  if (PROJECT_PHOTOS.length === 0) {
    galleryGrid.hidden = true;
    galleryEmpty.hidden = false;
    return;
  }

  galleryGrid.hidden = false;
  galleryEmpty.hidden = true;
  galleryGrid.innerHTML = "";

  PROJECT_PHOTOS.forEach((item, index) => {
    const isVideo = isVideoItem(item);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-item";
    const fallbackLabel = isVideo ? `project video ${index + 1}` : `project photo ${index + 1}`;
    btn.setAttribute(
      "aria-label",
      item.caption ? `View ${isVideo ? "video" : "photo"}: ${item.caption}` : `View ${fallbackLabel}`
    );

    if (isVideo) {
      const video = document.createElement("video");
      video.src = `${item.file}#t=0.5`;
      video.muted = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("aria-hidden", "true");
      btn.appendChild(video);

      const overlay = document.createElement("span");
      overlay.className = "gallery-play-badge";
      overlay.setAttribute("aria-hidden", "true");
      overlay.innerHTML =
        '<span class="gallery-play-circle"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>';
      btn.appendChild(overlay);
    } else {
      const img = document.createElement("img");
      img.src = item.file;
      img.alt = item.caption || `SDB Builders project photo ${index + 1}`;
      img.loading = "lazy";
      btn.appendChild(img);
    }

    const typeBadge = document.createElement("span");
    typeBadge.className = "gallery-type-badge";
    typeBadge.textContent = isVideo ? "Video" : "Photo";
    btn.appendChild(typeBadge);

    if (item.caption) {
      const cap = document.createElement("span");
      cap.className = "gallery-caption";
      cap.textContent = item.caption;
      btn.appendChild(cap);
    }

    btn.addEventListener("click", () => openLightbox(index));
    galleryGrid.appendChild(btn);
  });
}

function stopLightboxVideo() {
  if (!lightboxVideo) return;
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();
  lightboxVideo.hidden = true;
}

function updateLightboxImage() {
  const item = PROJECT_PHOTOS[currentPhotoIndex];
  if (!item || !lightboxImg || !lightboxVideo || !lightboxCaption) return;

  const isVideo = isVideoItem(item);
  if (isVideo) {
    lightboxImg.hidden = true;
    lightboxImg.removeAttribute("src");
    lightboxVideo.src = item.file;
    lightboxVideo.hidden = false;
    lightboxVideo.play().catch(() => {});
  } else {
    stopLightboxVideo();
    lightboxImg.src = item.file;
    lightboxImg.alt = item.caption || `SDB Builders project photo ${currentPhotoIndex + 1}`;
    lightboxImg.hidden = false;
  }

  lightboxCaption.textContent =
    item.caption || `${isVideo ? "Video" : "Photo"} ${currentPhotoIndex + 1} of ${PROJECT_PHOTOS.length}`;
}

function openLightbox(index) {
  if (!lightbox || PROJECT_PHOTOS.length === 0) return;
  currentPhotoIndex = index;
  updateLightboxImage();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox) return;
  stopLightboxVideo();
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function showNextPhoto(step) {
  if (PROJECT_PHOTOS.length === 0) return;
  currentPhotoIndex = (currentPhotoIndex + step + PROJECT_PHOTOS.length) % PROJECT_PHOTOS.length;
  updateLightboxImage();
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxPrev) lightboxPrev.addEventListener("click", () => showNextPhoto(-1));
if (lightboxNext) lightboxNext.addEventListener("click", () => showNextPhoto(1));

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (event) => {
  if (!lightbox || lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowRight") showNextPhoto(1);
  if (event.key === "ArrowLeft") showNextPhoto(-1);
});

renderGallery();

/* --------------------------------------------------------------------------
   Contact Enquiry Form -> Opens WhatsApp with Pre-filled Details
   -------------------------------------------------------------------------- */
const enquiryForm = document.getElementById("enquiryForm");
const formError = document.getElementById("formError");
const formSuccess = document.getElementById("formSuccess");
const formSuccessText = document.getElementById("formSuccessText");
const whatsappFallbackLink = document.getElementById("whatsappFallbackLink");

function showFormError(message) {
  if (!formError) return;
  formError.textContent = message;
  formError.hidden = false;
  if (formSuccess) formSuccess.hidden = true;
}

function clearFormError() {
  if (!formError) return;
  formError.textContent = "";
  formError.hidden = true;
}

if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearFormError();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const location = document.getElementById("location").value.trim();
    const workType = document.getElementById("workType").value.trim();
    const message = document.getElementById("message").value.trim();
    const targetNumber =
      document.getElementById("whatsappTarget").value || BUSINESS_CONFIG.primaryWhatsApp;

    if (!name) {
      showFormError("Please enter your name.");
      return;
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      showFormError("Please enter a valid 10-digit phone number.");
      return;
    }

    if (!location) {
      showFormError("Please enter the project location.");
      return;
    }

    if (!workType) {
      showFormError("Please select the type of work.");
      return;
    }

    const lines = [
      `Hello ${BUSINESS_CONFIG.name}, I would like to request a quote.`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Location: ${location}`,
      `Type of Work: ${workType}`,
    ];

    if (message) {
      lines.push(`Message: ${message}`);
    }

    const encodedMessage = encodeURIComponent(lines.join("\n"));
    const whatsappUrl = `https://wa.me/${targetNumber}?text=${encodedMessage}`;

    if (formSuccess && formSuccessText && whatsappFallbackLink) {
      const formattedDisplay =
        targetNumber === "916382912938" ? "+91 63829 12938" : "+91 93441 34129";
      formSuccessText.textContent = `Opening WhatsApp chat with SDB Builders (${formattedDisplay}) with your details filled in. If it did not open automatically, tap the button below.`;
      whatsappFallbackLink.href = whatsappUrl;
      formSuccess.hidden = false;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

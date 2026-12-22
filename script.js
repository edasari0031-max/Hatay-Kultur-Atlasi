document.addEventListener("DOMContentLoaded", function () {

    const menuLinks = document.querySelectorAll("nav a");
    const sections = document.querySelectorAll("body > section");

    function showSection(sectionId) {
        const target = document.getElementById(sectionId);

        if (!target) return;

        sections.forEach(function (section) {
            section.hidden = section !== target;
        });

        menuLinks.forEach(function (link) {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + sectionId
            );
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    menuLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (targetId && targetId.startsWith("#")) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();
                    showSection(target.id);
                }
            }
        });
    });

    showSection("anasayfa");

    const images = document.querySelectorAll(".card img");

    images.forEach(function (img) {
        img.addEventListener("error", function () {
            const placeholder = document.createElement("div");
            placeholder.className = "image-placeholder";
            placeholder.textContent = img.alt + " fotoğrafı bulunamadı";
            img.replaceWith(placeholder);
        });
    });

    const topButton = document.createElement("button");
    topButton.textContent = "↑";
    topButton.className = "top-button";
    topButton.setAttribute("aria-label", "Yukarı çık");
    document.body.appendChild(topButton);

    topButton.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", function () {
        topButton.classList.toggle("show", window.scrollY > 400);
    });

});

document.addEventListener("DOMContentLoaded", function () {

    const foodFilters = document.querySelectorAll(".food-filter");
    const foodGroups = document.querySelectorAll(".food-group");

    foodFilters.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            foodFilters.forEach(function (filter) {
                filter.classList.remove("active");
            });

            button.classList.add("active");

            foodGroups.forEach(function (group) {

                if (
                    selectedCategory === "all" ||
                    group.dataset.group === selectedCategory
                ) {
                    group.hidden = false;
                } else {
                    group.hidden = true;
                }

            });

        });

    });

});
const kulturImages = document.querySelectorAll(
  ".kultur-gallery img"
);

const lightbox = document.getElementById(
  "kulturLightbox"
);

const lightboxImage = document.getElementById(
  "lightboxImage"
);

const closeButton = document.querySelector(
  ".lightbox-close"
);

// Fotoğrafa tıklayınca büyüt
kulturImages.forEach((photo) => {
  photo.addEventListener("click", () => {
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;

    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

// Pencereyi kapat
function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}

closeButton.addEventListener("click", closeLightbox);

// Fotoğraf dışına tıklayınca kapat
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// Escape tuşuyla kapat
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeLightbox();
  }
});
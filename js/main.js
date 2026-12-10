// Build one gallery card from an artwork record
function cardHTML(item) {
    return `
        <div class="col-12 md:col-6 lg:col-4">
            <article class="card h-100 artwork-card">

                <img src="${item.image}"
                     class="card-img-top artwork-image"
                     alt="${item.title} by Vincent van Gogh">

                <div class="card-body d-flex flex-column">

                    <h3 class="card-title">${item.title}</h3>

                    <p class="artwork-info">
                        ${item.year} · ${item.category}
                    </p>

                    <p class="artwork-description">
                        ${item.description}
                    </p>

                    <div class="artwork-buttons">
                        <a href="detail.html" class="details-button">
                            Details
                        </a>

                        <button type="button"
                                class="save-button save-btn"
                                data-id="${item.id}"
                                aria-pressed="false">
                            Save
                        </button>
                    </div>

                </div>
            </article>
        </div>
    `;
}

const artworkList = document.querySelector("#artworkList");

if (artworkList) {
artworkList.innerHTML = artworks.map(cardHTML).join("");

const savedIds = [];
const savedCount = document.querySelector("#savedCount");


// Toggle the selected artwork and update the saved count
artworkList.addEventListener("click", (event) => {
    const btn = event.target.closest(".save-btn");

    if (!btn) {
        return;
    }

    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");

    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);

    if (isSaved) {
        savedIds.push(id);
    } else {
        savedIds.splice(savedIds.indexOf(id), 1);
    }

    savedCount.textContent = savedIds.length;
});
}

const themeBtn = document.querySelector("#themeBtn");
const page = document.documentElement;


// Switch the page theme and update the theme button
themeBtn.addEventListener("click", () => {
    const goDark = page.getAttribute("data-bs-theme") !== "dark";

    page.setAttribute("data-bs-theme", goDark ? "dark" : "light");

    document.body.classList.toggle("dark-mode");

    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
});


const readMoreBtn = document.querySelector("#readMoreBtn");
const moreText = document.querySelector("#moreText");


// Show or hide the additional painting description
if (readMoreBtn && moreText) {

    readMoreBtn.addEventListener("click", () => {

        const isHidden = moreText.classList.toggle("d-none");

        readMoreBtn.textContent = isHidden ? "Read More" : "Show Less";

        readMoreBtn.setAttribute("aria-expanded", !isHidden);

    });

}


const messageInput = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

// Update the character count as the visitor types
if (messageInput && charCount) {

    messageInput.addEventListener("input", () => {
        charCount.textContent = messageInput.value.length;
    });

}

const contactForm = document.querySelector("#contactForm");
const contactMessage = document.querySelector("#contactMessage");
const firstName = document.querySelector("#firstName");

// Show a confirmation when the visitor submits the form
if (contactForm && contactMessage && firstName) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        contactMessage.textContent = `Thank you, ${firstName.value}! Your enquiry is complete.`;

    });

}

const modal = document.getElementById("modal");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const cancelBtn = document.getElementById("cancelBtn");
const confirmBtn = document.getElementById("confirmBtn");

// Open modal
openBtn.onclick = () => {
    modal.classList.add("show");
};

// Close modal function
const closeModal = () => {
    modal.classList.remove("show");
};

// Close events
closeBtn.onclick = closeModal;
cancelBtn.onclick = closeModal;
confirmBtn.onclick = closeModal;

// Click outside
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// ESC key support
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});
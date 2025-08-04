const LoginRoute = "https://httpbin.org/status/200" || "/api/login";
const LogoutRoute = "https://httpbin.org/status/200" || "/api/logout";

const loginView = document.getElementById("loginView");
const dashboardView = document.getElementById("dashboardView");
const loginForm = document.getElementById("loginForm");
const logoutBtn = document.getElementById("logoutBtn");

const toastEl = document.getElementById("loginToast");
const toast = new bootstrap.Toast(toastEl, { delay: 1000 });

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value;
    const password = document.getElementById("loginPassword").value;

    // Basic frontend validation
    if (!username || !password) return alert("Please fill in all fields");

    try {
    const res = await fetch(LoginRoute, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    // const res = { status: 200 }

    if (res.status === 200) {
        loginView.classList.add("hidden");
        dashboardView.classList.remove("hidden");
        toast.show();
    } else {
        alert("Invalid credentials");
    }
    } catch (err) {
    alert("Login failed");
    }
});

logoutBtn.addEventListener("click", async () => {
    try {
    await fetch(LogoutRoute, { method: "POST" });
    dashboardView.classList.add("hidden");
    loginView.classList.remove("hidden");
    } catch {
    alert("Logout failed");
    }
});

// Edit Modal Logic
const editButtons = document.querySelectorAll('.edit-btn');
const editModal = new bootstrap.Modal(document.getElementById('editModal'));
const successModal = new bootstrap.Modal(document.getElementById('successModal'));

const editForm = document.getElementById('editForm');
const nameInput = document.getElementById('editName');
const usernameInput = document.getElementById('editUsername');
const feedbackInput = document.getElementById('editFeedback');
let currentCard = null;

editForm.addEventListener('submit', function (e) {
    e.preventDefault();

    let targetId = editForm.getAttribute('target-id')
    let currentCard = document.querySelector(`[data-id="${targetId}"]`)

    currentCard.querySelector('.name').textContent = nameInput.value;
    currentCard.querySelector('.username').textContent = '@' + usernameInput.value;
    currentCard.querySelector('.feedback').textContent = feedbackInput.value;
    editModal.hide();
    successModal.show();
});
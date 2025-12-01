const wrapper = document.querySelector('.wrapper');
const registerLink = document.querySelector('.register-link');
const loginLink = document.querySelector('.login-link');

registerLink.onclick = () => {
    wrapper.classList.add('active');
};

loginLink.onclick = () => {
    wrapper.classList.remove('active');
};

const registerForm = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("pass");

registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const pass = passInput.value.trim();

    if (name === "" || email === "" || pass === "") {
        alert("Bütün məlumatları daxil edin!");
        return;
    }

    try {
        await fetch("http://localhost:3000/users", {
            method: "POST",
            headers: {
                "content-type": "application/json",
            },
            body: JSON.stringify({ name, email, pass }),
        });

        alert("Qeydiyyat uğurla tamamlandı!");
        wrapper.classList.remove("active"); 
        registerForm.reset(); 

    } catch (error) {
        alert("Xəta baş verdi! Serverlə əlaqə qurmaq olmur.");
    }
});

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const loginUsername = document.getElementById("loginName").value.trim();
    const loginPassword = document.getElementById("loginPass").value.trim();

    if (loginUsername === "" || loginPassword === "") {
        alert("Zəhmət olmasa, məlumatları daxil edin!");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/users");
        const users = await res.json();

        const userFound = users.find(
            (u) => u.name === loginUsername && u.pass === loginPassword
        );

        if (userFound) {
            alert("Uğurla daxil oldunuz!");
            window.location.href = "shop.html";  // ⭐ Redirect işləyəcək
        } else {
            alert("İstifadəçi tapılmadı və ya şifrə yanlışdır!");
        }

    } catch (error) {
        alert("Xəta: Serverə qoşulmaq olmur!");
    }
});


// script.js

document.addEventListener('DOMContentLoaded', () => {
    // Check if the modal exists on the current page
    const authModal = document.getElementById('auth-modal');
    if (!authModal) {
        return; // Exit if the modal is not on this page
    }

    const modalCloseBtn = authModal.querySelector('.modal-close-btn');
    const loginForm = document.getElementById('loginForm');
    const regForm = document.getElementById('regForm');
    const showLoginBtn = document.getElementById('show-login-btn');
    const showRegisterBtn = document.getElementById('show-register-btn');
    const showLoginMainBtn = document.getElementById('show-login-main-btn');
    const showRegisterMainBtn = document.getElementById('show-register-main-btn');
    const loginMessage = document.getElementById('loginResult');
    const registerMessage = document.getElementById('result');

    const hideModal = () => {
        authModal.classList.remove('visible');
        loginMessage.classList.add('hidden');
        registerMessage.classList.add('hidden');
    };

    const showForm = (formToShow, formToHide) => {
        formToHide.classList.remove('active');
        formToShow.classList.add('active');
        formToHide.reset();
        loginMessage.classList.add('hidden');
        registerMessage.classList.add('hidden');
    };

    // Main page button listeners
    if (showLoginMainBtn) {
        showLoginMainBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authModal.classList.add('visible');
            showForm(loginForm, regForm);
        });
    }

    if (showRegisterMainBtn) {
        showRegisterMainBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authModal.classList.add('visible');
            showForm(regForm, loginForm);
        });
    }

    // Modal button listeners
    modalCloseBtn.addEventListener('click', hideModal);
    authModal.addEventListener('click', (e) => {
        if (e.target === authModal) {
            hideModal();
        }
    });

    if (showRegisterBtn) {
        showRegisterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showForm(regForm, loginForm);
        });
    }

    if (showLoginBtn) {
        showLoginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            showForm(loginForm, regForm);
        });
    }

    // Form submission logic
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            loginMessage.textContent = "Logging in...";
            loginMessage.className = 'form-message visible bg-blue-100 text-blue-700';

            // Your fetch call goes here to your backend (server.js)
            const formData = new FormData(loginForm);
            const data = Object.fromEntries(formData.entries());

            console.log('Sending login data to server:', data);
            
            // --- For demonstration purposes, we use a simple timer ---
            setTimeout(() => {
                const isSuccess = true;
                if (isSuccess) {
                    loginMessage.textContent = "Login successful!";
                    loginMessage.className = 'form-message visible bg-green-100 text-green-700';
                } else {
                    loginMessage.textContent = "Invalid credentials. Try again.";
                    loginMessage.className = 'form-message visible bg-red-100 text-red-700';
                }
            }, 1500);
        });
    }

    if (regForm) {
        regForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            registerMessage.textContent = "Generating Digital ID...";
            registerMessage.className = 'form-message visible bg-blue-100 text-blue-700';

            // Your fetch call goes here for multipart form data
            const formData = new FormData(regForm);
            console.log('Sending registration data to server:', formData);

            // --- For demonstration purposes, we use a simple timer ---
            setTimeout(() => {
                 const isSuccess = true;
                 if (isSuccess) {
                     registerMessage.textContent = "Registration successful! Your Tourist ID is ready.";
                     registerMessage.className = 'form-message visible bg-green-100 text-green-700';
                     regForm.reset();
                 } else {
                     registerMessage.textContent = "Registration failed. Try again.";
                     registerMessage.className = 'form-message visible bg-red-100 text-red-700';
                 }
            }, 1500);
        });
    }
});

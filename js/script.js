/**
 * @fileoverview Entry point for the password manager application.
 */

document.addEventListener('DOMContentLoaded', () => {
    mainModule.init();

    const loginButton = document.getElementById('login-button');
    const masterPasswordInput = document.getElementById('master-password');

    loginButton.addEventListener('click', () => {
        mainModule.login(masterPasswordInput.value);
    });

    const logoutButton = document.getElementById('logout-button');

    logoutButton.addEventListener('click', () => {
        mainModule.logout();
    });

    const addButton = document.getElementById('add-button');
    const websiteInput = document.getElementById('website');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');

    addButton.addEventListener('click', () => {
        mainModule.addCredential(
            websiteInput.value,
            usernameInput.value,
            passwordInput.value
        );
    });

    const generatePasswordButton = document.getElementById('generate-password-button');
    const lengthInput = document.getElementById('length');
    const includeSymbolsInput = document.getElementById('include-symbols');
    const generatedPassword = document.getElementById('generated-password');

    generatePasswordButton.addEventListener('click', () => {
        const password = mainModule.generatePassword(
            lengthInput.value,
            includeSymbolsInput.checked
        );
        passwordInput.value = password;
        generatedPassword.textContent = password;
    });

    const generateButton = document.getElementById('generate-button');

    generateButton.addEventListener('click', () => {
        const password = mainModule.generatePassword(
            lengthInput.value,
            includeSymbolsInput.checked
        );
        generatedPassword.textContent = password;
    });
});

/**
 * @fileoverview UI module for the password manager.
 */

const uiModule = (() => {
    const loginScreen = document.getElementById('login-screen');
    const mainContent = document.getElementById('main-content');
    const credentialsList = document.getElementById('credentials-list');
    const websiteInput = document.getElementById('website');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const generatedPassword = document.getElementById('generated-password');

    /**
     * Shows the login screen.
     */
    function showLoginScreen() {
        loginScreen.style.display = 'block';
        mainContent.style.display = 'none';
    }

    /**
     * Shows the main content.
     */
    function showMainContent() {
        loginScreen.style.display = 'none';
        mainContent.style.display = 'block';
    }

    /**
     * Renders the credentials list.
     *
     * @param {Array<object>} credentials The credentials to render.
     * @param {function} onCopy The function to call when the copy button is clicked.
     * @param {function} onDelete The function to call when the delete button is clicked.
     */
    function renderCredentials(credentials, onCopy, onDelete) {
        credentialsList.innerHTML = '';

        for (const credential of credentials) {
            const item = document.createElement('div');
            item.classList.add('credential-item');

            const info = document.createElement('div');
            info.innerHTML = `<strong>${credential.website}</strong><br>${credential.username}`;

            const actions = document.createElement('div');
            const copyButton = document.createElement('button');
            copyButton.textContent = 'Copy';
            copyButton.addEventListener('click', () => onCopy(credential));

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';
            deleteButton.addEventListener('click', () => onDelete(credential.id));

            actions.appendChild(copyButton);
            actions.appendChild(deleteButton);

            item.appendChild(info);
            item.appendChild(actions);

            credentialsList.appendChild(item);
        }
    }

    /**
     * Clears the add credential form.
     */
    function clearAddCredentialForm() {
        websiteInput.value = '';
        usernameInput.value = '';
        passwordInput.value = '';
    }

    /**
     * Sets the generated password in the UI.
     *
     * @param {string} password The generated password.
     */
    function setGeneratedPassword(password) {
        generatedPassword.textContent = password;
    }

    return {
        showLoginScreen,
        showMainContent,
        renderCredentials,
        clearAddCredentialForm,
        setGeneratedPassword,
    };
})();

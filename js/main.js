/**
 * @fileoverview Main application logic for the password manager.
 */

const mainModule = (() => {
    let key;

    /**
     * Initializes the application.
     */
    async function init() {
        await storageModule.init();
        uiModule.showLoginScreen();
    }

    /**
     * Logs in the user.
     *
     * @param {string} password The master password.
     */
    async function login(password) {
        // We use a static salt for now. In a real application, you would want to
        // store a unique salt for each user.
        const salt = new TextEncoder().encode('a-very-strong-salt');

        key = await cryptoModule.deriveKey(password, salt);
        uiModule.showMainContent();
        await loadCredentials();
    }

    /**
     * Logs out the user.
     */
    function logout() {
        key = null;
        uiModule.showLoginScreen();
    }

    /**
     * Loads the credentials from storage and renders them in the UI.
     */
    async function loadCredentials() {
        const credentials = await storageModule.getCredentials();
        const decryptedCredentials = [];

        for (const credential of credentials) {
            const decryptedPassword = await cryptoModule.decrypt(credential.password, key);
            decryptedCredentials.push({
                id: credential.id,
                website: credential.website,
                username: credential.username,
                password: decryptedPassword,
            });
        }

        uiModule.renderCredentials(decryptedCredentials, onCopy, onDelete);
    }

    /**
     * Adds a new credential.
     *
     * @param {string} website The website.
     * @param {string} username The username.
     * @param {string} password The password.
     */
    async function addCredential(website, username, password) {
        const encryptedPassword = await cryptoModule.encrypt(password, key);
        await storageModule.addCredential({ website, username, password: encryptedPassword });
        await loadCredentials();
        uiModule.clearAddCredentialForm();
    }

    /**
     * Copies the password to the clipboard.
     *
     * @param {object} credential The credential to copy the password from.
     */
    function onCopy(credential) {
        navigator.clipboard.writeText(credential.password);
        setTimeout(() => {
            navigator.clipboard.writeText('');
        }, 10000); // Clear clipboard after 10 seconds
    }

    /**
     * Deletes a credential.
     *
     * @param {number} id The ID of the credential to delete.
     */
    async function onDelete(id) {
        await storageModule.deleteCredential(id);
        await loadCredentials();
    }

    /**
     * Generates a random password.
     *
     * @param {number} length The length of the password.
     * @param {boolean} includeSymbols Whether to include symbols.
     * @returns {string} The generated password.
     */
    function generatePassword(length, includeSymbols) {
        const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        const symbols = '!@#$%^&*()_+-=[]{}\';:"|,.<>/?';
        const allChars = includeSymbols ? chars + symbols : chars;

        let password = '';
        for (let i = 0; i < length; i++) {
            password += allChars.charAt(Math.floor(Math.random() * allChars.length));
        }

        return password;
    }

    return {
        init,
        login,
        logout,
        addCredential,
        generatePassword,
    };
})();

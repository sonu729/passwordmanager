/**
 * @fileoverview IndexedDB storage module for the password manager.
 */

const storageModule = (() => {
    const DB_NAME = 'password-manager';
    const DB_VERSION = 1;
    const STORE_NAME = 'credentials';

    let db;

    /**
     * Initializes the IndexedDB database.
     *
     * @returns {Promise<void>}
     */
    async function init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
            };

            request.onsuccess = (event) => {
                db = event.target.result;
                resolve();
            };

            request.onerror = (event) => {
                reject(event.target.error);
            };
        });
    }

    /**
     * Adds a credential to the database.
     *
     * @param {object} credential The credential to add.
     * @returns {Promise<void>}
     */
    async function addCredential(credential) {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readwrite');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.add(credential);

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = (event) => {
                reject(event.target.error);
            };
        });
    }

    /**
     * Gets all credentials from the database.
     *
     * @returns {Promise<Array<object>>}
     */
    async function getCredentials() {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readonly');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.getAll();

            request.onsuccess = (event) => {
                resolve(event.target.result);
            };

            request.onerror = (event) => {
                reject(event.target.error);
            };
        });
    }

    /**
     * Updates a credential in the database.
     *
     * @param {object} credential The credential to update.
     * @returns {Promise<void>}
     */
    async function updateCredential(credential) {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readwrite');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.put(credential);

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = (event) => {
                reject(event.target.error);
            };
        });
    }

    /**
     * Deletes a credential from the database.
     *
     * @param {number} id The ID of the credential to delete.
     * @returns {Promise<void>}
     */
    async function deleteCredential(id) {
        return new Promise((resolve, reject) => {
            const transaction = db.transaction([STORE_NAME], 'readwrite');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.delete(id);

            request.onsuccess = () => {
                resolve();
            };

            request.onerror = (event) => {
                reject(event.target.error);
            };
        });
    }

    return {
        init,
        addCredential,
        getCredentials,
        updateCredential,
        deleteCredential,
    };
})();

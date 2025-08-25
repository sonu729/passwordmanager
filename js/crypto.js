/**
 * @fileoverview Core cryptographic functions for the password manager.
 * This file uses the WebCrypto API for all cryptographic operations.
 * Security decisions are documented in the comments.
 */

const cryptoModule = (() => {
    /**
     * Derives a key from a master password using PBKDF2.
     * PBKDF2 is a key derivation function that is designed to be slow, making it
     * resistant to brute-force attacks.
     *
     * @param {string} password The master password.
     * @param {Uint8Array} salt The salt to use for key derivation.
     * @returns {Promise<CryptoKey>} The derived key.
     */
    async function deriveKey(password, salt) {
        // We use a high iteration count to make the key derivation process slow.
        // This makes it more difficult for an attacker to brute-force the master password.
        // The recommended minimum is 100,000, but we use 200,000 for added security.
        const iterations = 200000;

        // We use SHA-256 as the hash function. It is a widely used and secure hash function.
        const hash = 'SHA-256';

        // We import the master password as a CryptoKey.
        const passwordKey = await crypto.subtle.importKey(
            'raw',
            new TextEncoder().encode(password),
            { name: 'PBKDF2' },
            false,
            ['deriveKey']
        );

        // We derive the key using PBKDF2.
        const derivedKey = await crypto.subtle.deriveKey(
            {
                name: 'PBKDF2',
                salt: salt,
                iterations: iterations,
                hash: hash,
            },
            passwordKey,
            { name: 'AES-GCM', length: 256 },
            true,
            ['encrypt', 'decrypt']
        );

        return derivedKey;
    }

    /**
     * Encrypts data using AES-GCM.
     * AES-GCM is an authenticated encryption mode that provides both confidentiality
     * and integrity. This means that it not only encrypts the data, but it also
     * protects it from being tampered with.
     *
     * @param {string} data The data to encrypt.
     * @param {CryptoKey} key The encryption key.
     * @returns {Promise<string>} The encrypted data, base64-encoded.
     */
    async function encrypt(data, key) {
        // We use a 12-byte initialization vector (IV). This is the recommended size for AES-GCM.
        const iv = crypto.getRandomValues(new Uint8Array(12));

        // We encrypt the data using AES-GCM.
        const encryptedData = await crypto.subtle.encrypt(
            {
                name: 'AES-GCM',
                iv: iv,
            },
            key,
            new TextEncoder().encode(data)
        );

        // We concatenate the IV and the encrypted data and then base64-encode the result.
        // This is a common way to store the IV with the encrypted data.
        const encryptedDataWithIv = new Uint8Array(iv.length + encryptedData.byteLength);
        encryptedDataWithIv.set(iv);
        encryptedDataWithIv.set(new Uint8Array(encryptedData), iv.length);

        return btoa(String.fromCharCode.apply(null, encryptedDataWithIv));
    }

    /**
     * Decrypts data using AES-GCM.
     *
     * @param {string} encryptedData The encrypted data, base64-encoded.
     * @param {CryptoKey} key The decryption key.
     * @returns {Promise<string>} The decrypted data.
     */
    async function decrypt(encryptedData, key) {
        // We decode the base64-encoded data.
        const encryptedDataWithIv = new Uint8Array(atob(encryptedData).split('').map(c => c.charCodeAt(0)));

        // We extract the IV and the encrypted data.
        const iv = encryptedDataWithIv.slice(0, 12);
        const encryptedDataBytes = encryptedDataWithIv.slice(12);

        // We decrypt the data using AES-GCM.
        const decryptedData = await crypto.subtle.decrypt(
            {
                name: 'AES-GCM',
                iv: iv,
            },
            key,
            encryptedDataBytes
        );

        return new TextDecoder().decode(decryptedData);
    }

    return {
        deriveKey,
        encrypt,
        decrypt,
    };
})();

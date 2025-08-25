🔐 Password Manager

A lightweight, secure, and completely browser-based password manager built with HTML, CSS, and JavaScript. It helps you safely store and organize your credentials, without ever sending your data to a server. Everything stays on your device.

✨ Features

One Master Password – Protect all your credentials with a single strong master password.

Strong Encryption – Every piece of data is encrypted using the modern AES-GCM algorithm through the WebCrypto API.

Local-Only Storage – Your encrypted data lives safely in your browser’s IndexedDB. Nothing leaves your computer.

Password Generator – Create strong, random passwords with adjustable length and character sets.

Quick Copy – Copy passwords to your clipboard with one click (auto-cleared for extra safety).

Simple Management – Add, view, and delete saved credentials through a clean and easy-to-use interface.

🚀 How to Get Started

Open the index.html file in your browser.

Set a master password to unlock your vault.

Start adding and managing your saved accounts securely.

🛠️ Technologies Behind the Scenes

HTML – Page structure.

CSS – Styling and layout.

JavaScript – Core app logic.

WebCrypto API – Handles encryption and key generation.

IndexedDB – Stores your encrypted passwords locally in the browser.

🔒 Security at a Glance

Key Derivation – Your master password is transformed into a strong encryption key using PBKDF2 with 200,000 iterations, making brute-force attacks very hard.

Authenticated Encryption – Data is locked with AES-GCM, ensuring both secrecy and protection from tampering.

Local-Only Vault – Since everything is stored locally, you’re in complete control of your data.

⚠️ Disclaimer

This project is meant as a learning and demonstration tool. While it uses strong encryption, it hasn’t been professionally audited. Please don’t use it to store sensitive or real-world passwords.

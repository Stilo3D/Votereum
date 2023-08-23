const crypto = require('crypto');

// Generowanie losowego klucza o co najmniej 128 bitach (16 bajtów)
const secretKey = crypto.randomBytes(64).toString('hex');

// Wyświetlenie wygenerowanego klucza
console.log("Generated Secret Key:", secretKey);
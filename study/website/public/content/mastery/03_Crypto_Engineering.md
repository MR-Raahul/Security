# Mastery Module 3: Cryptography Engineering
**Level:** Expert

"Crypto means Cryptography, not Currency."

## 1. Symmetric vs Asymmetric (Deep Dive)
*   **Symmetric (AES, ChaCha20):** Fast. Same key for lock and unlock.
    *   *Problem:* Key Exchange. How do I get you the key without a hacker seeing it?
*   **Asymmetric (RSA, ECC):** Slow. Public Key (Encrypt) and Private Key (Decrypt).
    *   *Solution:* We use Asymmetric to safely exchange the Symmetric key. This is how SSL/TLS works.

## 2. Public Key Infrastructure (PKI)
*   **The Chain of Trust:** How do you know `google.com` is really Google?
*   **Certificate Authority (CA):** A trusted entity (like DigiCert) signs Google's certificate. Your browser trusts the CA, so it trusts Google.
*   **Root Stores:** The list of trusted CAs built into your OS/Browser.

## 3. Common Crypto Attacks
*   **Padding Oracle:** Leaking data by analyzing error messages when decryption fails due to incorrect padding.
*   **Bornhashing:** Weak random number generation. If your "random" numbers are predictable, your keys are guessable.

## 4. Hashing Algorithms
*   **MD5/SHA-1:** BROKEN. Do not use. Collisions found (two different files having the same hash).
*   **SHA-256:** Standard.
*   **Bcrypt/Argon2:** Slow hashes specifically for passwords (to stop GPU cracking).

---
**Mastery Challenge:**
Use `OpenSSL` to generate a self-signed certificate and inspect its contents.

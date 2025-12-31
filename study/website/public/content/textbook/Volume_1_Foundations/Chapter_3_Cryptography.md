# Volume 1: Foundations of Security
## Chapter 3: Cryptography Engineering

**"Math vs. The World."**

### 1. Introduction
Cryptography is the science of keeping secrets. In software, we almost never *invent* cryptography; we *implement* it. Implementing it wrongly is catastrophic.

### 2. Hashing (One-Way Functions)
**Definition:** Taking input of any size and producing a fixed-size string (Digest). It cannot be reversed.

*   **Properties:**
    1.  **Deterministic:** Same input = Same output.
    2.  **Avalanche Effect:** Changing 1 bit of input changes the whole hash.
    3.  **Collision Resistant:** It should be impossible to find two different inputs with the same hash.
*   **Algorithms:**
    *   *MD5 / SHA-1:* **BROKEN.** Do not use. Collisions found.
    *   *SHA-256:* Industry Standard.
*   **Use Cases:**
    *   Password Storage (with Salt).
    *   File Integrity (Checksums).

### 3. Symmetric Encryption (Shared Secret)
**Definition:** Using the **same key** to Lock (Encrypt) and Unlock (Decrypt).

*   **Analogy:** A house key. You give copies to your family. Anyone with the key can enter.
*   **Algorithms:**
    *   *AES (Advanced Encryption Standard):* The gold standard.
    *   *Modes of Operation:*
        *   *ECB (Electronic Codebook):* **BAD.** Patterns in plain text show in cipher text. (The Penguin image problem).
        *   *GCM (Galois/Counter Mode):* **GOOD.** Provides Encryption AND Integrity (Authenticated Encryption).
*   **The Problem:** Key Distribution. How do I send you the key without the hacker listening?

### 4. Asymmetric Encryption (Public Key)
**Definition:** Two keys. A **Public Key** (Encrypts) and a **Private Key** (Decrypts).

*   **Analogy:** A mailbox.
    *   *Public Key:* The slot on the front. Anyone can drop a letter in.
    *   *Private Key:* The mailman's key. Only he can open the box and read the letters.
*   **Algorithms:** RSA, Elliptic Curve (ECC).
*   **Digital Signatures:** Reversing the process.
    *   If I encrypt with my *Private Key*, and you can decrypt it with my *Public Key*, it proves **I wrote it**. This ensures Integrity and Non-Repudiation.

### 5. HTTPS / TLS Handshake (Putting it together)
How the internet is secured. A mix of both.

1.  **Client Hello:** "I support TLS 1.3 and these Cipher Suites."
2.  **Server Hello:** "Let's use TLS 1.3 and AES-GCM." + **Sends Certificate (Public Key).**
3.  **Key Exchange:** Client uses the Server's Public Key to securely agree on a **Symmetric Session Key**.
4.  **Finished:** Both switch to using the **Symmetric Key** (AES) because it is faster than Asymmetric for sending data (Netflix stream).

### 6. Common Pitfalls
*   **Hardcoding Keys:** `String key = "Secret123";` -> **FAIL.** Use Environment Variables or Key Vaults.
*   **Weak Randomness:** Using `Math.random()` for keys. It is predictable. Use `Secrets.token_hex()` (CSPRNG - Cryptographically Secure Pseudo-Random Number Generator).
*   **Padding Oracle Attacks:** Leaking data by telling the user "Decryption Failed".

---

### 7. Assignment: The Crypto Lab
**Scenario:** You need to securely store user credit cards.

**Task:**
1.  **Design:** Write a pseudo-code function `storeCreditCard(cc_number)`.
    *   Should you Hash it? (No, you need to read it later to charge them).
    *   Should you Encrypt it? (Yes). Which algo?
2.  **Implementation:**
    *   Use an online tool (like CyberChef) or Python.
    *   Take the string "1234-5678-9012-3456".
    *   Encrypt it using **AES-GCM** with a random key.
    *   Record the **Ciphertext** and the **Tag**.
    *   Try to decrypt it by changing one character of the tag. What happens? (Ideally: Auth Fail).

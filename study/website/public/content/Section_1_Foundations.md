# Section 1: Foundations of Software Security
**Target Audience:** Beginners | **Duration:** Days 1-7

Welcome to your first week of Software Security! This section builds the bedrock of your knowledge. We will cover what security is, who we are protecting against, and the fundamental technical concepts you need to know before we get into "hacking" or testing.

---

## Day 1: Introduction to Security Fundamentals

### 1. What is Software Security?
Software security is the practice of designing, building, and maintaining software so that it remains secure even when under attack. It’s not just about adding a firewall; it’s about making sure the code itself doesn’t have "holes" that bad guys can use.

**Detailed Explanation:**
Imagine building a house.
*   **Safety** is making sure the roof doesn't fall on your head (accidents).
*   **Security** is making sure burglars can't pick the lock (malicious attacks).
In software, we want to prevent unauthorized people from stealing data, breaking the system, or changing information.

### 2. The CIA Triad
This is the "Holy Trinity" of information security. Every security decision you make will map back to one of these three.

*   **Confidentiality:** Keeping secrets secret. Only authorized people should see sensitive data.
    *   *Example:* Only you should see your bank balance, not your neighbor.
    *   *Key Tech:* Encryption, Passwords.
*   **Integrity:** Ensuring data hasn't been tampered with. The data must be accurate and unchanged.
    *   *Example:* If you transfer $100, the bank record shouldn't magically change to $1000 or $10.
    *   *Key Tech:* Hashing, Digital Signatures.
*   **Availability:** The system must be up and running when needed.
    *   *Example:* If Amazon is down on Black Friday, they lose money. That's an availability failure.
    *   *Key Tech:* Redundancy, Backups, Protection against DDoS.

> **Things to Keep in Mind:**
> *   Security is a trade-off. Extreme security often reduces usability (e.g., a password that is 100 characters long is secure but annoying).
> *   You cannot be 100% secure. The goal is to reduce *risk* to an acceptable level.

### 3. Security vs. Compliance
*   **Compliance** is following a checklist to meet a law (like GDPR or HIPAA). "Did we do what the government said?"
*   **Security** is actually protecting the data.
*   *Note:* You can be compliant but insecure!

---
### Day 1 Terminology
| Term | Definition |
| :--- | :--- |
| **Asset** | Anything of value you want to protect (User data, code, reputation). |
| **DDoS** | Distributed Denial of Service. An attack that crashes a server by flooding it with traffic. |
| **Risk** | The likelihood that a threat will exploit a vulnerability and cause harm. |

---

## Day 2: The Attackers & The Defenders

### 1. Threat Actors (Who are they?)
We need to know who we are fighting.
*   **Script Kiddies:** Unskilled individuals using tools written by others. Low skill, but dangerous because there are many of them.
*   **Hacktivists:** Hackers motivated by a cause (political, social). e.g., Anonymous.
*   **Cybercriminals:** Motivated by **money**. They steal credit cards, hold data for ransom (Ransomware).
*   **Insiders:** Disgruntled employees or someone who clicked a phishing link. Very dangerous because they already have access!
*   **Nation States:** Government-backed hackers. Highly skilled, unlimited budget. Spying/Cyberwarfare.

### 2. Core Concepts: Vulnerability, Threat, Exploit (The Formula)
This distinction is critical.
*   **Vulnerability (The Weakness):** A flaw in the code. E.g., An unlocked door.
*   **Threat (The Danger):** A person or event that might trigger the flaw. E.g., A burglar walking by.
*   **Exploit (The Action):** The tool or method used to breach the weakness. E.g., Turning the doorknob and walking in.

**Formula:** Risk occurs when a **Threat** uses an **Exploit** against a **Vulnerability**.

### 3. Key Secure Design Principles
*   **Least Privilege:** Give a user/program only the minimum access needed to do their job. If a calculator app asks for your contacts, that violates Least Privilege.
*   **Defense in Depth:** Don't rely on one wall. Have layers. (Password + 2FA + Firewall + Encryption). If one fails, the next catches it.
*   **Security by Design:** Don't add security at the end. Build it in from the start.

> **Things to Keep in Mind:**
> *   "Security through Obscurity" (hiding how your system works) is NOT security. Assume the attacker has your source code.

---
### Day 2 Terminology
| Term | Definition |
| :--- | :--- |
| **Phishing** | Tricking a user into revealing secrets (like clicking a fake email link). |
| **Payload** | The malicious part of the code that runs after an exploit (e.g., the virus itself). |
| **Zero-Day** | A vulnerability that is known to hackers but not yet fixed by the vendor. |

---

## Day 3: Application Security Basics

### 1. Input Validation (Rule #1 of Security)
**"Never Trust User Input."**
If your program expects a number (like age), and the user types a script or a database command, your program should reject it.
*   **Whitelisting (Good):** Only allow known "good" characters (e.g., "Only allow A-Z and 0-9").
*   **Blacklisting (Bad):** Trying to block "bad" characters. You will always miss one.

### 2. Output Encoding
When you display data back to the user, you must "encode" it. This turns special characters into safe text so the browser doesn't execute them as code.
*   *Example:* Turning `<script>` into `&lt;script&gt;`.

### 3. Cryptography Basics
*   **Encryption (Two-way):** Locking data with a key. You can decrypt it if you have the key.
    *   *Usage:* Storing credit card numbers.
*   **Hashing (One-way):** Turning data into a unique string of random characters. You **cannot** reverse it.
    *   *Usage:* Storing Passwords. (We never store actual passwords, only their hash!).

> **Things to Keep in Mind:**
> *   Don't write your own crypto code! Use standard libraries (like AES, SHA-256).

---
### Day 3 Terminology
| Term | Definition |
| :--- | :--- |
| **Plaintext** | Unencrypted data (readable). |
| **Ciphertext** | Encrypted data (unreadable). |
| **Salt** | Random data added to a password before hashing to make it stronger against guessing. |

---

## Day 4: Authentication & Authorization

### 1. Authentication (AuthN) - "Who are you?"
Verifying identity.
*   **Factors:**
    *   Something you **know** (Password).
    *   Something you **have** (Phone, Key card).
    *   Something you **are** (Fingerprint).
*   **MFA (Multi-Factor Authentication):** Using more than one factor. It is MUCH more secure than just a password.

### 2. Authorization (AuthZ) - "What can you do?"
Once we know who you are, what are you allowed to touch?
*   **IDOR (Insecure Direct Object Reference):** A common bug. If my URL is `bank.com/account/123`, and I change it to `bank.com/account/124`, can I see someone else's account? If yes, that's broken authorization.

### 3. Session Management
HTTP is "stateless" (it forgets you after every click). We use **Session IDs** or **Tokens** (like cookies) to remember that you are logged in.
*   *Security Tip:* Session tokens must be random and expire after a while (Log out idle users).

---
### Day 4 Terminology
| Term | Definition |
| :--- | :--- |
| **RBAC** | Role-Based Access Control. Assigning permissions to roles (Admin, Editor, Viewer) rather than individuals. |
| **Brute Force** | Trying every possible password combination until one works. |
| **Cookie** | A small piece of data sent from a website and stored on the user's computer. |

---

## Days 5-7: Common Web Vulnerabilities (The OWASP Top 10)

These days focus on the most common ways websites get hacked.

### Day 5: Injection Attacks (SQLi)
*   **What is it?** An attacker tricks the database into running a command it shouldn't.
*   **Example:** A login form asks for a username.
    *   Normal input: `Alice`
    *   Attacker input: `' OR 1=1 --`
    *   The database sees: "Find user where name is nothing OR 1 equals 1". Since 1 always equals 1, the database says "True!" and logs them in without a password.
*   **Prevention:** Use "Parameterized Queries" (Prepared Statements). This treats user input as text, not executable code.

### Day 6: Cross-Site Scripting (XSS)
*   **What is it?** An attacker puts malicious JavaScript into a website, which then runs in *other users'* browsers.
*   **Types:**
    *   *Stored:* The script is saved in a comment or post. Everyone who views the post gets hacked.
    *   *Reflected:* Sent in a link (phishing). "Click here to see a funny cat."
*   **Impact:** Stealing session cookies (account hijacking).
*   **Prevention:** Input Validation and Output Encoding (see Day 3).

### Day 7: Broken Access Control & Insecure Design
*   **Broken Access Control:** Users acting like Admins.
    *   *Example:* An admin page is at `/admin`. A regular user types that in the URL and gets in because there is no check.
*   **Insecure Design:** Flaws in the logic itself.
    *   *Example:* A "Forgot Password" question asks "What is your favorite color?" This is easily guessable. The design itself is weak, regardless of the code quality.

> **Things to Keep in Mind:**
> *   The OWASP Top 10 is the industry standard list of most critical web risks. Read it regularly!

---
### Days 5-7 Terminology
| Term | Definition |
| :--- | :--- |
| **SQL** | Structured Query Language. The language used to talk to databases. |
| **Sanitization** | Cleaning input data to prevent it from causing harm (e.g., removing dangerous tags). |
| **Client-side vs Server-side** | Client-side code runs on your browser (JavaScript). Server-side runs on the company's computers (Python, Java, PHP). |

---
**End of Section 1.**
You now understand the basics of what security is, the key players, and the most common attacks. In Section 2, we will learn how to **test** for these issues and fix them!

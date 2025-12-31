# Section 2: Security Testing & Applied Skills
**Target Audience:** Beginners | **Duration:** Days 8-14

Welcome to Week 2! Now that you know *what* breaks, we are going to learn *how* to break it (Testing) and how to *prevent* it efficiently (DevSecOps).

---

## Day 8: Introduction to Security Testing

### 1. Why Test for Security?
Developers test functionality ("Does the login button work?"). Security testers test resilience ("Does the login button work if I paste a virus into the username field?").
*   **Goal:** Find vulnerabilities before the bad guys do.

### 2. Functional vs. Non-Functional Testing
*   **Functional:** "Positive Testing." Ensuring the application does what it is supposed to do.
*   **Security (Non-Functional):** "Negative Testing." Ensuring the application does NOT do what it is NOT supposed to do.

### 3. The "Shift Left" Approach
Traditionally, security testing was done at the very end of a project (Right side of the timeline). This is expensive. If you find a bug day before launch, you have to delay launch.
*   **Shift Left:** Moving security testing earlier in the process (to the Left). Catching a bug during the design phase costs basically $0. Catching it in production costs millions.

> **Things to Keep in Mind:**
> *   Security is everyone's responsibility, not just the "Security Team."

---
### Day 8 Terminology
| Term | Definition |
| :--- | :--- |
| **False Positive** | The tool says there is a bug, but there isn't. (Annoying). |
| **False Negative** | The tool says everything is fine, but there IS a bug. (Dangerous). |
| **Bug Bounty** | A program where companies pay hackers to find bugs in their software. |

---

## Day 9: Testing Methodologies (SAST, DAST, SCA)

These are the three pillars of automated security testing.

### 1. SAST (Static Application Security Testing)
*   **What:** "White Box" testing. Analyzing the **Source Code** without running it.
*   **Analogy:** A spell-checker for code. It reads the text and underlines "vulnerabilities."
*   **Pros:** Finds bugs early; points to the exact line of code.
*   **Cons:** Lots of False Positives; can't find runtime issues.

### 2. DAST (Dynamic Application Security Testing)
*   **What:** "Black Box" testing. Testing the **running application** from the outside, like a hacker would.
*   **Analogy:** Hiring a burglar to try and break into your house.
*   **Pros:** Very accurate; finds real-world runtime issues.
*   **Cons:** Running it takes time; doesn't tell you *where* in the code the bug is.

### 3. SCA (Software Composition Analysis)
*   **What:** Checking your **Dependencies** (libraries/packages). Modern code is 80% open-source libraries.
*   **Example:** You use an old version of `Log4j`. SCA will tell you "Hey, that version has a known vulnerability, upgrade to v2.0."

---
### Day 9 Terminology
| Term | Definition |
| :--- | :--- |
| **Dependency** | Third-party code you use in your project (e.g., React, jQuery, Python requests). |
| **CVE** | Common Vulnerabilities and Exposures. A list of known security flaws in software. |

---

## Day 10: Penetration Testing (Pentesting)

### 1. What is a Pentest?
A simulated cyberattack authorized by the company to check for weaknesses. It’s manual, intensive, and deep.

### 2. Phases of a Pentest
1.  **Reconnaissance (Recon):** Gathering info. Finding IP addresses, emails, subdomains.
2.  **Scanning:** Using tools to find open ports and services.
3.  **Exploitation:** Actually breaking in. Using an exploit to gain access.
4.  **Reporting:** The most important part. Writing down what you found and how to fix it.

### 3. Manual vs. Automated
*   **Automated:** Great for finding easy/common bugs (Low hanging fruit).
*   **Manual:** Human intuition. Finding logic flaws that a tool would miss. (e.g., "If I buy -1 items, do I get a refund?").

---
### Day 10 Terminology
| Term | Definition |
| :--- | :--- |
| **Red Team** | The group pretending to be attackers (Offense). |
| **Blue Team** | The group defending the network (Defense). |
| **Scope** | The boundaries of the test. What you are allowed (and NOT allowed) to hack. |

---

## Day 11: Threat Modeling

### 1. What is Threat Modeling?
Brainstorming what could go wrong *before* you write code.
*   **Question:** "What are we building, what can go wrong, and what are we going to do about it?"

### 2. STRIDE Model
A mnemonic to help you remember threats:
*   **S**poofing (Pretending to be someone else).
*   **T**ampering (Changing data).
*   **R**epudiation (Denying you did something. "It wasn't me!").
*   **I**nformation Disclosure (Leaking secrets).
*   **D**enial of Service (Crashing the system).
*   **E**levation of Privilege (Gaining admin rights).

> **Things to Keep in Mind:**
> *   Threat Model early! It's cheaper to fix a design flaw on a whiteboard than in code.

---

## Day 12: Secure Development Lifecycle (SDLC) & DevSecOps

### 1. Making Security Routine
Instead of a "Security Gate" at the end, we integrate security into every step.
*   **DevOps:** Development + Operations (Releasing fast).
*   **DevSecOps:** Development + Security + Operations (Releasing fast AND securely).

### 2. CI/CD Security
*   **Continuous Integration (CI):** Every time a developer saves code, automated tests run.
*   **Security in CI:** We add SAST and SCA tools to the CI pipeline. If high-severity bugs are found, the build **fails**. You cannot deploy.

---
### Day 12 Terminology
| Term | Definition |
| :--- | :--- |
| **Pipeline** | The automated set of steps from writing code to deploying it. |
| **Hardening** | The process of securing a system by reducing its surface of vulnerability (e.g., closing unused ports). |

---

## Day 13: Practical Defense & Tools Overview

### 1. The Toolkit
You don't need to be an expert in all, but know what they are:
*   **Burp Suite / OWASP ZAP:** "Man in the Middle" proxies. They sit between your browser and the server, letting you pause and modify requests. Essential for Pentesting.
*   **SonarQube:** A popular SAST tool for code quality and security.
*   **Nmap:** A network scanner to see what devices/ports are open.

### 2. Secure Headers
Simple configurations you can add to your web server to instantly improve security.
*   *Content-Security-Policy (CSP):* Prevents XSS by blocking unauthorized scripts.
*   *Strict-Transport-Security (HSTS):* Forces the browser to use HTTPS only.

---

## Day 14: Review & Capstone

### 1. The Strategy
Security is a mindset.
*   **Trust Nothing.** (Input Validation)
*   **Assume Breach.** (Defense in Depth)
*   **Test Early.** (Shift Left)

### 2. Capstone "Find the Flaw" Scenario
*Scenario:* You visit a profile page at `example.com/user?id=45`. You see your data.
*   *Test 1:* Change `id=45` to `id=46`. Do you see someone else? -> **IDOR**.
*   *Test 2:* Change `id=45` to `<script>alert(1)</script>`. Does a pop-up appear? -> **XSS**.
*   *Test 3:* Change `id=45` to `' OR 1=1`. Does the page crash or show all users? -> **SQL Injection**.

### 3. Next Steps
*   **Practice:** Try "Capture The Flag" (CTF) games on sites like *HackTheBox*, *TryHackMe*, or *OWASP Juice Shop*.
*   **Certifications:** Security+, CEH, OSCP (for advanced).

---
**Congratulations!**
You have completed the 14-day crash course. You now possess the vocabulary and understanding to dive deeper into any of these topics.

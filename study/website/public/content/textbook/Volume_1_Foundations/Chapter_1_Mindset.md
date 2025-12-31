# Volume 1: Foundations of Security
## Chapter 1: The Security Mindset

**"Security is not a product, but a process." - Bruce Schneier**

### 1. Introduction
Welcome to the detailed study of Software Security. In this chapter, we move beyond simple definitions to understand the *philosophy* and *metrics* of security. It is not enough to know "SQL Injection is bad"; you must understand *why* it poses a risk to the business and how to measure that risk.

### 2. Core Concepts (The CIA Triad)
The CIA Triad is the model we use to guide policies for information security within an organization.

#### 2.1 Confidentiality
*   **Definition:** Preserving authorized restrictions on information access and disclosure.
*   **The Nuance:** It's not just about encryption. It's about *existence*.
*   **Example:** If a login page returns "Incorrect Password" vs "User Not Found", it violates confidentiality by revealing which users exist.
*   **Testing:**
    *   *Check:* Can I see data I shouldn't? (IDOR).
    *   *Check:* Are error messages too verbose? (Stack traces).
    *   *Check:* Is data encrypted at rest (Database) and in transit (TLS)?

#### 2.2 Integrity
*   **Definition:** Guarding against improper information modification or destruction.
*   **The Nuance:** Assurance of non-repudiation and authenticity.
*   **Example:** A "man-in-the-middle" modifies a bank transfer amount. The data was stolen (Confidentiality breach) AND changed (Integrity breach).
*   **Testing:**
    *   *Check:* Can I change a hidden form field (e.g., price) before submitting?
    *   *Check:* Do we use Checksums/Hashes to verify file downloads?

#### 2.3 Availability
*   **Definition:** Ensuring timely and reliable access to and use of information.
*   **The Nuance:** Security controls themselves can harm availability (e.g., locking out a valid user after 3 wrong tries).
*   **Example:** Ransomware encrypting a hospital's database.
*   **Testing:**
    *   *Check:* Rate limiting (Stopping DDoS).
    *   *Check:* Disaster Recovery plans.

### 3. AAA Framework (AuthN, AuthZ, Accounting)
Often confused, but distinct.

1.  **Authentication (AuthN):** *Who are you?*
    *   Verified by: Knowledge (Password), Possession (Token), Inherence (Bio).
2.  **Authorization (AuthZ):** *What can you do?*
    *   Verified by: Permissions, Roles (RBAC), Attributes (ABAC).
3.  **Accounting (Auditing):** *What did you do?*
    *   Verified by: Logs. "User X deleted File Y at 10:00 AM".

### 4. Risk Management (Measuring Danger)
We cannot fix everything. We must prioritize based on Risk.

**Formula:** `Risk = Likelihood x Impact`

#### 4.1 CVSS (Common Vulnerability Scoring System)
The industry standard 0-10 score.
*   **Base Metrics:**
    *   *Attack Vector (AV):* Network (Remote) vs Local (Physical).
    *   *Attack Complexity (AC):* Low (Easy) vs High (Hard).
    *   *Privileges Required (PR):* None (Unauth) vs High (Admin).
    *   *User Interaction (UI):* None vs Required (Phishing).
*   **Example:** A Remote Code Execution (RCE) that requires no login and no user interaction = **10.0 (Critical)**.

#### 4.2 DREAD Model (Older but useful)
*   **D**amage potential
*   **R**eproducibility
*   **E**xploitability
*   **A**ffected users
*   **D**iscoverability

---

### 5. Assignment: The Risk Analyst
**Scenario:** You are auditing a Todo List application. You find two bugs:
1.  **Bug A:** An attacker can crash the server by sending a 1GB text file. (Availability).
2.  **Bug B:** A user can see their own password in `view source` (Confidentiality).

**Task:**
1.  Calculate the **Risk Impact** for both.
    *   *Hint:* Does Bug A obtain data? Does Bug B affect all users or just the one who is already logged in?
2.  Which one do you fix first? why?
3.  Write a 1-paragraph "Executive Summary" explaining the chosen bug to your boss.

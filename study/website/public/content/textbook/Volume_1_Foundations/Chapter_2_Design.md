# Volume 1: Foundations of Security
## Chapter 2: Secure Design Principles

**"You can't patch a bad design."**

### 1. Introduction
Vulnerabilities often stem not from code errors (bugs) but from design flaws. If you architect a building with no fire exits, no amount of "code review" on the doorknobs will make it safe. These principles, established by Saltzer and Schroeder (1975), still hold true.

### 2. The Principle of Least Privilege (PoLP)
**Definition:** Every program and every user should operate using the *least* set of privileges necessary to complete the job.

*   **Deep Dive:**
    *   *Process Level:* Does your Web Server run as `root`? It shouldn't. If hacked, the attacker becomes root. It should run as `www-data`.
    *   *Database Level:* Does your app connect to the DB as `sa` (System Admin)? It should connect as `app_user` with only `SELECT/INSERT/UPDATE` rights, and NO `DROP TABLE` rights.
*   **Testing:**
    *   Log in as a standard user. Try to access `/admin`.
    *   Check process owners: `ps aux | grep apache`.

### 3. Defense in Depth (Layered Security)
**Definition:** Using multiple, redundant defensive measures.

*   ** The Onion Model:**
    1.  **Outer Layer:** Firewall (Blocks bad IPs).
    2.  **Middle Layer:** WAF (Web App Firewall) blocks attacks like SQLi.
    3.  **Inner Layer:** Input Validation in Code (Sanitizes data).
    4.  **Core:** Database Encryption (Protects data if all else fails).
*   **Why?** Because one layer *will* fail.

### 4. Economy of Mechanism (Keep It Simple)
**Definition:** Security mechanisms should be as simple and small as possible.

*   **Concept:** Complexity is the enemy of security. More code = more bugs.
*   **Example:** A complex custom authentication system vs using a standard library (like OAuth). The custom one is harder to audit and likely has flaws.
*   **Testing:**
    *   Review the architecture. Is there "Dead Code"? Remove it.

### 5. Open Design (Avoid Security by Obscurity)
**Definition:** The security of a mechanism should not depend on the secrecy of its implementation or its components.

*   **Concept:** Assume the attacker has your source code.
*   **Example:** Hiding the admin panel at `/super-secret-admin` is NOT security. A scanner will find it. Protecting it with a strong password IS security.
*   **Kerckhoffs's Principle:** A cryptosystem should be secure even if everything about the system, except the key, is public knowledge.

### 6. Fail-Safe Defaults
**Definition:** The default access decision must be **Deny**, not **Allow**.

*   **Scenario:** A user tries to open a file. The code crashes before checking permissions.
    *   *Fail-Safe:* Access is Denied.
    *   *Fail-Open:* Access is Granted. (Catastrophic).
*   **Testing:**
    *   What happens if the database is down? Does the app reveal error logs?
    *   What happens if the firewall crashes? Does it Open all ports or Close all ports?

---

### 7. Assignment: The Architect's Review
**Scenario:** You are reviewing a proposed architecture for a "Medical Records System".
*   **Prop 1:** "We will put the database on the same server as the web app to make it faster."
*   **Prop 2:** "To make it easy for doctors, if they forget their password, we will email them their current password in plain text."
*   **Prop 3:** "We will use a custom encryption algorithm invented by our lead dev, Bob."

**Task:**
1.  Identify which Principle is violated by each proposal.
2.  Rewrite the proposal to be secure.
    *   *Example:* For Prop 3, "Violates Open Design. Solution: Use AES-256."

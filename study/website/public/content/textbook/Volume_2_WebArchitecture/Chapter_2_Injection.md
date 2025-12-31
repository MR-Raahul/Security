# Volume 2: Web Security Architecture
## Chapter 2: Injection Attacks (The Encyclopedia)

**"Untrusted input is code waiting to happen."**

### 1. Introduction
Injection happens when an application takes user input and blindly adds it to a command (SQL, LDAP, OS) without validation. The interpreter gets confused: "Is this data, or is this an instruction?"

### 2. SQL Injection (SQLi)
Manipulating the database query.

#### 2.1 Classic (Union-Based)
*   **Code:** `SELECT * FROM users WHERE id = ` + user_input
*   **Attack:** `1 UNION SELECT username, password FROM users`
*   **Result:** The application merges your result (passwords) with the normal result (id 1) and displays both.

#### 2.2 Blind SQLi (Boolean)
*   **Scenario:** The app doesn't show data. It only says "User Found" or "User Not Found".
*   **Attack:** We ask Yes/No questions.
    *   `id=1 AND (SELECT substring(password, 1, 1) FROM users) = 'a'`
    *   *Response:* "User Found" -> "Aha! The first letter is 'a'!"
    *   *Response:* "User Not Found" -> "Okay, let's try 'b'."
*   **Tool:** `sqlmap` automates this because doing it manually takes forever.

#### 2.3 Blind SQLi (Time-Based)
*   **Scenario:** The app shows absolutely nothing distinct.
*   **Attack:** Make the database **sleep**.
    *   `id=1; IF (1=1) WAITFOR DELAY '0:0:5'`
    *   *Observation:* if the page takes 5 seconds to load, we know our query ran.

### 3. Command Injection (OS)
Executing shell commands on the server.
*   **Code:** `system("ping " + user_input)`
*   **Attack:** `8.8.8.8; cat /etc/passwd`
*   **Result:** The server pings Google, stays alive, and then dumps its password file.

### 4. LDAP Injection
Attacking authentication directories (like Active Directory).
*   **Code:** `(&(user=input)(pass=input))`
*   **Attack:** `user = *)((`
*   **Result:** Bypassing login checks.

---

### 5. Assignment: The Injector
**Scenario:** A specialized vulnerability lab (like DVWA or PortSwigger).

**Task:**
1.  **Manual Test:**
    *   Find a search bar.
    *   Type `'` (Single Quote).
    *   Does it crash? "Fatal Error: Syntax..." -> **Vulnerable.**
2.  **Fix It:**
    *   Look at this vulnerable PHP code:
        ```php
        $id = $_GET['id'];
        $query = "SELECT * FROM users WHERE id = $id";
        ```
    *   Rewrite it using **PDO (Prepared Statements)**.
    *   *Hint:* `prepare('SELECT ... WHERE id = :id')`

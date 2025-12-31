# Volume 2: Web Security Architecture
## Chapter 1: Anatomy of the Web

**"The web is duct tape and dreams."**

### 1. Introduction
To hack the web, you must know how it talks. HTTP (HyperText Transfer Protocol) is the language. It is stateless, text-based, and deceptively simple.

### 2. HTTP Internals
#### 2.1 The Request
When you click a link, your browser sends this text block:
```http
GET /profile?id=123 HTTP/1.1
Host: example.com
User-Agent: Mozilla/5.0...
Cookie: session_id=abc12345
Accept: text/html
```
*   **Method (GET):** "Give me data."
    *   *POST:* "Take this data" (Login forms).
    *   *PUT:* "Replace this file."
    *   *DELETE:* "Remove this."
*   **Headers:** Metadata. *Host* is mandatory in HTTP/1.1. *Cookie* is how we stay logged in.

#### 2.2 The Response
The server replies:
```http
HTTP/1.1 200 OK
Server: Apache/2.4
Set-Cookie: session_id=abc12345; Secure; HttpOnly
Content-Type: text/html

<html>...</html>
```
*   **Status Codes:**
    *   200 (OK).
    *   301/302 (Redirect).
    *   401 (Unauthorized - Login needed).
    *   403 (Forbidden - Login worked, but you have no rights).
    *   500 (Server Error - You likely broke something).

### 3. Cookies & Sessions (The State)
Since HTTP is stateless, we need a way to remember "This is Alice."
1.  **Creation:** Alice logs in. Server generates `session_id=X`.
2.  **Storage:** Browser saves it in the Cookie Jar.
3.  **Transmission:** Browser sends `Cookie: session_id=X` on *every subsequent request*.

#### 3.1 Security Flags
*   **Secure:** Cookie is ONLY sent over HTTPS. (Prevents Wiretapping).
*   **HttpOnly:** JavaScript cannot read the cookie. (Prevents XSS stealing it).
*   **SameSite:** Controls sending cookies on cross-site requests. (Prevents CSRF).

### 4. Same-Origin Policy (SOP)
The most critical security model in browsers.
*   **Rule:** A script loaded from `evil.com` CANNOT read data from `bank.com`.
*   **Origin:** Defined by `Protocol + Domain + Port`.
    *   `https://google.com` != `http://google.com` (Different Protocol).
    *   `https://google.com` != `https://mail.google.com` (Different Subdomain).

#### 4.1 CORS (Cross-Origin Resource Sharing)
The exception to SOP.
*   If `api.bank.com` wants to let `bank.com` read data, it sends a header:
    `Access-Control-Allow-Origin: https://bank.com`
*   **Danger:** `Access-Control-Allow-Origin: *` (Wildcard). This means *anyone* (even `evil.com`) can read your data.

---

### 5. Assignment: The Traffic Analyst
**Scenario:** You have `curl` or Postman installed.

**Task:**
1.  **Analyze Headers:**
    *   Run `curl -I https://google.com`
    *   What Server software are they using? (Are they hiding it?)
    *   Look for `Set-Cookie`. Does it have the `Secure` flag?
2.  **Spoofing:**
    *   Use curl to pretend to be an iPhone.
    *   `curl -A "Mozilla/5.0 (iPhone; CPU iPhone OS...)" https://httpbin.org/user-agent`
    *   Verify the server thinks you are mobile.
3.  **Auth Bypass (Theory):**
    *   If you see a cookie `IsAdmin=False`, what would happen if you edited it to `IsAdmin=True` and sent the request? (This is called "Cookie Tampering").

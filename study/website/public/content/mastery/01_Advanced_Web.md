# Mastery Module 1: Advanced Web Security
**Level:** Expert

Beyond the Top 10, these are the complex attacks that compromise modern applications.

## 1. Server-Side Request Forgery (SSRF)
*   **Concept:** Tricking a server into making a request on your behalf.
*   **Attack Vector:** You give a website an image URL to upload. Instead of an image, you feed it `http://localhost:8080/admin`. The server fetches its own admin page and shows it to you.
*   **Cloud Danger:** Hitting the AWS Metadata service (`http://169.254.169.254/...`) to steal IAM credentials.

## 2. Insecure Deserialization
*   **Concept:** Objects in code (like a User object) are often converted to a stream of bytes (Serialized) to be sent over the network.
*   **Attack:** If the application trusts this stream blindly, an attacker can manipulate the bytes. When the server turns it back into an object (Deserializes), it executes malicious code embedded in the object.
*   **Impact:** Remote Code Execution (RCE) - The holy grail of hacking.

## 3. HTTP Request Smuggling
*   **Concept:** When the Frontend server (Load Balancer) and Backend server disagree on where one request ends and the next begins.
*   **Result:** An attacker can "smuggle" a malicious request that gets attached to the *next* victim user's request. You could steal their cookies or redirect them to a phishing site.

## 4. WebSocket Attacks
*   **Concept:** WebSockets provide a persistent connection. Unlike HTTP, they often lack the rigorous checks (like CSRF tokens) found in standard requests.
*   **Attack:** Cross-Site WebSocket Hijacking (CSWSH). Similar to CSRF but for sockets.

---
** Mastery Challenge:**
Setup a local lab with *PortSwigger Web Security Academy* and solve one "Expert" level SSRF lab.

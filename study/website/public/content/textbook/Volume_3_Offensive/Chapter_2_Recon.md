# Volume 3: Offensive Security & Testing
## Chapter 2: Reconnaissance (Deep Dive)

**"If you know the enemy and know yourself, you need not fear the result of a hundred battles." - Sun Tzu**

### 1. Passive Reconnaissance (OSINT)
Open Source Intelligence.
*   **Google Dorking:** Using advanced search operators.
    *   `site:target.com filetype:pdf "confidential"` -> Finds leaked docs.
    *   `site:github.com "target.com" password` -> Finds leaked keys.
*   **Shodan.io:** The search engine for IoT. Finds servers, webcams, industrial control systems.
*   **The Harvester:** A tool that scrapes emails and subdomains from public sources.

### 2. DNS Enumeration
Finding all the subdomains.
*   **Zone Transfer (AXFR):** Asking the DNS server "Give me everything." (Rarely works now).
*   **Brute Force:** Trying `api.target.com`, `dev.target.com`, `staging.target.com`.
*   **Tool:** `Sublist3r` or `Amass`.

### 3. Active Scanning (Nmap)
The art of port scanning.
*   **TCP Connect Scan (-sT):** Completes the handshake (SYN -> SYN-ACK -> ACK). Stable but noisy (Logged).
*   **SYN Scan (-sS):** "Stealth" scan. Sends SYN, gets SYN-ACK, sends RST (Reset). Does not complete the connection. Faster and quieter.
*   **Service Version Detection (-sV):** Interrogates the service to find its version. "Apache 2.4.7".

### 4. Vulnerability Scanning
Using robots to find low-hanging fruit.
*   **Nessus / OpenVAS:** Enterprise scanners. They have a database of 50,000+ signatures.
    *   *Pro:* Catches unpatched software instantly.
    *   *Con:* Cannot find "Logic Bugs" (e.g., "I can buy an item for $0").

---

### 5. Assignment: The Profiler
**Scenario:** Use `hackthebox.eu` (free account) or a local VM.

**Task:**
1.  **Passive:** Pick a Bug Bounty program (e.g., Yahoo). Go to Google. Type `site:yahoo.com filetype:php`. Do you see old pages?
2.  **Active:** Run Nmap on your localhost.
    *   `nmap -p- 127.0.0.1` (Scan ALL 65535 ports, not just top 1000).
    *   Did you find anything new?

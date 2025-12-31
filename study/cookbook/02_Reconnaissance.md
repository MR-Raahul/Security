# Cookbook: Reconnaissance (Finding the Target)

**Goal:** Map out the target before we touch it.
**Warning:** Only run these on systems you own (Metasploitable).

## 1. Nmap (Network Mapper)
The king of scanners. It finds open ports and services.

**Command:**
```bash
nmap -sC -sV -oN scan.txt 192.168.56.101
```

**Breakdown:**
*   `nmap`: The tool name.
*   `-sC`: "Script Scan". Runs default scripts to find common easy info (like "Anonymous Login allowed").
*   `-sV`: "Version Scan". Tries to guess the version of software (e.g., "Apache 2.2.8").
*   `-oN scan.txt`: "Output Normal". Saves the results to a file named `scan.txt` so you can read it later.
*   `192.168.56.101`: The target IP (Replace with your victim IP).

**Expected Output:**
You will see a list like:
`21/tcp open ftp vsftpd 2.3.4`
`80/tcp open http Apache httpd 2.2.8`

## 2. GoBuster (Finding Hidden Files)
If the web server is open (Port 80), what files are on it?

**Command:**
```bash
gobuster dir -u http://192.168.56.101 -w /usr/share/wordlists/dirb/common.txt
```

**Breakdown:**
*   `gobuster`: The tool.
*   `dir`: "Directory" mode.
*   `-u ...`: The URL target.
*   `-w ...`: "Wordlist". A text file containing thousands of common filenames (admin, login, backup, secret). GoBuster tries them all.

**Expected Output:**
`/admin (Status: 200)` -> Found!
`/uploads (Status: 301)` -> Redirect.

## 3. Nikto (Web Vulnerability Scanner)
A noisy but useful scanner for outdated servers.

**Command:**
```bash
nikto -h http://192.168.56.101
```

**Breakdown:**
*   `-h`: Host.

**Expected Output:**
`+ Server: Apache/2.2.8`
`+ /phpinfo.php: Found.`

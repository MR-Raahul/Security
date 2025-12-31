# Advanced Cookbook: Privilege Escalation (PrivEsc)

**You are `www-data`. You want to be `root`.**

## 1. SUID Binaries
Files that run with file owner permissions (usually root), not user permissions.
*   **Find them:** `find / -perm -u=s -type f 2>/dev/null`
*   **Exploit:** If `python` has SUID:
    ```bash
    python -c 'import os; os.execl("/bin/sh", "sh", "-p")'
    # Boom, root shell.
    ```
*   **Check:** [GTFOBins](https://gtfobins.github.io/) is the bible for this.

## 2. Kernel Exploits (Dirty Cow)
*   **Check OS:** `uname -a`
*   **Search ExploitDB:** If the kernel is old (e.g., Linux 2.6), compile a known C exploit (`dirtycow.c`), run it, and overwrite `/etc/passwd`.

## 3. Crontabs
*   Does a script run every minute as root?
*   Can you write to that script?
*   If yes, replace the script content with a reverse shell. Wait 1 minute. Root shell.

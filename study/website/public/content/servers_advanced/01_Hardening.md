# Advanced Infrastructure: Server Hardening

**Default is Insecure. Lock it down.**

## 1. SSH Hardening
The default SSH config allows passwords. Bad.
*   **File:** `/etc/ssh/sshd_config`
    *   `PermitRootLogin no`: Never let root log in directly. Login as a user, then `sudo`.
    *   `PasswordAuthentication no`: Keys only.
    *   `AllowUsers john`: Only specific users.

## 2. Firewalls (UFW / IPtables)
*   **UFW (Uncomplicated Firewall):**
    ```bash
    ufw default deny incoming
    ufw allow ssh
    ufw allow http
    ufw enable
    ```
    Now, everything else is blocked.

## 3. SELinux (Security Enhanced Linux)
Created by the NSA. It adds "Mandatory Access Control".
*   Even if a hacker becomes `root`, SELinux says "Wait, why is the Apache process trying to read `/etc/shadow`? That's not in its policy." And blocks it.
*   **Modes:** Enforcing (Block) vs Permissive (Log only).

## 4. Fail2Ban
Scans logs for failed login attempts. If IP `1.2.3.4` fails password 5 times, Fail2Ban adds a firewall rule to block them for 1 hour.

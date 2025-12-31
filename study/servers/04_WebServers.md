# Server Mastery: Web Servers

**The invisible waiter.**

## 1. How a Web Server Works
1.  **Listen:** The software (Apache/Nginx) sits on Port 80 waiting.
2.  **Request:** A browser sends "GET /index.html".
3.  **Process:** The server looks in `/var/www/html/` for `index.html`.
4.  **Response:** It sends the file content back.

## 2. Apache vs Nginx
*   **Apache:** The old reliable. Flexible, uses `.htaccess` files for per-folder configuration.
*   **Nginx (pronounced Engine-X):** The speed demon. Handles thousands of connections better. Often used as a "Reverse Proxy" (sits in front of other servers).

## 3. Logs (The Security Camera)
Every request is recorded. This is how we catch hackers.
*   **Access Log:** `/var/log/apache2/access.log`.
    *   *Entry:* `192.168.1.5 - "GET /admin.php" 404` -> Someone tried to access admin panel and failed.
*   **Error Log:** `/var/log/apache2/error.log`. System crashes or PHP errors.

## 4. SSH (Secure Shell)
How you control the server remotely.
2.  **Command:** `ssh user@192.168.1.50`
3.  **Key-Based Auth:** Instead of passwords, you put your Public Key on the server. The server locks the door with it, and only your Private Key can open it. This is much safer than passwords.

## 5. Systemd (Services)
How to make sure the web server starts when the computer turns on.
*   `systemctl start apache2`: Turn it on now.
*   `systemctl enable apache2`: Turn it on automatically at boot.
*   `systemctl status apache2`: Is it running or crashed?

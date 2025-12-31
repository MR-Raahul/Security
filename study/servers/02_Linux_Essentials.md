# Server Mastery: Linux Essentials

**Why Linux?**
96.3% of the world's top 1 million servers run Linux. It is free, stable, and transparent.

## 1. The Kernel vs The Shell
*   **The Kernel:** The core. It talks to the CPU and RAM. You never touch this directly.
*   **The Shell (Bash/Zsh):** The interface. You type commands, the Shell interprets them and tells the Kernel what to do.

## 2. The File System Hierarchy
Windows has `C:\`. Linux has `/` (Root).
*   `/` (Root): The start of everything.
*   `/home`: Where user files live (like "My Documents"). e.g., `/home/john`.
*   `/etc`: **Etc**etera. Configuration files. If you want to change settings, look here.
*   `/var`: **Var**iable data. Logs, websites (`/var/www/html`), databases. Things that grow.
*   `/bin`: **Bin**aries. Programs like `ls` and `cp` live here.
*   `/tmp`: **T**e**mp**orary. Deleted when computer restarts.

## 3. Users and Permissions
Linux is multi-user.
*   **Root:** The God user. Can delete everything. Be careful.
*   **Permissions:** Every file has 3 groups: Owner, Group, Everyone.
    *   `r`: Read.
    *   `w`: Write.
    *   `x`: Execute (Run as program).
    *   *Example:* `rwx-r--r--` means Owner can do all, Group can read, Everyone can read.

## 4. Package Managers
How to install software. No "App Store".
*   **apt** (Debian/Ubuntu): `apt install python`
*   **yum/dnf** (RedHat/CentOS): `yum install python`

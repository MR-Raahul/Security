# Cookbook: Lab Setup (The Hacking Station)

**Goal:** effectively create a safe, isolated environment where you can hack without going to jail.

## Step 1: Install VirtualBox
VirtualBox lets you run a "fake computer" (Virtual Machine) inside your real computer.
1.  **Download:** Go to [virtualbox.org](https://www.virtualbox.org/) and download the "Platform Package" for your OS.
2.  **Install:** Run the installer. Click "Next" until finished.

## Step 2: Install Kali Linux (The Attacker)
Kali is a version of Linux pre-installed with every hacking tool you need.
1.  **Download:** Go to [kali.org/get-kali](https://www.kali.org/get-kali/).
2.  **Choose:** "Virtual Machines" (Pre-built image).
3.  **Download:** The VirtualBox 64-bit version.
4.  **Import:** Double-click the downloaded `.vbox` file. It will appear in VirtualBox.
5.  **Start:** Select "Kali-Linux" in VirtualBox and click the green "Start" arrow.
    *   *Username:* `kali`
    *   *Password:* `kali`

## Step 3: Install Metasploitable (The Victim)
Metasploitable is a server intentionally full of holes. We will attack this.
1.  **Download:** Search for "Metasploitable 2 Download" (SourceForge link is standard).
2.  **Unzip:** Extract the downloaded file.
3.  **Create VM:**
    *   In VirtualBox, click "New".
    *   Name: "Metasploitable".
    *   Type: Linux / Ubuntu (64-bit).
    *   *Hard Disk:* Choose "Use an existing virtual hard disk file" and select the `.vmdk` file you unzipped.
4.  **Network Setup (Crucial):**
    *   Go to Settings > Network.
    *   Change "Attached to" from "NAT" to "Host-only Adapter".
    *   *Why?* This ensures the victim machine creates a private network with your Kali machine and cannot be hacked by the outside internet.
5.  **Start:**
    *   *Username:* `msfadmin`
    *   *Password:* `msfadmin`

## Step 4: Verify Connectivity
1.  On Metasploitable: Type `ifconfig`. Note the IP address (e.g., `192.168.56.101`).
2.  On Kali: Open Terminal. Type `ping 192.168.56.101`.
    *   If you see "bytes from...", you are ready to hack!

# Server Mastery: Hardware & Connectivity

**The Physical Reality.**
Before it is "The Cloud", it is a box of metal in a cold room.

## 1. What is a Server?
A server is just a computer designed to never turn off.
*   **CPU (Processor):** The Brain. Servers have massive CPUs (Xeon/EPYC) with 64+ cores to handle thousands of users at once.
*   **RAM (Memory):** The Workbench. Fast, temporary storage. Servers have 256GB+ RAM to keep databases in memory for speed.
*   **Storage (HDD/SSD):** The File Cabinet.
    *   **RAID:** "Redundant Array of Independent Disks". Plugging 5 hard drives together. If one breaks, the data is still safe on the others.

## 2. Connectivity (How the Internet Works)
*   **NIC (Network Interface Card):** The plug where the ethernet cable goes.
*   **MAC Address:** Examples: `00:1A:2B:3C:4D:5E`. The physical ID burned into the card. Permanent.
*   **IP Address:** Examples: `192.168.1.50`. The logical address assigned by the router. Changeable.
*   **Router:** The traffic cop. It connects your Local Area Network (LAN) to the Wide Area Network (WAN/Internet).
*   **Switch:** A power strip for internet cables. Connects many computers in the same office together.

## 3. Ports (The Doors)
An IP address finds the *House* (Computer). A Port finds the *Room* (Application).
*   **Port 80:** HTTP (Web).
*   **Port 443:** HTTPS (Secure Web).
*   **Port 22:** SSH (Remote Control).
*   **Port 3306:** MySQL (Database).

**Visual:**
`192.168.1.5` -> Arrive at the server.
`192.168.1.5:80` -> Knock on door 80. The Web Server answers.

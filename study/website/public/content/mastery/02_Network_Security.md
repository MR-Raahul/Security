# Mastery Module 2: Network Security Engineering
**Level:** Expert

Understanding the pipes that carry the data. If you own the network, you own the data.

## 1. Deep Packet Analysis (Wireshark)
*   **Skill:** Reading raw PCAP files.
*   **The Handshake:** Understanding the TCP 3-Way Handshake (SYN, SYN-ACK, ACK) is crucial.
    *   *Attack:* SYN Flood (DDoS). Sending thousands of SYN packets but never replying to the SYN-ACK, exhausting server resources.

## 2. Protocols & Weaknesses
*   **ARP (Address Resolution Protocol):** Maps IP addresses to MAC addresses.
    *   *Attack:* ARP Spoofing. Telling a computer "I am the Router." All traffic then flows through you (Man-in-the-Middle).
*   **DNS (Domain Name System):** The phonebook of the internet.
    *   *Attack:* DNS Poisoning. Tricking a DNS server into saving a fake record. Users typing `google.com` go to your fake site.
*   **BGP (Border Gateway Protocol):** How the internet routes traffic between ISPs.
    *   *Attack:* BGP Hijacking. Announcing false routes to "steal" internet traffic for a region.

## 3. IDS vs IPS vs Firewalls
*   **Firewall:** A bouncer. allow/block traffic based on rules (IP, Port).
*   **IDS (Intrusion Detection System):** A camera. Watches traffic and alerts on suspicious patterns (Signature-based or Anomaly-based).
*   **IPS (Intrusion Prevention System):** A guard dog. Watches traffic and *stops* it if it looks bad.

---
**Mastery Challenge:**
Download Wireshark. Capture your own traffic while logging into a (HTTP) site. Find the password in the packet.

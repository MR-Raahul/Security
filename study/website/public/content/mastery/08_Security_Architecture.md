# Mastery Module 8: Security Architecture
**Level:** Expert

Building the castle so it doesn't need to be patched later.

## 1. Zero Trust Architecture
*   **Old Way:** "Trust but Verify." Once you are inside the VPN, you can touch everything.
*   **New Way (Zero Trust):** "Never Trust, Always Verify." Every request, even from inside the office, must be authenticated and authorized. Access depends on User, Device Health, and Context.

## 2. Defense in Depth (Enterprise Scale)
*   **Endpoint:** EDR (Endpoint Detection and Response) on laptops.
*   **Network:** Segmentation. HR computers cannot talk to Engineering servers.
*   **Application:** WAF (Web Application Firewall) blocking attacks.
*   **Data:** Encryption at Rest and in Transit.

## 3. Threat Modeling at Scale
*   How do you review 100 features a week?
*   **Paved Roads:** Create secure-by-default libraries. If developers use the standard "DatabaseConnector" library, they are automatically protected against SQL Injection. They don't need to know how it works.

---
**Mastery Challenge:**
Design a high-level architecture diagram for a banking app using Zero Trust principles.

# Mastery Module 5: Cloud Security (AWS/Azure/GCP)
**Level:** Expert

The cloud is just someone else's computer, but with 1000x more configuration options.

## 1. The Shared Responsibility Model
*   **Provider (AWS):** Responsible for security **OF** the cloud (Hardware, Data Centers).
*   **Customer (You):** Responsible for security **IN** the cloud (OS patching, Firewall rules, Permissions).
*   *Most Hacks:* Customer misconfiguration (e.g., leaving an S3 bucket public).

## 2. IAM (Identity and Access Management)
*   The heart of cloud security. Who can do what?
*   **Principle of Least Privilege:** Crucial here. A "Lambda Function" should not have "AdminAccess."
*   **Roles vs Users:** Prefer assuming Roles (temporary credentials) over long-term User Access Keys.

## 3. Serverless & Containers
*   **Docker/Kubernetes:**
    *   *Escape:* Breaking out of a container to access the Host OS.
    *   *Secrets Management:* Don't hardcode API keys in Dockerfiles.
*   **Serverless (Lambda):**
    *   *Event Injection:* Attacking the data triggering the function.
    *   *DoS:* Triggering the function millions of times to bankrupt the victim (Wallet Denial of Service).

---
**Mastery Challenge:**
Audit a sample AWS Policy JSON file and identify over-permissive actions (e.g., `s3:*`).

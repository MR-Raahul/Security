# Advanced Infrastructure: Infrastructure as Code (IaC)

**Treat servers like software.**

## 1. Docker (Containers)
*   **Concept:** Instead of installing Python, Libraries, and App on the server, you bundle them into a "Image".
*   **Warning:** Authenticated users in the `docker` group are effectively root.
*   **Security:**
    *   Don't run containers as root (`USER app` in Dockerfile).
    *   Use minimal base images (Alpine).

## 2. Kubernetes (K8s) (Orchestration)
Managing 1,000 containers at once.
*   **Pod:** One or more containers running together.
*   **Secrets:** Encrypted storage for API keys. NEVER put keys in environment variables if possible.
*   **RBAC:** Who can deploy apps?

## 3. Terraform
Writing code to build the cloud.
*   Instead of clicking buttons in AWS Console, you write:
    ```hcl
    resource "aws_s3_bucket" "b" {
      bucket = "my-bucket"
      acl    = "private"
    }
    ```
*   **Benefit:** You can scan this code with SAST tools (tfsec) BEFORE you deploy insecure cloud resources.

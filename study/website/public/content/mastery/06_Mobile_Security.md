# Mastery Module 6: Mobile Security (Android/iOS)
**Level:** Expert

## 1. Architecture
*   **Sandboxing:** Apps cannot see each other's data files.
*   **Permissions:** Manifest files (Android) and Plist (iOS) declare what the app needs (Camera, Contacts).

## 2. Storage Insecurity
*   Developers often store sensitive data (tokens, passwords) in:
    *   `SharedPreferences` (Android XML files) - insecure if rooted.
    *   Code (Hardcoded strings).
    *   Logs (Logcat).

## 3. Analysis Types
*   **Static Analysis:** Decompiling the APK/IPA file (using tools like `jadx` or `MobSF`) to read the source code.
*   **Dynamic Analysis:** Running the app on a rooted device/emulator and hooking functions (using **Frida**) to change behavior in real-time.
    *   *Example:* Hooking the "checkPassword" function to always return `True`.

---
**Mastery Challenge:**
Download "InsecureBankv2.apk" and find the hardcoded server IP address using a decompiler.

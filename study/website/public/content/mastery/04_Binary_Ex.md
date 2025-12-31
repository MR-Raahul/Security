# Mastery Module 4: Binary Exploitation & Reverse Engineering
**Level:** Expert

Reading code that has no source files. The art of memory corruption.

## 1. The Stack & The Heap
*   **Memory Management:** How programs store variables in RAM.
*   **Buffer Overflow:** Writing more data into a buffer than it can hold. The extra data spills over into adjacent memory, overwriting return addresses.
    *   *Goal:* Overwrite the "Return Instruction Pointer" (RIP/EIP) to point to your malicious code (Shellcode) instead of the normal function end.

## 2. Protection Mechanisms (How OS fights back)
*   **ASLR (Address Space Layout Randomization):** Randomizing where the program loads in memory every time. Makes guessing addresses hard.
*   **DEP / NX (Data Execution Prevention):** Marking the Stack as "Non-Executable." Even if you put shellcode there, the CPU refuses to run it.
*   **Canaries:** Placing a random value before the return address. If the buffer overflows, the canary dies first, and the program crashes safely.

## 3. ROP Chains (Return Oriented Programming)
*   **Concept:** Bypassing DEP. Since we can't write new code, we reuse chunks of existing code (Gadgets) already present in the program memory.
*   *Analogy:* Ransom note made of letters cut from a magazine.

## 4. Tools
*   **Ghidra / IDA Pro:** Disassemblers. They turn `010101` binary into readable Assembly code.
*   **GDB:** GNU Debugger. Stepping through a program execution line by line.

---
**Mastery Challenge:**
Download a simple "Crackme" challenge and find the flag without knowing the password.

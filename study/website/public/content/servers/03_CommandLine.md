# Server Mastery: Command Line (The Terminal)

**Power is typing.**

## Navigation
*   `pwd`: **P**rint **W**orking **D**irectory. Where am I?
*   `ls`: **L**i**s**t. Show me files.
    *   `ls -la`: Show ALL files (including hidden ones) in list format.
*   `cd foldername`: **C**hange **D**irectory. Go into a folder.
    *   `cd ..`: Go back up one level.

## Manipulation
*   `mkdir newfolder`: **M**a**k**e **Dir**ectory.
*   `touch file.txt`: Create an empty file.
*   `cp file.txt copy.txt`: **C**o**p**y.
*   `mv file.txt newname.txt`: **M**o**v**e (or Rename).
*   `rm file.txt`: **R**e**m**ove (Delete). **Permanent! No Recycle Bin.**
    *   `rm -rf foldername`: Force delete a folder and everything inside it. **Dangerous.**

## Reading & Searching
*   `cat file.txt`: Dump the whole file to screen.
*   `less file.txt`: Scroll through a long file. (Press `q` to quit).
*   `grep "error" log.txt`: Search for the word "error" inside `log.txt`.
    *   *Combo:* `cat log.txt | grep "error"` -> Take output of cat, feed it to grep. The `|` is a "Pipe".

## Permissions & System
*   `chmod +x script.sh`: Make a file executable.
*   `chown user:group file.txt`: Change owner.
*   `sudo command`: Run a command as Root ("SuperUser Do").
*   `ps aux`: Show all running processes.
*   `kill 1234`: Kill process ID 1234.

## Networking
*   `ping google.com`: Am I online?
*   `ifconfig` / `ip a`: What is my IP?
*   `netstat -tuln`: What ports are open and listening?

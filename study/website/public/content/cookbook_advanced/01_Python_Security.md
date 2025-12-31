# Advanced Cookbook: Python for Security

**When tools fail, build your own.**

## 1. Socket Programming (The Port Scanner)
`nmap` is loud. Sometimes you need a whisper.

```python
import socket

target = "192.168.1.5"
port = 80

s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.settimeout(1)

result = s.connect_ex((target, port)) # Returns 0 if open
if result == 0:
    print(f"Port {port} is OPEN")
else:
    print(f"Port {port} is CLOSED")
s.close()
```

## 2. Requests Library (The Web Client)
Interacting with web apps programmatically.

```python
import requests

url = "http://target.com/login"
payload = {'username': 'admin', 'password': 'password123'}

r = requests.post(url, data=payload)

if "Welcome" in r.text:
    print("Login Successful!")
```

## 3. Scapy (Packet Maniac)
Crafting raw packets.
```python
from scapy.all import *

# Send a fake ICMP packet (Ping) from a spoofed IP
send(IP(src="1.2.3.4", dst="192.168.1.5")/ICMP())
```

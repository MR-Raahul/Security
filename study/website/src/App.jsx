import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import './index.css'

function App() {
  const [currentFile, setCurrentFile] = useState('Section_1_Foundations.md');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  // Map of Display Name -> File Path
  const menu = [
    {
      title: "Volume 1: Foundations",
      items: [
        { name: "1. The Security Mindset", path: "textbook/Volume_1_Foundations/Chapter_1_Mindset.md" },
        { name: "2. Secure Design", path: "textbook/Volume_1_Foundations/Chapter_2_Design.md" },
        { name: "3. Cryptography Engineering", path: "textbook/Volume_1_Foundations/Chapter_3_Cryptography.md" },
      ]
    },
    {
      title: "Volume 2: Web Architecture",
      items: [
        { name: "1. Anatomy of the Web", path: "textbook/Volume_2_WebArchitecture/Chapter_1_WebAnatomy.md" },
        { name: "2. Injection Attacks", path: "textbook/Volume_2_WebArchitecture/Chapter_2_Injection.md" },
        { name: "3. Client-Side Security", path: "textbook/Volume_2_WebArchitecture/Chapter_3_ClientSide.md" },
      ]
    },
    {
      title: "Volume 3: Offensive Security",
      items: [
        { name: "1. Pentesting Lifecycle", path: "textbook/Volume_3_Offensive/Chapter_1_Pentesting.md" },
        { name: "2. Reconnaissance", path: "textbook/Volume_3_Offensive/Chapter_2_Recon.md" },
        { name: "3. Exploitation", path: "textbook/Volume_3_Offensive/Chapter_3_Exploitation.md" },
      ]
    },
    {
      title: "Mastery (Expert)",
      items: [
        { name: "1. Advanced Web", path: "mastery/01_Advanced_Web.md" },
        { name: "2. Network Eng", path: "mastery/02_Network_Security.md" },
        { name: "3. Cryptography", path: "mastery/03_Crypto_Engineering.md" },
        { name: "4. Binary Exploitation", path: "mastery/04_Binary_Ex.md" },
        { name: "5. Cloud Security", path: "mastery/05_Cloud_Security.md" },
        { name: "6. Mobile Security", path: "mastery/06_Mobile_Security.md" },
        { name: "7. Red Teaming", path: "mastery/07_Red_Teaming.md" },
        { name: "8. Security Architecture", path: "mastery/08_Security_Architecture.md" },
      ]
    },
    {
      title: "The Cookbook (Practical)",
      items: [
        { name: "1. Lab Setup", path: "cookbook/01_Lab_Setup.md" },
        { name: "2. Reconnaissance", path: "cookbook/02_Reconnaissance.md" },
        { name: "3. Exploitation", path: "cookbook/03_Exploitation.md" },
      ]
    },
    {
      title: "Server Mastery (Infra)",
      items: [
        { name: "1. Hardware & Connectivity", path: "servers/01_Hardware.md" },
        { name: "2. Linux Essentials", path: "servers/02_Linux_Essentials.md" },
        { name: "3. Command Line", path: "servers/03_CommandLine.md" },
        { name: "4. Web Servers", path: "servers/04_WebServers.md" },
      ]
    },
    {
      title: "Advanced Cookbook (Scripting)",
      items: [
        { name: "1. Python for Security", path: "cookbook_advanced/01_Python_Security.md" },
        { name: "2. Privilege Escalation", path: "cookbook_advanced/02_PrivEsc.md" },
        { name: "3. Evasion", path: "cookbook_advanced/03_Evasion.md" },
      ]
    },
    {
      title: "Advanced Infrastructure (Enterprise)",
      items: [
        { name: "1. Hardening (SELinux)", path: "servers_advanced/01_Hardening.md" },
        { name: "2. Infrastructure as Code", path: "servers_advanced/02_IaC.md" },
      ]
    }
  ];

  useEffect(() => {
    setLoading(true);
    fetch(`/content/${currentFile}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to load content");
        return res.text();
      })
      .then(text => {
        setContent(text);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setContent("# Error\nCould not load the content. Make sure the file exists.");
        setLoading(false);
      });
  }, [currentFile]);

  return (
    <div className="app-container">
      <nav className="sidebar">
        <div className="logo">
          &gt;_ SEC_STUDY
        </div>

        {menu.map((section, idx) => (
          <div key={idx} className="nav-section">
            <div className="nav-scale">{section.title}</div>
            {section.items.map((item) => (
              <div
                key={item.path}
                className={`nav-item ${currentFile === item.path ? 'active' : ''}`}
                onClick={() => setCurrentFile(item.path)}
              >
                {item.name}
              </div>
            ))}
          </div>
        ))}
      </nav>

      <main className="main-content">
        {loading ? (
          <div style={{ color: 'var(--accent-color)' }}>Loading data streams...</div>
        ) : (
          <div className="markdown-body">
            <ReactMarkdown>{content}</ReactMarkdown>
          </div>
        )}
      </main>
    </div>
  )
}

export default App

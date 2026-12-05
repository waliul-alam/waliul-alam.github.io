import React, { useState } from "react";
import {
  Shield,
  ShieldAlert,
  Terminal,
  Network,
  Lock,
  FileText,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Briefcase,
  UserCheck,
  Globe,
  Download,
} from "lucide-react";

function App() {
  const [activeCase, setActiveCase] = useState(null);

  return (
    <div className="min-h-screen bg-[#0a0f18] text-gray-300 font-sans selection:bg-cyan-500 selection:text-white">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-gray-800">
        <div className="flex items-center gap-3 text-white font-bold text-xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            className="w-8 h-8 md:w-10 md:h-10 drop-shadow-md"
          >
            <rect width="100" height="100" rx="20" fill="#0a0f18" />
            <path
              d="M50 15 L85 30 V50 C85 70 50 85 50 85 C50 85 15 70 15 50 V30 L50 15 Z"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <text
              x="50"
              y="60"
              fontFamily="Arial, sans-serif"
              fontSize="24"
              fontWeight="bold"
              fill="#ffffff"
              textAnchor="middle"
              letterSpacing="2"
            >
              WA
            </text>
          </svg>
          <a href="" className="hover:text-cyan-400 transition mt-1">
            Waliul<span className="text-cyan-400"> Alam</span>
          </a>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-semibold">
          <a href="#home" className="hover:text-cyan-400 transition">
            Home
          </a>
          <a href="#services" className="hover:text-cyan-400 transition">
            Services
          </a>
          <a href="#cases" className="hover:text-cyan-400 transition">
            Case Files
          </a>
          <a href="#experience" className="hover:text-cyan-400 transition">
            Experience
          </a>
          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </div>
        <a
          href="CV.pdf"
          target="_blank"
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-2 rounded-md text-sm font-bold transition"
        >
          Download CV
        </a>
      </nav>

      {/* HERO SECTION */}
      <section
        id="home"
        className="flex flex-col items-center justify-center text-center py-32 px-4 relative overflow-hidden z-10"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <p className="text-cyan-400 font-mono tracking-widest text-sm mb-4">
          IT SECURITY & INFRASTRUCTURE SPECIALIST
        </p>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          MD. WALIUL ALAM
        </h1>
        <h2 className="text-2xl md:text-3xl text-gray-400 mb-8 font-light max-w-3xl">
          Helping Businesses Secure Their Networks & Data.
        </h2>
        <p className="max-w-2xl text-gray-400 mb-10">
          I am a senior IT professional with 12+ years of experience in
          enterprise networking and system administration. I offer freelance
          security audits, penetration testing, and server hardening for
          businesses, while remaining open to full-time SOC Analyst or IT
          Manager roles.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="bg-cyan-700 hover:bg-cyan-800/30 text-white px-6 py-3 rounded-md font-bold flex items-center justify-center gap-2 transition relative z-50 cursor-pointer"
          >
            <Briefcase size={20} /> Hire Me for a Project
          </a>
          <a
            href="#contact"
            className="border border-gray-600 hover:border-cyan-400 text-white px-6 py-3 rounded-md font-bold flex items-center justify-center gap-2 transition relative z-50 cursor-pointer"
          >
            <UserCheck size={18} /> View Full-Time Availability
          </a>
        </div>
      </section>

      {/* FREELANCE SERVICES */}
      <section id="services" className="py-20 px-8 bg-[#0d1420]">
        <h2 className="text-center text-gray-500 font-mono tracking-widest text-sm mb-2">
          FREELANCE SERVICES
        </h2>
        <h3 className="text-center text-3xl font-bold text-white mb-12">
          How I Can Help Your Business
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          <div className="p-6 border border-gray-700 rounded-xl hover:border-cyan-500 transition flex flex-col">
            <ShieldAlert className="text-cyan-400 mb-4" size={32} />
            <h4 className="text-xl font-bold text-white mb-2">
              Network Security Audit
            </h4>
            <p className="text-sm text-gray-400 flex-grow">
              I will test your enterprise network and Wi-Fi infrastructure for
              vulnerabilities, providing a detailed report on how to secure it.
            </p>
          </div>
          <div className="p-6 border border-gray-700 rounded-xl hover:border-cyan-500 transition flex flex-col">
            <Globe className="text-cyan-400 mb-4" size={32} />
            <h4 className="text-xl font-bold text-white mb-2">
              Web App Penetration Testing
            </h4>
            <p className="text-sm text-gray-400 flex-grow">
              Using Burp Suite and OWASP Top 10 methodologies, I test your web
              apps for SQL Injection, XSS, and logic flaws to ensure your
              customer data is safe.
            </p>
          </div>
          <div className="p-6 border border-gray-700 rounded-xl hover:border-cyan-500 transition flex flex-col">
            <Terminal className="text-cyan-400 mb-4" size={32} />
            <h4 className="text-xl font-bold text-white mb-2">
              Server Hardening
            </h4>
            <p className="text-sm text-gray-400 flex-grow">
              Implementation of strict Group Policies (GPOs), Active Directory
              security, and firewall rules to protect your Windows Servers from
              ransomware.
            </p>
          </div>
          <div className="p-6 border border-gray-700 rounded-xl hover:border-cyan-500 transition flex flex-col">
            <Network className="text-cyan-400 mb-4" size={32} />
            <h4 className="text-xl font-bold text-white mb-2">
              Infrastructure Consulting
            </h4>
            <p className="text-sm text-gray-400 flex-grow">
              Expert advice on setting up secure routing, switching, and
              physical security systems (CCTV/Access Control) for your office.
            </p>
          </div>
        </div>
      </section>

      {/* STATS DASHBOARD */}
      <section className="py-16 px-8 max-w-6xl mx-auto border-y border-gray-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">12+</div>
            <div className="text-sm text-gray-400">Years IT Experience</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">3</div>
            <div className="text-sm text-gray-400">Security Case Files</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">100%</div>
            <div className="text-sm text-gray-400">Client Focused</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-cyan-400 mb-2">24/7</div>
            <div className="text-sm text-gray-400">Support Available</div>
          </div>
        </div>
      </section>

      {/* CASE FILES */}
      <section id="cases" className="py-24 px-8 max-w-6xl mx-auto">
        <h2 className="text-center text-gray-500 font-mono tracking-widest text-sm mb-2">
          PROOF OF WORK
        </h2>
        <h3 className="text-center text-3xl font-bold text-white mb-12">
          Featured Security Investigations
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Case 1 */}
          <div className="bg-[#111827] border border-gray-700 rounded-xl p-6 hover:border-cyan-500 transition duration-300 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <span className="text-cyan-400 font-mono text-xs">
                IR-2024-001
              </span>
              <span className="bg-yellow-900/50 text-yellow-500 text-xs px-2 py-1 rounded">
                Medium
              </span>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">
              Wireless Security Audit
            </h4>
            <p className="text-sm text-gray-400 mb-6 flex-grow">
              Conducted WPA2 handshake capture and penetration testing using
              Kali Linux and Hashcat to evaluate wireless network resilience.
            </p>
            <div className="text-xs text-gray-500 mb-4 space-y-1 font-mono">
              <p>Status: Completed</p>
              <p>Platform: Kali Linux</p>
              <p>Category: Network Penetration</p>
            </div>
            <a
              href="https://github.com/waliul-alam/wireless-security-audit-lab"
              target="_blank"
              rel="noreferrer"
              className="block text-center bg-cyan-900/30 text-cyan-400 py-2 rounded hover:bg-cyan-800 transition mt-auto"
            >
              View Write-up
            </a>
          </div>

          {/* Case 2 */}
          <div className="bg-[#111827] border border-gray-700 rounded-xl p-6 hover:border-cyan-500 transition duration-300 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <span className="text-cyan-400 font-mono text-xs">
                IR-2024-002
              </span>
              <span className="bg-green-900/50 text-green-500 text-xs px-2 py-1 rounded">
                Low
              </span>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">
              Windows Server Hardening
            </h4>
            <p className="text-sm text-gray-400 mb-6 flex-grow">
              Implemented Active Directory security policies, patch management,
              and access control protocols across enterprise Windows Server
              environments.
            </p>
            <div className="text-xs text-gray-500 mb-4 space-y-1 font-mono">
              <p>Status: Completed</p>
              <p>Platform: Windows Server</p>
              <p>Category: System Hardening</p>
            </div>
            <button
              onClick={() => setActiveCase("case2")}
              className="w-full block text-center bg-cyan-900/30 text-cyan-400 py-2 rounded hover:bg-cyan-800 transition mt-auto"
            >
              View Details
            </button>
          </div>

          {/* Case 3 */}
          <div className="bg-[#111827] border border-gray-700 rounded-xl p-6 hover:border-cyan-500 transition duration-300 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <span className="text-cyan-400 font-mono text-xs">
                IR-2024-003
              </span>
              <span className="bg-green-900/50 text-green-500 text-xs px-2 py-1 rounded">
                Completed
              </span>
            </div>
            <h4 className="text-xl font-bold text-white mb-2">
              Enterprise CCTV Network
            </h4>
            <p className="text-sm text-gray-400 mb-6 flex-grow">
              Successfully configured and secured IP-based surveillance networks
              and biometric access control systems for a large educational
              institution.
            </p>
            <div className="text-xs text-gray-500 mb-4 space-y-1 font-mono">
              <p>Status: Delivered</p>
              <p>Platform: Physical Security</p>
              <p>Category: Infrastructure</p>
            </div>
            <button
              onClick={() => setActiveCase("case3")}
              className="w-full block text-center bg-cyan-900/30 text-cyan-400 py-2 rounded hover:bg-cyan-800 transition mt-auto"
            >
              Read Report
            </button>
          </div>
        </div>
      </section>

      {/* NEW SECTION: CLIENT AGREEMENT / DOWNLOADS */}
      <section id="documents" className="py-20 px-8 bg-[#0d1420]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-gray-500 font-mono tracking-widest text-sm mb-2">
            TRANSPARENCY & LEGAL
          </h2>
          <h3 className="text-3xl font-bold text-white mb-6">
            Client Onboarding Documents
          </h3>
          <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
            Before any testing begins, we will sign a formal Statement of Work
            (SOW) and Rules of Engagement (RoE) to ensure complete legal
            compliance and safety. You can review the standard templates I use
            below.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="Penetration_Testing_Agreement.pdf"
              target="_blank"
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-md font-bold flex items-center justify-center gap-2 transition border border-gray-600"
            >
              <FileText size={20} /> View Services Agreement
            </a>
            <a
              href="SOW_Template.pdf"
              target="_blank"
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-md font-bold flex items-center justify-center gap-2 transition border border-gray-600"
            >
              <Download size={20} /> Download SOW Template
            </a>
          </div>
          <p className="text-xs text-gray-600 mt-6 max-w-xl mx-auto">
            * Note: These are standard templates. For enterprise engagements,
            please have your legal team review the documents. I am happy to sign
            a client-provided NDA or agreement.
          </p>
        </div>
      </section>

      {/* WORK EXPERIENCE */}
      <section id="experience" className="py-24 px-8 max-w-5xl mx-auto">
        <h2 className="text-center text-gray-500 font-mono tracking-widest text-sm mb-2">
          MY CAREER OVERVIEW
        </h2>
        <h3 className="text-center text-3xl font-bold text-white mb-16">
          Professional Work Experience
        </h3>

        <div className="relative border-l-2 border-gray-700 ml-6 md:ml-12">
          {/* USTC */}
          <div className="mb-10 ml-8 relative">
            <div className="absolute w-4 h-4 bg-cyan-400 rounded-full -left-[41px] top-2 border-4 border-[#0a0f18]"></div>
            <div className="bg-[#111827] border border-gray-700 p-6 rounded-xl hover:border-cyan-500 transition duration-300 w-full">
              <span className="text-cyan-400 font-mono text-xs mb-2 block">
                Jan 2026 - Oct 2026
              </span>
              <h4 className="text-xl font-bold text-white">
                Senior IT Executive
              </h4>
              <h5 className="text-gray-400 text-sm mb-3">
                University of Science and Technology Chittagong (USTC)
              </h5>
              <p className="text-sm text-gray-500">
                Administered enterprise IT operations, network security, and
                physical security systems including CCTV and access control.
              </p>
            </div>
          </div>

          {/* Self Employed */}
          <div className="mb-10 ml-8 relative">
            <div className="absolute w-4 h-4 bg-gray-500 rounded-full -left-[41px] top-2 border-4 border-[#0a0f18]"></div>
            <div className="bg-[#111827] border border-gray-700 p-6 rounded-xl hover:border-cyan-500 transition duration-300 w-full">
              <span className="text-gray-500 font-mono text-xs mb-2 block">
                Feb 2024 - Dec 2025
              </span>
              <h4 className="text-xl font-bold text-white">
                Independent IT & Web Solutions Consultant
              </h4>
              <h5 className="text-gray-400 text-sm mb-3">
                GitHub (Open Source)
              </h5>
              <p className="text-sm text-gray-500">
                Developed 40+ responsive web applications using React.js and
                modern JavaScript frameworks.
              </p>
            </div>
          </div>

          {/* Kenpark */}
          <div className="mb-10 ml-8 relative">
            <div className="absolute w-4 h-4 bg-gray-500 rounded-full -left-[41px] top-2 border-4 border-[#0a0f18]"></div>
            <div className="bg-[#111827] border border-gray-700 p-6 rounded-xl hover:border-cyan-500 transition duration-300 w-full">
              <span className="text-gray-500 font-mono text-xs mb-2 block">
                Apr 2016 - Jan 2024
              </span>
              <h4 className="text-xl font-bold text-white">
                Senior Executive, IT
              </h4>
              <h5 className="text-gray-400 text-sm mb-3">
                Kenpark Bangladesh Apparel (Pvt.) Limited
              </h5>
              <p className="text-sm text-gray-500">
                Led IT teams, managed large-scale Cisco network infrastructure,
                and mitigated enterprise security risks for 8 years.
              </p>
            </div>
          </div>

          {/* Halishahar */}
          <div className="mb-10 ml-8 relative">
            <div className="absolute w-4 h-4 bg-gray-500 rounded-full -left-[41px] top-2 border-4 border-[#0a0f18]"></div>
            <div className="bg-[#111827] border border-gray-700 p-6 rounded-xl hover:border-cyan-500 transition duration-300 w-full">
              <span className="text-gray-500 font-mono text-xs mb-2 block">
                Jan 2015 - Apr 2016
              </span>
              <h4 className="text-xl font-bold text-white">
                IT Trainer & Server Engineer
              </h4>
              <h5 className="text-gray-400 text-sm mb-3">
                Halishahar Cantonment Public School & College
              </h5>
              <p className="text-sm text-gray-500">
                Taught IT subjects, managed the school management system, and
                troubleshooted hardware, software, and networks.
              </p>
            </div>
          </div>

          {/* Summit Alliance */}
          <div className="ml-8 relative">
            <div className="absolute w-4 h-4 bg-gray-500 rounded-full -left-[41px] top-2 border-4 border-[#0a0f18]"></div>
            <div className="bg-[#111827] border border-gray-700 p-6 rounded-xl hover:border-cyan-500 transition duration-300 w-full">
              <span className="text-gray-500 font-mono text-xs mb-2 block">
                Jul 2012 - Oct 2014
              </span>
              <h4 className="text-xl font-bold text-white">
                Junior IT Executive
              </h4>
              <h5 className="text-gray-400 text-sm mb-3">
                Summit Alliance Port Limited
              </h5>
              <p className="text-sm text-gray-500">
                Provided technical support for networking, CCTV installation,
                and IT device configuration while supervising technicians.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-8 text-center bg-[#0d1420]">
        <h2 className="text-center text-gray-500 font-mono tracking-widest text-sm mb-2">
          CONTACT
        </h2>
        <h3 className="text-center text-3xl font-bold text-white mb-6">
          Let's Work Together
        </h3>
        <p className="max-w-2xl mx-auto text-gray-400 mb-8">
          Whether you need a freelance security audit or are looking to hire a
          full-time IT Security Manager, I am ready to help.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a
            href="mailto:oli.cste10@gmail.com?subject=Project Inquiry"
            className="bg-cyan-700 hover:bg-cyan-800/30 text-white px-8 py-3 rounded-md font-bold flex items-center justify-center gap-2 transition"
          >
            <Mail size={20} /> Hire Me for a Project
          </a>
          <a
            href="mailto:oli.cste10@gmail.com?subject=Full-Time Job Opportunity"
            className="border border-gray-600 hover:border-cyan-400 text-white px-8 py-3 rounded-md font-bold flex items-center justify-center gap-2 transition"
          >
            <FileText size={20} /> Send a Job Offer
          </a>
        </div>
        <div className="flex justify-center gap-6 mt-12">
          <a
            href="https://www.linkedin.com/in/waliulalam/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition"
          >
            <Linkedin size={20} /> LinkedIn
          </a>
          <a
            href="https://github.com/waliul-alam"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition"
          >
            <Github size={20} /> GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-800 py-8 text-center text-sm text-gray-500 font-mono">
        <p className="mb-2">MD. Waliul Alam - IT Security & Infrastructure</p>
        <p className="text-xs text-gray-600 max-w-2xl mx-auto">
          Disclaimer: All security testing services are conducted strictly under
          a signed Statement of Work (SOW) and with explicit written
          authorization from the client. Unauthorized testing is illegal and is
          not performed.
        </p>
        <p className="mt-4">© 2026 All Rights Reserved</p>
      </footer>

      {/* MODALS FOR CASE 2 & 3 */}
      {activeCase && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-[#111827] border border-gray-700 rounded-xl p-8 max-w-2xl w-full relative">
            <button
              onClick={() => setActiveCase(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl font-bold"
            >
              ✕
            </button>
            {activeCase === "case2" && (
              <div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                  Windows Server Hardening
                </h3>
                <ul className="list-disc pl-5 text-gray-400 space-y-2">
                  <li>
                    Enforced Group Policy Objects (GPOs) to restrict
                    unauthorized access.
                  </li>
                  <li>
                    Managed Active Directory user roles and permissions using
                    the Principle of Least Privilege.
                  </li>
                  <li>
                    Configured Windows Firewall rules to block malicious
                    traffic.
                  </li>
                </ul>
              </div>
            )}
            {activeCase === "case3" && (
              <div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">
                  Enterprise CCTV & Access Control
                </h3>
                <ul className="list-disc pl-5 text-gray-400 space-y-2">
                  <li>
                    Designed and deployed an IP-based CCTV surveillance network
                    across multiple buildings.
                  </li>
                  <li>
                    Segmented the CCTV network from the main office network to
                    prevent lateral movement by attackers.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

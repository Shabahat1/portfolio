const github = 'https://github.com/Shabahat1'
const tryHackMe = 'https://tryhackme.com/p/syedmshabahathussain'
export const profile = {
  name: 'Syed Shabahat Hussain',
  location: 'Karachi, Pakistan',
  github,
  linkedin: 'https://www.linkedin.com/in/syed-shabahat-hussain-4a2656374/',
  email: import.meta.env.VITE_CONTACT_EMAIL as string,
  cv: import.meta.env.BASE_URL + 'syed-shabahat-hussain.pdf',
  portrait: import.meta.env.BASE_URL + 'portrait.jpg',
  roles: ['Security Engineer', 'Penetration Tester', 'AI Security Researcher'],
  headline: ['I break it', 'before they do.'],
  bio: 'I’m Shabahat, a computer science student and security researcher in Karachi. I test web applications, build detection rules and write tools to help teams spot insecure configurations.',
  focus: 'I’m exploring how locally hosted language models can help analysts review security events.',
  degree: 'BS in Computer Science',
  university: 'University of Karachi · Department of Computer Science, UBIT',
  graduation: 'Expected December 2027',
  learning: ['AI security monitoring', 'Azure Fundamentals (AZ-900)', 'Local language models'],
}
export const sections = ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact']
export const skills = [
  {
    group: 'Offensive',
    items: [
      [
        'Web & API testing',
        'I review authorization boundaries, session handling and input validation in scoped assessments.',
      ],
      ['OSINT', 'I use public sources to research and cross-check information.'],
      ['Burp Suite', 'I inspect application traffic and document where access controls fail.'],
    ],
  },
  {
    group: 'Defensive',
    items: [
      ['SIEM', 'I build Wazuh rules and review Windows events with Sysmon and Elastic.'],
      ['Cloud security', 'I study Azure identity, role-based access and network security groups.'],
      ['Hardening', 'I review Linux and Windows settings and document configuration risks.'],
    ],
  },
  {
    group: 'AI',
    items: [
      ['LLM security', 'I study prompt injection risks and trust boundaries in AI applications.'],
      ['Local inference', 'I compare Qwen and Dolphin locally with Ollama.'],
      ['AI monitoring', 'I explore how security analysts can review agent-assisted triage.'],
    ],
  },
  {
    group: 'Dev',
    items: [
      ['Python', 'I write monitoring scripts and contribute to software in a shared GitHub workflow.'],
      ['Linux & Bash', 'I build read-only system checks with structured reports.'],
      ['DevSecOps', 'I practice secure code review, container security and automated testing in labs.'],
    ],
  },
]
export const projects = [
  {
    title: 'BOSS Linux 10.0',
    category: 'Security assessment',
    summary: '12 confirmed findings in a ten-day assessment.',
    problem: 'Which configuration risks should a team address before deploying this Linux distribution?',
    approach: 'I reviewed system settings, verified each finding and organized the report by severity.',
    tools: ['BOSS Linux', 'Configuration review'],
    result: 'I delivered the report three days early with 12 confirmed findings across four levels.',
    severity: ['High', 'Medium', 'Low', 'Informational'],
  },
  {
    title: 'Wazuh × Mimikatz',
    category: 'Detection engineering',
    summary: 'A custom Level 15 alert built from Windows endpoint events.',
    problem: 'Could a SIEM distinguish simulated Mimikatz activity in a controlled lab?',
    approach:
      'I collected Sysmon telemetry from a Windows 11 VM and reviewed it on an Ubuntu-based Wazuh server.',
    tools: ['Wazuh', 'Sysmon', 'Windows 11', 'Ubuntu'],
    result: 'I validated a Level 15 detection rule and mapped it to MITRE ATT&CK T1003.001.',
    link:
      github + '/wazuh-mimikatz-detection-lab/blob/main/report/Wazuh_Mimikatz_Detection_Lab_Report.pdf',
    action: 'Read lab report',
  },
  {
    title: 'linux-security-audit.sh',
    category: 'Open-source tooling',
    summary: '14 read-only checks in one Bash utility.',
    problem: 'Manual configuration reviews are hard to repeat consistently across Linux systems.',
    approach:
      'I built quick and full audit modes and tested structured report generation on Kali Linux.',
    tools: ['Bash', 'Linux', 'Kali'],
    result:
      'Version 1.0.0 covers 14 checks, including file permissions, services and firewall status. I documented it in a 14-page report.',
    link: github + '/linux-security-auditor',
    action: 'View repository',
  },
  {
    title: 'Web application pentests',
    category: 'Application security',
    summary: 'Mass assignment and authorization bypass in client applications.',
    problem: 'Could users change data outside their assigned permissions?',
    approach: 'I compared expected access policies with application behavior in authorized assessments.',
    tools: ['Burp Suite', 'REST APIs', 'OWASP'],
    result:
      'I reported mass assignment and authorization bypass issues with guidance for enforcing server-side permissions. Client reports remain private.',
  },
  {
    title: 'Vekta Labs',
    category: 'Web development',
    summary: '“We break it before they do.”',
    problem: 'How can a security practice introduce its work in a single line?',
    approach:
      'I centered the site on a simple promise to identify security issues before an attacker does.',
    tools: ['JavaScript', 'Web design', 'Vercel'],
    result: 'The website introduces Vekta Labs through the line “We break it before they do.”',
    link: github + '/VektaLabs',
    action: 'View repository',
  },
  {
    title: 'Local LLM security',
    category: 'AI research',
    summary: 'Studying how model settings affect security monitoring.',
    problem: 'How reliably can local models assist with security event review?',
    approach:
      'I run models locally and compare how temperature and context settings change their responses.',
    tools: ['Ollama', 'Qwen 3.5', 'Dolphin'],
    result:
      'Research is ongoing. I’m exploring which monitoring tasks an AI agent can assist with and which need direct analyst review.',
  },
]
export type Project = (typeof projects)[number]
export const experience = [
  [
    'Aug 2026 — Present',
    'Software Engineering Intern',
    'Government software team',
    'I contribute Python modules to an investigation support application and collaborate with the team on GitHub.',
  ],
  [
    'Mar — Apr 2026',
    'Penetration Tester',
    'Independent consulting',
    'I assessed web applications and APIs with client authorization, then documented the risks and recommended fixes.',
  ],
  ['Jan 2024 — Dec 2027 (expected)', profile.degree, profile.university, ''],
]
export const training = [
  [
    'Google Cybersecurity Professional Certificate',
    'Coursera',
    'https://www.credly.com/badges/ed1cbe22-32f1-44c0-8c60-e6a4071f7d01/public_url',
  ],
  [
    'Certified Associate Penetration Tester',
    'HackViser',
    'https://hackviser.com/verify?id=HV-CAPT-5Z36ZCXB',
  ],
  [
    'SEC1 Cyber101',
    'TryHackMe',
    'https://www.credly.com/badges/233c0f47-22eb-4e27-9410-80a444188428/public_url',
  ],
  [
    'Junior Cybersecurity Analyst',
    'Hack The Box Academy · 20 modules',
    'https://academy.hackthebox.com/achievement/badge/2ec322b4-d515-11f1-9524-0affe7dfeb45',
  ],
  ['AI Security & other paths', 'TryHackMe · Top 1%', tryHackMe + '?tab=certificates'],
  [
    'Azure Fundamentals',
    'Microsoft Learn · AZ-900 exam prep',
    'https://learn.microsoft.com/en-us/users/syedshabahathussain/',
  ],
  [
    'AWS Cloud Practitioner Essentials',
    'AWS training',
    'https://www.linkedin.com/posts/syed-shabahat-hussain-4a2656374_aws-ugcPost-7508486054107217921-Bi90/',
  ],
  ['Linux skills', 'LabEx', 'https://labex.io/u/shabahat-65486954'],
]
export const labs = github + '/cyber-sec-labs/tree/main/CTF(Capture%20The%20Flag)'

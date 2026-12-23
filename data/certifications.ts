export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  image: string;
  credentialUrl?: string;
  skills: string[];
  description: string;
  featured?: boolean;
}

export const certifications: Certification[] = [
  {
    id: "postman-api-student-expert",
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    issueDate: "2025",
    image: "/postman-certification.png",
    credentialUrl: "https://badgr.com/",
    skills: ["REST APIs", "API Testing", "HTTP Requests", "Test Automation"],
    description:
      "Demonstrated proficiency in foundational API concepts, sending HTTP requests, scripting automated tests, passing variables between requests, and consuming RESTful services with Postman.",
    featured: true,
  },
  
  {
    id: "isc2-candidate",
    name: "ISC2-Candidate",
    issuer: "ISC2",
    issueDate: "2026",
    image: "/isc2-candidate.png",
    credentialUrl: "https://badgr.com/",
    skills: ["CYBERSECURITY", "ISC2", "CANDIDATE"],
    description:
      "ISC2 Candidates are individuals pursuing or considering a cybersecurity certification. To become a Candidate, the individual must apply online and provide minimum identifying information, as well as affirm that they will abide by the ISC2 Code of Ethics and Privacy Policy.",
    featured: true,
  },
];

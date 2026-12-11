// Generates a valid, beautifully formatted PDF resume for Nafeeza U
import fs from 'fs';
import path from 'path';

function createMinimalPdf(outputPath) {
  // We can write a clean, standard PDF 1.4 document with text streams
  const content = `
%PDF-1.4
1 0 obj
<<
  /Type /Catalog
  /Pages 2 0 R
>>
endobj
2 0 obj
<<
  /Type /Pages
  /Kids [3 0 R]
  /Count 1
>>
endobj
3 0 obj
<<
  /Type /Page
  /Parent 2 0 R
  /MediaBox [0 0 595.28 841.89]
  /Contents 4 0 R
  /Resources <<
    /Font <<
      /F1 5 0 R
      /F2 6 0 R
    >>
  >>
>>
endobj
4 0 obj
<<
  /Length 2800
>>
stream
BT
/F2 22 Tf
50 780 Td
(NAFEEZA U) Tj
/F1 10 Tf
0 -18 Td
(Data Analyst | alnafeeza7@gmail.com | +91 9940419978 | India) Tj
0 -14 Td
(Nationality: Indian | Seeking opportunities in Kuwait) Tj

0 -25 Td
/F2 13 Tf
(PROFESSIONAL SUMMARY) Tj
0 -4 Td
/F1 9 Tf
0 -12 Td
(Data Analyst with experience in enterprise and regulatory reporting within the banking domain.) Tj
0 -12 Td
(Skilled in SQL, Python, Tableau, AxiomSL ControllerView, AWS, and Azure DevOps for data analysis,) Tj
0 -12 Td
(report development, workflow automation, and process optimization.) Tj

0 -22 Td
/F2 13 Tf
(PROFESSIONAL EXPERIENCE) Tj
0 -14 Td
/F2 10 Tf
(Tata Consultancy Services, Chennai, India - Data Analyst) Tj
/F1 9 Tf
0 -12 Td
(September 2024 - Present) Tj
0 -12 Td
(- Developed end-to-end regulatory reports and workflows in USLRR application using AxiomSL ControllerView.) Tj
0 -12 Td
(- Worked with Azure DevOps for source code management, work item tracking, and CI/CD pipelines.) Tj
0 -12 Td
(- Used SQL for data extraction, query optimization, view creation, and dataset management.) Tj
0 -12 Td
(- Utilized AWS EC2 for managing instances and AWS RDS for database management and connectivity.) Tj

0 -22 Td
/F2 13 Tf
(TECHNICAL SKILLS) Tj
0 -14 Td
/F1 9 Tf
(Business Analysis: Advanced Excel (Pivot Tables, VLOOKUP), Data Cleaning, Transformation, Office) Tj
0 -12 Td
(Programming: SQL, Python, HTML, CSS, JavaScript) Tj
0 -12 Td
(Data & BI: Power BI, Tableau) Tj
0 -12 Td
(Tools & Platforms: AxiomSL ControllerView, Azure DevOps, Git, AWS, Shell Scripting) Tj

0 -22 Td
/F2 13 Tf
(EDUCATION) Tj
0 -14 Td
/F2 10 Tf
(Master of Computer Applications (MCA) - CGPA: 8.5) Tj
/F1 9 Tf
0 -12 Td
(Centre for Distance Education, Anna University, India | 2024 - 2026) Tj
0 -14 Td
/F2 10 Tf
(Bachelor of Computer Applications (BCA) - CGPA: 9.5) Tj
/F1 9 Tf
0 -12 Td
(Dwaraka Doss Goverdhan Doss Vaishnav College, India | 2021 - 2024) Tj

0 -22 Td
/F2 13 Tf
(PROJECTS) Tj
0 -14 Td
/F2 10 Tf
(Spam Detection Using Machine Learning (Python, NLP, Scikit-learn)) Tj
/F1 9 Tf
0 -12 Td
(- Developed a machine learning model using Python to classify messages as spam or legitimate.) Tj
0 -12 Td
(- Applied NLP techniques and text preprocessing to identify spam patterns and evaluate metrics.) Tj

0 -22 Td
/F2 13 Tf
(AWARDS & CERTIFICATIONS) Tj
0 -14 Td
/F1 9 Tf
(- Special Initiative Award x2 - Tata Consultancy Services) Tj
0 -12 Td
(- TCS AI Hackathon: AI Idea Igniter & AI Spark Awards) Tj
0 -12 Td
(- GitHub Copilot Certification (Microsoft), AWS Certification, Python Programming (GUVI)) Tj

0 -22 Td
/F2 13 Tf
(DECLARATION) Tj
0 -14 Td
/F1 9 Tf
(I hereby declare that the above information is true and correct to the best of my knowledge and belief.) Tj
0 -14 Td
(NAFEEZA U) Tj
ET
endstream
endobj
5 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica
>>
endobj
6 0 obj
<<
  /Type /Font
  /Subtype /Type1
  /BaseFont /Helvetica-Bold
>>
endobj
xref
0 7
0000000000 65535 f 
0000000010 00000 n 
0000000060 00000 n 
0000000117 00000 n 
0000000257 00000 n 
0000003110 00000 n 
0000003180 00000 n 
trailer
<<
  /Size 7
  /Root 1 0 R
>>
startxref
3255
%%EOF
`;

  fs.writeFileSync(outputPath, content.trim());
}

createMinimalPdf('./public/resume.pdf');
console.log('Resume PDF created successfully at ./public/resume.pdf');


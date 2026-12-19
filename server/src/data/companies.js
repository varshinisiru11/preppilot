// Company profiles. Questions are linked to a company through its `categories` (the topics it
// usually tests). Rounds and tips describe typical campus and off-campus processes in general
// terms; real processes change every hiring season, so always check the official careers page.
const C = {
  js: 'JavaScript', react: 'React', node: 'Node.js', db: 'Databases', css: 'HTML & CSS',
  ds: 'Data Structures', sd: 'System Design', beh: 'Behavioral', java: 'Java', py: 'Python',
  code: 'Coding Problems', oop: 'OOP', os: 'Operating Systems', cn: 'Computer Networks', sql: 'SQL', dev: 'Cloud & DevOps',
};

const ROUNDS = {
  serviceCampus: ['Online aptitude and reasoning test', 'Coding or technical MCQ test', 'Technical interview (projects, core CS, one coding problem)', 'Managerial or HR interview'],
  serviceDigital: ['Online assessment with aptitude and coding', 'Advanced coding round', 'Technical interview', 'HR interview'],
  product: ['Online coding assessment', 'Data structures and algorithms interview (1 to 2 rounds)', 'Low level or high level design round', 'Hiring manager and behavioral round'],
  bigTech: ['Online assessment', 'Data structures and algorithms rounds', 'System design or low level design round', 'Behavioral round with leadership principles or values'],
  fullstack: ['Take home task or online assessment', 'Technical round on JavaScript, React and Node', 'Live coding or debugging session', 'Culture and HR round'],
  finance: ['Online assessment (aptitude and coding)', 'Technical interviews on data structures and core CS', 'Design or problem solving round', 'HR and behavioral interview'],
  consulting: ['Online assessment', 'Technical interview on core CS and projects', 'Case or logical reasoning discussion', 'HR interview'],
};

const co = (slug, name, type, tier, summary, categories, rounds, tips) => ({
  slug, name, type, tier, summary, categories, rounds, tips,
});

const SERVICE_CATS = [C.code, C.java, C.py, C.oop, C.sql, C.db, C.os, C.cn, C.ds, C.beh];
const PRODUCT_CATS = [C.code, C.ds, C.sd, C.os, C.db, C.oop, C.beh];
const FULLSTACK_CATS = [C.code, C.js, C.react, C.node, C.db, C.css, C.ds, C.beh];
const FINTECH_CATS = [C.code, C.ds, C.sd, C.db, C.sql, C.java, C.node, C.beh];
const BIGTECH_CATS = [C.code, C.ds, C.sd, C.os, C.cn, C.db, C.oop, C.beh];
const FINANCE_CATS = [C.code, C.ds, C.oop, C.db, C.sql, C.os, C.java, C.beh];

const SERVICE_TIPS = [
  'Prepare aptitude and verbal sections well, because many students are filtered out in the first online test.',
  'Know your final year project end to end and be ready to explain every technology you listed.',
  'Revise OOP, DBMS, SQL queries and OS basics, since technical rounds lean on fundamentals.',
  'Practise explaining your answers clearly and politely; communication is scored in the HR round.',
];
const PRODUCT_TIPS = [
  'Solve problems on arrays, strings, hashing, trees and graphs, and practise explaining your approach aloud.',
  'State brute force first, then optimise and give time and space complexity.',
  'Prepare two or three projects you can discuss in depth, including trade-offs you made.',
  'Practise the STAR format for behavioral questions.',
];
const FULLSTACK_TIPS = [
  'Be ready to build or debug a small feature live in React and Node.',
  'Know why you chose each part of your stack and how your app handles auth, errors and validation.',
  'Revise JavaScript fundamentals: closures, async, event loop and this.',
  'Keep a deployed project and clean GitHub repository to show.',
];
const BIGTECH_TIPS = [
  'Expect medium to hard algorithm problems; practise consistently for several months rather than cramming.',
  'For design rounds, clarify requirements first, estimate scale, then draw components and discuss trade-offs.',
  'Explain your thinking out loud and test your solution with examples before saying you are done.',
  'Prepare behavioral stories about ownership, conflict, failure and learning.',
];
const FINANCE_TIPS = [
  'Strong data structures and problem solving matter most; practise on timed platforms.',
  'Be clear on OOP, databases and OS basics, which these interviews often cover.',
  'Prepare to explain why you are interested in finance and technology specifically.',
  'Stay calm with puzzles and follow ups; interviewers care about your reasoning.',
];

const companies = [
  // ------------------------------------------------------------ IT services
  ...[
    ['tcs', 'TCS', 'Large IT services company with a big campus hiring programme, including Ninja and Digital profiles.'],
    ['infosys', 'Infosys', 'Large IT services and consulting company hiring through campus and off-campus tests such as System Engineer and Specialist Programmer roles.'],
    ['wipro', 'Wipro', 'IT services company hiring freshers through an online assessment followed by technical and HR rounds.'],
    ['cognizant', 'Cognizant', 'IT services company that hires freshers through GenC style programmes with aptitude, coding and interviews.'],
    ['accenture', 'Accenture', 'Consulting and technology services firm with a cognitive and technical assessment followed by interviews.'],
    ['capgemini', 'Capgemini', 'Technology consulting company that tests aptitude, pseudo code and communication skills for freshers.'],
    ['hcl', 'HCLTech', 'IT services company that hires freshers with an online test and technical and HR interviews.'],
    ['tech-mahindra', 'Tech Mahindra', 'IT and telecom services company with aptitude, technical and communication rounds.'],
    ['ltimindtree', 'LTIMindtree', 'IT services company combining L&T Infotech and Mindtree, with aptitude and coding tests.'],
    ['mphasis', 'Mphasis', 'Technology services company for banking and cloud work with online assessment and interviews.'],
    ['hexaware', 'Hexaware', 'IT services company focusing on digital and cloud projects with campus and off-campus hiring.'],
    ['persistent', 'Persistent Systems', 'Software engineering services company with stronger coding and fundamentals rounds than typical service firms.'],
    ['virtusa', 'Virtusa', 'Digital engineering services company with an online assessment and technical interviews.'],
    ['epam', 'EPAM Systems', 'Software engineering services company known for stronger technical interviews on coding and design.'],
    ['publicis-sapient', 'Publicis Sapient', 'Digital consulting and engineering company that tests coding, problem solving and design basics.'],
    ['deloitte', 'Deloitte', 'Consulting firm whose technology roles test aptitude, core CS and communication.'],
  ].map(([slug, name, summary], i) =>
    co(slug, name, 'IT Services', i < 8 ? 'medium' : 'hard', summary, SERVICE_CATS, i < 8 ? ROUNDS.serviceCampus : ROUNDS.serviceDigital, SERVICE_TIPS)
  ),
  // ------------------------------------------------------------- Big tech
  ...[
    ['google', 'Google', 'Known for hard algorithm and system design interviews with a strong focus on problem solving and clear communication.'],
    ['microsoft', 'Microsoft', 'Combines data structures problems, design and behavioral rounds, with a focus on clean code and collaboration.'],
    ['amazon', 'Amazon', 'Online assessment plus coding rounds and a strong behavioral component based on its leadership principles.'],
    ['meta', 'Meta', 'Fast paced coding interviews on algorithms, plus system design for experienced roles and a behavioral round.'],
    ['apple', 'Apple', 'Team based interviews covering coding, fundamentals and the specific product area of the role.'],
    ['adobe', 'Adobe', 'Algorithm rounds, design questions and discussion of projects and fundamentals.'],
    ['oracle', 'Oracle', 'Technical rounds covering data structures, databases, Java and operating system fundamentals.'],
    ['sap', 'SAP', 'Software company whose rounds cover data structures, databases, OOP and behavioral questions.'],
    ['salesforce', 'Salesforce', 'Coding rounds plus design and values based behavioral questions.'],
    ['atlassian', 'Atlassian', 'Coding, design and a values interview focused on teamwork and communication.'],
    ['uber', 'Uber', 'Hard coding rounds, system design for experienced roles and behavioral discussion.'],
    ['cisco', 'Cisco', 'Networking company whose interviews cover data structures, OS, networks and C or Python fundamentals.'],
    ['intel', 'Intel', 'Hardware and software company with strong focus on OS, computer architecture and coding basics.'],
    ['nvidia', 'NVIDIA', 'Strong focus on data structures, operating systems, C or C++ and problem solving.'],
    ['qualcomm', 'Qualcomm', 'Embedded and software roles testing C, OS, data structures and fundamentals.'],
    ['ibm', 'IBM', 'Technology and consulting company with aptitude, coding and technical interviews on fundamentals.'],
    ['vmware', 'VMware', 'Virtualisation and cloud company with coding, OS and design focused interviews.'],
    ['servicenow', 'ServiceNow', 'Cloud workflow company testing data structures, design and fundamentals.'],
    ['intuit', 'Intuit', 'Fintech software company with coding, design and a values based behavioral round.'],
    ['walmart-global-tech', 'Walmart Global Tech', 'Retail technology teams that test algorithms, design and behavioral questions.'],
  ].map(([slug, name, summary]) => co(slug, name, 'Big Tech', 'hard', summary, BIGTECH_CATS, ROUNDS.bigTech, BIGTECH_TIPS)),
  // ---------------------------------------------------- Indian product / startups
  ...[
    ['flipkart', 'Flipkart', 'E-commerce company with machine coding, algorithm and design rounds.'],
    ['swiggy', 'Swiggy', 'Food delivery product company with coding, design and ownership focused rounds.'],
    ['zomato', 'Zomato', 'Food technology company that values problem solving, ownership and practical coding.'],
    ['myntra', 'Myntra', 'Fashion e-commerce company with coding, design and behavioral rounds.'],
    ['meesho', 'Meesho', 'Social commerce company testing algorithms, design basics and product thinking.'],
    ['ola', 'Ola', 'Mobility company with coding, design and ownership questions.'],
    ['zoho', 'Zoho', 'Product company known for several coding and logic rounds before the interview.'],
    ['freshworks', 'Freshworks', 'SaaS company with coding, design and fundamentals rounds.'],
    ['thoughtworks', 'ThoughtWorks', 'Consultancy valuing clean code, OOP, testing and pair programming.'],
    ['inmobi', 'InMobi', 'Ad tech company with algorithm, design and data focused rounds.'],
    ['dream11', 'Dream11', 'Fantasy sports company that tests scalable system thinking and coding.'],
    ['fluentgrid', 'Fluentgrid', 'Utility software company in Visakhapatnam; full stack and database fundamentals are important.'],
  ].map(([slug, name, summary], i) =>
    co(slug, name, 'Product & Startup', i === 11 ? 'medium' : 'hard', summary, i === 11 ? FULLSTACK_CATS : PRODUCT_CATS, i === 11 ? ROUNDS.fullstack : ROUNDS.product, i === 11 ? FULLSTACK_TIPS : PRODUCT_TIPS)
  ),
  // ----------------------------------------------------------- Fintech
  ...[
    ['paytm', 'Paytm', 'Payments company with coding, design and database questions.'],
    ['phonepe', 'PhonePe', 'Payments company known for tough algorithm and design interviews.'],
    ['razorpay', 'Razorpay', 'Payments infrastructure company testing backend, databases and problem solving.'],
    ['cred', 'CRED', 'Fintech company with strong coding, design and ownership expectations.'],
    ['groww', 'Groww', 'Investment platform with algorithm, design and backend focused rounds.'],
    ['zerodha', 'Zerodha', 'Broking technology company that values practical engineering and clear thinking.'],
    ['juspay', 'Juspay', 'Payments software company that tests functional programming and problem solving.'],
    ['visa', 'Visa', 'Payments network with coding, design and behavioral rounds.'],
    ['mastercard', 'Mastercard', 'Payments technology company with aptitude, coding and technical interviews.'],
    ['paypal', 'PayPal', 'Payments company with algorithm, design and behavioral rounds.'],
  ].map(([slug, name, summary]) => co(slug, name, 'Fintech', 'hard', summary, FINTECH_CATS, ROUNDS.product, PRODUCT_TIPS)),
  // ---------------------------------------------------------- Banks
  ...[
    ['goldman-sachs', 'Goldman Sachs', 'Investment bank with tough coding assessments and technical interviews.'],
    ['jpmorgan', 'JPMorgan Chase', 'Bank with coding challenges, technical interviews and behavioral rounds.'],
    ['morgan-stanley', 'Morgan Stanley', 'Investment bank with coding, core CS and behavioral rounds.'],
    ['american-express', 'American Express', 'Financial services company with coding, design and behavioral rounds.'],
  ].map(([slug, name, summary]) => co(slug, name, 'Banking & Finance', 'hard', summary, FINANCE_CATS, ROUNDS.finance, FINANCE_TIPS)),
];

module.exports = companies;

// {
//   "matchScore": 85,
//   "technicalQuestions": [
//     {
//       "question": "Can you explain how you optimized the slow MongoDB queries at NexaScale Solutions?",
//       "intention": "To test the candidate's understanding of database indexing, query performance tuning, and practical experience with aggregation pipelines.",
//       "answer": "At NexaScale, I identified slow queries by analyzing execution metrics and slow log outputs. I introduced compound indexes for frequently filtered and sorted fields and implemented Redis caching for high-read, low-update endpoints. This combination reduced average API latency from 480ms to 260ms."
//     },
//     {
//       "question": "How do you handle authentication and authorization securely in a Node.js and Express microservices architecture?",
//       "intention": "To assess security best practices, token handling, and implementation of Role-Based Access Control (RBAC).",
//       "answer": "I typically use JWT for stateless authentication combined with short-lived access tokens and secure, HTTP-only refresh tokens stored securely on the client side. For authorization, I implement middleware that verifies user roles and permissions against requested endpoints or resources."
//     },
//     {
//       "question": "Describe a scenario where you used Redis for caching in a MERN application. What strategies did you use for cache invalidation?",
//       "intention": "To evaluate caching mechanisms, cache-aside patterns, and strategies to prevent stale data.",
//       "answer": "I use Redis to cache frequent read operations such as user profile data or dashboard metrics. For cache invalidation, I apply the cache-aside pattern where updates to the primary MongoDB database immediately trigger an invalidation or update of the corresponding Redis cache keys."
//     },
//     {
//       "question": "What is the difference between Server-Side Rendering (SSR) in Next.js and Client-Side Rendering (CSR) in a standard React app, and when would you choose one over the other?",
//       "intention": "To test frontend architecture knowledge, SEO optimization, and performance trade-offs.",
//       "answer": "CSR renders the page entirely in the browser using JavaScript, which is ideal for highly interactive dashboards behind an authentication wall. SSR renders pages on the server per request, making it superior for public-facing e-commerce pages or content sites requiring strong SEO and fast initial load times."
//     },
//     {
//       "question": "How do you manage error handling and request validation consistently across multiple Express endpoints?",
//       "intention": "To check backend code organization, maintainability, and defensive programming practices.",
//       "answer": "I use validation libraries like Zod or Joi to validate incoming request payloads before they reach the controller logic. For errors, I use a centralized Express error-handling middleware that catches operational and programming errors, formats consistent JSON responses, and logs them appropriately."
//     }
//   ],
//   "behavioralQuestions": [
//     {
//       "question": "Tell me about a time when you had to mentor a junior developer who was struggling with API design standards.",
//       "intention": "To evaluate leadership, mentorship abilities, and communication skills.",
//       "answer": "When mentoring junior developers at NexaScale, I noticed inconsistent error handling across new endpoints. I scheduled a 1-on-1 walk-through, created a shared documentation guide with clear REST standards, and established supportive code-review feedback loops to guide them constructively."
//     },
//     {
//       "question": "Describe a situation where you had to debug a critical performance issue in production under tight pressure.",
//       "intention": "To assess problem-solving under pressure, debugging methodology, and calmness during incidents.",
//       "answer": "During a high-traffic period, an API endpoint experienced latency spikes. I quickly checked APM and database logs to identify an unindexed query running inefficiently. I deployed a hotfix with a temporary index and later added a proper compound index and Redis caching to resolve the root cause permanently."
//     },
//     {
//       "question": "How do you prioritize your tasks when working on multiple features with overlapping deadlines?",
//       "intention": "To gauge time management, organizational skills, and collaboration with product teams.",
//       "answer": "I use agile planning tools like Jira to break down tasks, estimate effort, and align with product managers on business impact versus technical urgency. I focus on delivering MVP functionality first while ensuring clean, testable code."
//     }
//   ],
//   "skillGapReports": [
//     {
//       "skill": "GraphQL",
//       "severity": "low"
//     },
//     {
//       "skill": "Kubernetes",
//       "severity": "low"
//     },
//     {
//       "skill": "CI/CD Advanced Pipelines (e.g., GitHub Actions complex workflows)",
//       "severity": "medium"
//     }
//   ],
//   "preparationPlans": [
//     {
//       "day": 1,
//       "focus": "Backend Performance & Database Optimization",
//       "tasks": [
//         "Review MongoDB aggregation pipelines and indexing strategies.",
//         "Practice implementing Redis caching patterns in Node.js.",
//         "Brush up on Express middleware architecture and security best practices."
//       ]
//     },
//     {
//       "day": 2,
//       "focus": "Frontend Architecture & State Management",
//       "tasks": [
//         "Review Next.js rendering methods (SSR, SSG, ISR) and SEO benefits.",
//         "Practice advanced React hooks, custom hooks, and Redux Toolkit patterns.",
//         "Optimize component re-renders and performance best practices."
//       ]
//     },
//     {
//       "day": 3,
//       "focus": "System Design & DevOps Basics",
//       "tasks": [
//         "Design a scalable multi-tenant architecture using microservices concepts.",
//         "Review Docker containerization and AWS deployment workflows (EC2, S3).",
//         "Prepare talking points around past production optimizations and metrics."
//       ]
//     },
//     {
//       "day": 4,
//       "focus": "Behavioral Preparation & Mock Interviews",
//       "tasks": [
//         "Draft STAR method stories based on mentorship and performance troubleshooting.",
//         "Practice answering common leadership and collaboration scenarios.",
//         "Conduct a full mock technical interview focusing on MERN stack questions."
//       ]
//     }
//   ]
// }
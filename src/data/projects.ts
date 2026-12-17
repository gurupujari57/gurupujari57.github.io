export interface Point {
  title: string;
  text: string;
}

export const banking = {
  title: 'Banking platform microservices',
  role: 'Software Engineer (Java), Siddhatech',
  summary:
    'A banking application serving more than 4 million users on web and mobile. I developed 15+ microservices for it, with unified APIs for loan, savings, deposit and money market products.',
  results: [
    { title: 'About 40% faster', text: 'API responses with Redis caching' },
    {
      title: 'About 35% better',
      text: 'query efficiency in Oracle and MSSQL through indexing and schema design',
    },
    { title: 'About 30% lower', text: 'API latency with reactive programming and profiling' },
  ] satisfies Point[],
  work: [
    {
      title: 'Payment processing',
      text: 'Flows for initiation, validation, processing and reversal. Multithreading handles high-volume transaction workflows.',
    },
    {
      title: 'Secure login',
      text: 'JWT and two-factor authentication for customer login and banking transactions.',
    },
    {
      title: 'APIs for web and mobile',
      text: 'REST and gRPC services, published to other apps and external systems through IBM API Connect.',
    },
    {
      title: 'Mobile middleware',
      text: 'OTP verification, real-time transactions and notifications.',
    },
    {
      title: 'Event-driven messaging',
      text: 'Asynchronous communication with Kafka and ActiveMQ, using the Saga pattern.',
    },
    {
      title: 'Legacy migration',
      text: 'Moved broker-based flows to Quarkus microservices that are more modular and easier to scale.',
    },
  ] satisfies Point[],
};

export const shop = {
  title: 'Online shopping website',
  role: 'Full-stack project',
  summary: 'An e-commerce platform I built end to end, from the interface to the cloud deployment.',
  layers: [
    { title: 'Frontend', text: 'Responsive ReactJS interface with HTML and CSS' },
    { title: 'Backend', text: 'Spring Boot REST APIs, with role-based access through Spring Security' },
    { title: 'Database', text: 'MySQL through Hibernate and JPA' },
  ] satisfies Point[],
};

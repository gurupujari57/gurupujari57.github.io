export interface Point {
  title: string;
  text: string;
}

export const banking = {
  title: 'Banking platform microservices',
  role: 'Software Engineer (Java), Siddhatech',
  summary:
    'A banking application serving more than 4 million users on web and mobile. I developed 15+ microservices for it, covering payments, secure login, and loan, savings, deposit and money market products.',
  results: [
    { title: 'About 40% faster', text: 'API responses with Redis caching' },
    { title: 'About 35% better', text: 'query efficiency through indexing and schema design' },
    { title: 'About 30% lower', text: 'API latency with reactive programming and profiling' },
  ] satisfies Point[],
  paymentStages: [
    { title: 'Initiation', text: 'The customer starts a payment' },
    { title: 'Validation', text: 'The request is checked before it goes further' },
    { title: 'Processing', text: 'The transaction is carried out' },
    { title: 'Reversal', text: 'A payment that needs undoing is rolled back' },
  ] satisfies Point[],
  work: [
    {
      title: 'Secure login',
      text: 'JWT authentication, authorization and two-factor authentication for customer login and transactions.',
    },
    {
      title: 'APIs for web and mobile',
      text: 'RESTful APIs and gRPC services, published to consuming apps and external systems through IBM API Connect.',
    },
    {
      title: 'Mobile middleware',
      text: 'OTP verification, real-time transactions and notifications, with Redis caching.',
    },
    {
      title: 'Event-driven messaging',
      text: 'Asynchronous communication with Kafka and ActiveMQ, using the Saga pattern.',
    },
    {
      title: 'Legacy migration',
      text: 'Moved broker-based flows to Quarkus microservices that are easier to scale and maintain.',
    },
    {
      title: 'High-volume processing',
      text: 'Multithreaded processing for heavy transaction workflows.',
    },
  ] satisfies Point[],
  builtWith: 'Java, Spring Boot, Quarkus, gRPC, Kafka, ActiveMQ, Redis, Oracle, MSSQL, IBM API Connect',
  testedWith: 'JUnit, Mockito, Docker, OpenShift, Jenkins CI/CD',
};

export const shop = {
  title: 'Online shopping website',
  role: 'Full-stack project',
  summary:
    'An e-commerce platform built end to end, from a responsive React interface to a Spring Boot backend running on AWS.',
  layers: [
    { title: 'Frontend', text: 'ReactJS, HTML and CSS' },
    { title: 'Backend', text: 'Spring Boot REST APIs with Spring Security' },
    { title: 'Database', text: 'MySQL through Hibernate and JPA' },
  ] satisfies Point[],
  work: [
    { title: 'REST APIs', text: 'Designed the APIs and connected them to the React interface.' },
    { title: 'Access control', text: 'JWT authentication and role-based access with Spring Security.' },
    {
      title: 'Tested and deployed',
      text: 'Unit tests in JUnit and Mockito, deployed on AWS with Docker and Jenkins, and monitored through CloudWatch.',
    },
  ] satisfies Point[],
  builtWith:
    'Java, Spring Boot, Spring Security, ReactJS, MySQL, Hibernate, JPA, AWS (EC2, S3, RDS, CloudWatch), Docker, Jenkins, Maven, Git',
};

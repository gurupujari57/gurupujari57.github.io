import type { Point } from './projects';

export const devops = {
  title: 'Deployment and DevOps',
  summary:
    'Experienced in deploying Java microservices and full-stack applications with Docker, Jenkins CI/CD, Red Hat OpenShift and AWS, supported by automated unit testing.',
  pipeline: [
    { title: 'Build', text: 'Git, Bitbucket and Maven' },
    { title: 'Test', text: 'Unit tests in JUnit and Mockito' },
    { title: 'Package', text: 'Docker containers' },
    { title: 'Deploy', text: 'Jenkins CI/CD to OpenShift and AWS' },
    { title: 'Monitor', text: 'CloudWatch and Prometheus' },
  ] satisfies Point[],
  deployments: [
    {
      title: 'Banking platform on OpenShift',
      text: 'Microservices containerized with Docker and released to Red Hat OpenShift through Jenkins.',
    },
    {
      title: 'Online shopping website on AWS',
      text: 'Deployed on EC2, S3 and RDS with Docker and Jenkins, and monitored through CloudWatch.',
    },
  ] satisfies Point[],
};

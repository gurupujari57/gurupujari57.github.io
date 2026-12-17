export interface Entry {
  title: string;
  when: string;
  text: string;
}

export const background: { heading: string; entries: Entry[] }[] = [
  {
    heading: 'Work',
    entries: [
      {
        title: 'Software Engineer (Java), Siddhatech Software Service Ltd.',
        when: 'Jul 2023 – present',
        text: 'Microservices, APIs, payments and performance work for a banking platform, in an Agile/Scrum team.',
      },
    ],
  },
  {
    heading: 'Education',
    entries: [
      {
        title: 'PG-DAC, Post Graduate Diploma in Advanced Computing',
        when: 'Sep 2022 – Mar 2023',
        text: 'Sunbeam Institute of Information Technology (CDAC). Java, Java EE, ReactJS, MySQL, data structures and operating systems.',
      },
      {
        title: 'B.Tech, Electrical Engineering',
        when: '2016 – 2020',
        text: 'Rajarambapu Institute of Technology, Rajaramnagar. CGPA 7.56.',
      },
    ],
  },
];

export const siteConfig = {
  name: "David Lee",
  title: "Software Engineer",
  description: "Portfolio website of David Lee",
  accentColor: "#1d4ed8",
  // Optional: shows a "Download Resume" button in the hero when set
  resumeUrl:
    "https://drive.google.com/file/d/1groNlc35xKf-7QjuI5L2L9pBSdF3nU_d/view?usp=sharing",
  social: {
    email: "davidhlee2@gmail.com",
    linkedin: "https://www.linkedin.com/in/davidhlee2/",
    twitter: "",
    github: "https://github.com/leeh7",
  },
  aboutMe:
    "Hi! My name is David Lee, and I am a Software Engineer based in the Boston area. I'm a motivated software engineer who enjoys software development as well as designing quality software experiences through great design and engineering. I am an avid self-learner that enjoys being challenged and learning about new ideas or ways to solve problems. I love collaborating with others to explore the world around us through technology. Outside of work, I can be found playing tennis, following my favorite sports teams, reading, cooking, exercising, or listening to my favorite podcasts.",
  skills: [
    "JavaScript",
    "TypeScript",
    "React.JS",
    "Go",
    "C#",
    "Java",
    "SQL",
    "Python",
    "Node.JS",
    "React Native",
    "Redux",
    "Storybook",
    "Jest",
    "Git",
  ],
  projects: [
    {
      name: "MBTA Commuter Rail Departure Schedule",
      description:
        "Developed a responsive React app that displays upcoming outbound schedules for MBTA Commuter Rail’s North/South Station stops via MBTA V3 REST API.",
      link: "https://github.com/leeh7/dl-mbta-schedule-project",
      skills: ["React.JS", "REST API"],
    },
    {
      name: "SmartBrain",
      description:
        "Developed a full-stack React web app that uses Clarifai's Machine Learning API to detect faces on provided images. Uses associated REST API developed using Node.JS and Express.JS to handle backend requests/responses. Uses PostgreSQL database to store user accounts and information with app, API, and database hosted on Heroku. Independent, personal project developed as part of taking Andrei Neagoie's Complete Web Developer course on Udemy.",
      link: "https://github.com/leeh7/smart-brain",
      skills: ["React.JS", "Node.JS", "Express.JS", "PostgreSQL", "Heroku"],
    },
    {
      name: "SmartBrain API",
      description:
        "Developed REST API using Node.JS and Express.JS to handle backend requests/responses. Processes requests and responses to/from associated React app and PostgreSQL database. Independent, personal project developed as part of taking Andrei Neagoie's Complete Web Developer course on Udemy.",
      link: "https://github.com/leeh7/smartbrain-api",
      skills: ["Node.JS", "Express.JS", "PostgreSQL"],
    },
    {
      name: "Smack iOS App",
      description:
        "Developed a Slack-style channel-based chat messaging app using Chat API connected to MongoDB instance & hosted by Heroku. Independent, personal project developed as part of taking Devslopes iOS App Developer course on Udemy.",
      link: "https://github.com/leeh7/Smack",
      skills: ["iOS", "MongoDB", "Heroku"],
    },
    {
      name: "Pixel-City iOS App",
      description:
        "Developed an iOS app that retrieves geo-tagged photos from Flickr via API based in a mile radius around selected location.",
      link: "https://github.com/leeh7/pixel-city",
      skills: ["iOS", "Swift", "Flickr API"],
    },
    {
      name: "Clima iOS App",
      description:
        "Developed an iOS app that retrieves weather information based on current location or location name.",
      link: "https://github.com/leeh7/Clima",
      skills: ["iOS", "Swift"],
    },
    {
      name: "Bitcoin-Ticker iOS App",
      description:
        "Developed an iOS app that retrieves current asking price of bitcoin in numerous currencies.",
      link: "https://github.com/leeh7/Bitcoin-Ticker",
      skills: ["iOS", "Swift"],
    },
    {
      name: "Life Counter",
      description:
        "Life Counter is a published Android app personal project I developed during the Summer of 2015 after my freshman year of college using Android Studio. This app can keep track of multiple players’ life points or tokens for when playing board games. I am solely responsible for the researching of Android concepts, development cycle, and debugging of this mobile app. I also have responded to user feedback and update app with improvements or fixing bugs as needed.",
      link: "https://github.com/leeh7/LifeCounter",
      skills: ["Android", "Java"],
    },
  ],
  experience: [
    {
      company: "Yahoo",
      title: "Software Dev Engineer II (Yahoo Search)",
      dateRange: "March 2025 - December 2026",
      bullets: [
        "Architected and launched real-time AI voice chat for Yahoo Scout in React Native across iOS and Android (410K+ users), building low-latency streaming pipelines with ElevenLabs, LiveKit, and Gemini",
        "Drove AI Summary in Yahoo Search mobile app to GA (19K+ DAU), validating variants via A/B testing and telemetry to select the winning UX that lifted quality clicks 54%, cut bad clicks 75%, and grew MoM engagement 25%",
        "Authored reusable agent skills for the team's AI harness and built an automated Voice QA agent pipeline (7 nightly release candidate checks), accelerating release velocity and removing manual audio testing",
        "Established the greenfield Yahoo Home mobile app CI/CD infrastructure via configuring signing workflows, self hosted GitHub runners, Chromatic visual checks, TestFlight delivery, and automated QR code PR previews",
        "Resolved critical iOS and Android regressions across native audio lifecycles, startup initialization, and embedded WebViews, shipping same-day hotfixes to protect releases",
        "Cut Sentry errors by 70%, affected users by 62%, and Android ANRs by 35% via data-driven triage, while directing 10+ releases and shipping an App Store review prompt in 24 hours",
      ],
    },
    {
      company: "Versant Media (Formerly NBC Sports Next)",
      title: "Software Engineer II - Mobile",
      dateRange: "January 2022 - March 2025",
      bullets: [
        "Designed and shipped client-server data caching on GolfPass with React Query, cutting redundant API calls and improving app launch and load times by 45%",
        "Led cross-team delivery of REST playlist endpoints and end-to-end playlist workflows across mobile and OTT clients in React Native",
        "Implemented new GolfPass user onboarding experience via multi-platform Account Intro Flow initiative using React Native and consolidated tv app codebases, resulting in more efficient development processes and increased productivity",
        "Integrated OneTrust for GolfPass mobile apps using React Native, ensuring legal and privacy compliance, safeguarding user data integrity, and minimizing the risk of legal penalties",
      ],
    },
    {
      company: "Dispatch",
      title: "Software Engineer",
      dateRange: "January 2021 - January 2022",
      bullets: [
        "Built and tested end-to-end features across 5+ React.js SaaS apps, Go microservices, and React Native apps on AWS and SQL, lifting customer productivity 30% for 200+ businesses",
        "Coordinated with cross-functional teams of developers, product managers, & stakeholders using Agile processes to prioritize initiatives in relation to product roadmap and stakeholder needs in weekly sprints using Jira",
        "Built and tested shared UI library components to design specifications using Emotion, Storybook, React Testing Library, and Jest",
        "Maintained 99%+ service uptime during on-call rotations by triaging and resolving production issues in PagerDuty, Datadog, and Loggly",
      ],
    },
    {
      company: "eHana LLC",
      title: "Software Developer I",
      dateRange: "February 2019 - October 2020",
      bullets: [
        "Developed and implemented web-based Electronic Health Record software solution using the .NET stack (C#, SQL, JavaScript, Angular) to maintain over 100K+ of records across all agencies",
        "Coordinated across different teams to provide software inputs on new product developments, UX analysis and enhancements, and internal and customer support",
      ],
    },
    {
      company: "RoviSys",
      title: "Software Developer I",
      dateRange: "September 2018 - January 2019",
      bullets: [
        "Developed and implemented firm-wide software solutions using the .NET stack (including C# & MS SQL Server), including an internal tool to cut down on excess trend reports",
        "Managed the adaptation of a centralized version control management system through SVN to organize project source code, allowing the team to efficiently track and complete more than 4 new projects",
        "Manipulated time-series data of system processes on PI AF and PI Server to report actionable information using PI SDK, designing a way to enhance collection and analysis of automated system data",
      ],
    },
    {
      company: "Wentworth Institute of Technology",
      title: "Web & Database Developer Co-op",
      dateRange: "September 2017 – December 2017",
      bullets: [
        "Launched beta-version of kbDNA’s E-Commerce website using Ruby on Rails, HTML/CSS, JavaScript, and third-party REST APIs",
        "Incorporated Agile project-development concepts with daily Scrum meetings to streamline project workflow",
        "Organized primary communication infrastructure for project between client and development team",
        "Integrated website feature enabling payment handling via Stripe API",
      ],
    },
    {
      company: "HealthcareSource",
      title: "Web Developer Intern",
      dateRange: "January 2017 – April 2017",
      bullets: [
        "Designed, developed, and deployed 10 responsive websites for clients’ talent management platform using ColdFusion, HTML/CSS (Bootstrap), and JavaScript (JQuery)",
        "Coordinated with clients for QA sessions 3 times a week for interactive feedback; managed their bug fixes, enhancement changes, and UX integrations",
        "Maintained over 30 live Application client sites by working with client representatives to address tickets or requests",
        "Used TFS on Visual Studio as version control platform to organize source code",
        "Updated and integrated interactive I-9 and W-4 forms for over 200 clients using JavaScript",
      ],
    },
    {
      company: "Eaton Vance",
      title: "Business Intelligence Data Analyst Co-op",
      dateRange: "May 2016 – August 2016",
      bullets: [
        "Deployed Tableau Server for the Finance & Accounting Reporting work group, consisting of assigning users to access groups, compartmentalizing content permissions, and migrating existing reports",
        "Developed Reporting Knowledge Tool web app using JavaScript and PHP to streamline work flow for sales representatives",
        "Created data visualizations of company sales data using D3.js to demo potential of technology for future reporting purposes",
      ],
    },
    {
      company: "Center of Academic Excellence at Wentworth Institute of Technology",
      title: "Peer Tutor",
      dateRange: "September 2015 – August 2018",
      bullets: [
        "Tutor students in Computer Science and Mathematics courses to improve classroom performance and understanding of material.",
        "Explain difficult concepts to ensure individual students understands material using examples and homework review.",
        "Adapt teaching style to cater to each individual student’s needs or specific requests.",
      ],
    },
  ],
  education: [
    {
      school: "Wentworth Institute of Technology",
      degree: "Bachelor of Science in Computer Science",
      dateRange: "",
      achievements: [
        "Minor in Applied Mathematics",
        "Graduated Cum Laude",
        "Overall GPA: 3.65/4.00",
        "Major GPA: 3.81/4.00",
      ],
    },
  ],
};

// What each stop says. Order matters: it is the order of the route, and fact 1 belongs to spot 1 in the scene.
export const STOPS = [
  {
    id: 'school', scene: 'school', year: '2013', painted: '2013', short: 'Đinh Thiện Lý', floor: '#ffe09a',
    dates: 'Aug 2013 – May 2020', title: 'Đinh Thiện Lý School', role: 'Secondary and high school, Ho Chi Minh City',
    facts: [
      ['Physics olympiad, gold twice', 'Gold at the city’s “30 April” olympiad in 2018 and 2019, and two prizes in the city physics contest.'],
      ['Top five of the class of 2020', 'Finished among the five best graduates of the year, with a grade of 9.3 out of 10.'],
      ['Scholarship, 2017 to 2020', 'Kept the academic scholarship every year from 2017 to graduation.'],
      ['Water rockets and a summer camp', 'In 2018: entered the Vietnam Water Rocket Competition, and led a team at a bilingual camp, teaching Vietnamese to Taiwanese-Vietnamese teenagers.'],
    ],
  },
  {
    id: 'campus', scene: 'campus', year: '2020', painted: '2020', short: 'University of London', floor: '#aee3d6',
    dates: 'Aug 2020 – May 2023', title: 'University of London', role: 'BSc (Hons) Data Science and Business Analytics, at SIM Global Education',
    facts: [
      ['First Class Honours', 'The highest class for a University of London bachelor’s degree. 11 of 12 units at First Class.'],
      ['SIM Silver Award', 'For top students in the graduating cohort.'],
      ['Commendation Award, twice', 'For academic achievement, in 2021 and 2022.'],
      ['International Student Night', 'Performed for SIM’s Vietnamese community, and led its training every two weeks.'],
    ],
  },
  {
    id: 'prudential', scene: 'analytics', year: '2023', painted: '2023', short: 'Prudential', floor: '#bcd8fb',
    dates: 'Jun 2023 – Dec 2025', title: 'Prudential Vietnam', role: 'Management Trainee, Data Analytics',
    facts: [
      ['A BI system that runs 3x faster', 'Led the data model redesign and the pipeline optimization behind it.'],
      ['100+ standard metrics', 'For compensation design, performance tracking and win/loss analysis.'],
      ['Dashboards for 200+ people', 'Self-service analytics on top of the warehouse and data marts.'],
      ['Five roles on one data team', 'Data warehouse engineer, BI analyst, data scientist, data business partner and data analyst, in two and a half years.'],
    ],
  },
  {
    id: 'manager', scene: 'science', year: 'Jan 2026', painted: '2026', short: 'Prudential, manager', floor: '#fcc7b8',
    dates: 'Jan – Aug 2026', title: 'Prudential Vietnam', role: 'Data Science Manager',
    facts: [
      ['An early warning model', 'Flags high-risk cases with 74.5% precision and 75.6% recall, and cuts manual review by more than half.'],
      ['Churn models, run monthly', 'Automated monthly pipelines, with monitoring on every model.'],
      ['A GenAI knowledge hub', 'Answers business questions over product, underwriting and claims data. Python, FastAPI, OpenAI API, Docker.'],
      ['Workshops and AI training', 'Ran the data workshops of 2024, 2025 and 2026, trained 200+ colleagues in AI and A/B testing, and joined regional AI forums as an AI Ambassador.'],
    ],
  },
  {
    id: 'tiger', scene: 'tiger', year: 'Sep 2026', painted: 'Now', short: 'Tiger Tribe', floor: '#cfeaa0',
    dates: 'Sep 2026 – now', title: 'Tiger Tribe', role: 'Machine Learning Engineer, APAC D&A Hub',
    facts: [
      ['One build, many markets', 'Use cases go out country by country with Databricks Asset Bundles and Hydra configs.'],
      ['Impact, measured', 'Analyzed the pilot of a product recommendation model with CUPED, and set up the team’s shared repository for measuring value.'],
      ['Dataflows and mart tables', 'Owns the flows that build the tables behind the dashboards.'],
      ['One way of working', 'Set up a Jira-based governance framework for logging and tracking the team’s work.'],
    ],
  },
];
export const PLAIN = '#fff1dc'; // floor colour when the whole route is in view

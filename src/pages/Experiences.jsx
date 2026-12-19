import Page from "../components/portfolio/Page.jsx";
import { revealDelay } from "../hooks/useReveal.js";

const experiences = [
  {
    company: "S-Prep Bootcamp",
    title: "Founder and Managing Director",
    date: "May 2025 - Present",
    details: [
      "Oversee and manage the overall daily operations of the bootcamp.",
      "Develop strategic initiatives to drive business growth and student enrollment.",
      "Build partnerships and maintain relationships with mentors and stakeholders.",
    ],
  },
  {
    company: "PT WebHozz Media",
    title: "Part-time IT Trainer",
    date: "March 2024 - Present",
    details: [
      "Providing individualized support and guidance to trainees.",
      "Developing lesson plans and training materials for Web Development.",
      "Evaluating trainees' progress and offering feedback.",
    ],
  },
  {
    company: "BINUS University",
    title: "Education Counselor",
    date: "June 2024 - Present",
    details: [
      "Conducting presentations and webinars.",
      "Providing guidance to prospective students.",
      "Supporting recruitment with admissions and marketing.",
    ],
  },
  {
    company: "Eventber Pte. Ltd.",
    title: "Fullstack Developer",
    date: "March 2025 - Aug 2025",
    details: [
      "Developing software solutions using Laravel, NextJS, NodeJS, etc.",
      "Integrating systems and developing APIs.",
      "Improving performance and ensuring development quality.",
    ],
  },
  {
    company: "Dinas Pendidikan Provinsi Jawa Barat",
    title: "Frontend Developer",
    date: "May 2024 - November 2024",
    details: [
      "Creating responsive web pages using NextJS.",
      "Integrating frontend with backend via RESTful APIs.",
      "Writing clean and maintainable code.",
    ],
  },
  {
    company: "PT TenizenCode Indonesia",
    title: "Project Manager, Full Stack Developer",
    date: "February - June 2024",
    details: [
      "Defining project scope and timelines.",
      "Communicating with stakeholders and managing risks.",
      "Leading teams to deliver results.",
    ],
  },
  {
    company: "PT Laisindo Anugerah Jaya Abadi",
    title: "Freelance Web Developer",
    date: "August - September 2023",
    details: [
      "Writing clean code with Laravel.",
      "Creating UI designs and layouts.",
      "Designing database structure and testing.",
    ],
  },
  {
    company: "PT Solusi Intek Indonesia",
    title: "Software Developer",
    date: "October 2022 - March 2023",
    details: [
      "Programming and debugging software.",
      "Collaborating with developers and managers.",
      "Conducting project analysis and breakdown.",
    ],
  },
];

export default function Experiences() {
  return (
    <Page title="Experience" description="Past professional experiences.">
      <div className="pf-page-list">
        {experiences.map((exp, index) => (
          <div
            key={exp.company}
            className="pf-experience-entry pf-page-row"
            data-reveal=""
            style={revealDelay(index)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
              <h3 className="pf-experience-title">{exp.title}</h3>
              <span className="pf-experience-date">{exp.date}</span>
            </div>
            <p className="pf-experience-role" style={{ margin: 0 }}>
              {exp.company}
            </p>
            <ul className="pf-experience-entry-details">
              {exp.details.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Page>
  );
}

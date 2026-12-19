import Page from "../components/portfolio/Page.jsx";
import { revealDelay } from "../hooks/useReveal.js";

const groups = [
  {
    year: "2025",
    items: [
      "BINUS University Star Tech Scholarship 2025 Awardee",
      "Top 6 of Compsphere Hackathon 2025 by President University",
      "1st Place Winner of GDGoC BwAI Hackathon Chapter BION 2025",
      "BINUS University Computer Science S-Class Member (Excellence Class Program)",
      "Mentor of Gold Medalist of Lomba Kompetensi Siswa Nasional 2025 (Web Technologies)",
      "Mentor of 1st Place Winner of Lomba Kompetensi Siswa Nasional 2025 (Web Technologies)",
    ],
  },
  {
    year: "2024",
    items: [
      "BINUS University Widia Scholarship 2024 Awardee (Fully-funded Undergraduate Scholarship)",
      "1st Place Winner of Universitas Nasional FTKI Confest Koding Cepat Competition 2024",
      "Mentor of 5th Ranked of Lomba Kompetensi Siswa Nasional 2024 (Web Technologies)",
      "Mentor of 2nd Place Winner of Lomba Kompetensi Siswa Wilayah Jakarta Timur 2 2024 (Web Technologies)",
    ],
  },
  {
    year: "2023",
    items: [
      "Winner of Best Overall and Best Backend Category of Ayo Bisa Indonesia Competition 2023",
      "Bronze Medalist of Lomba Kompetensi Siswa Nasional 2023 (Web Technologies)",
      "1st Place Winner of Lomba Kompetensi Siswa Provinsi DKI Jakarta 2023 (Web Technologies)",
      "1st Place Winner of Lomba Kompetensi Siswa Wilayah Jakarta Timur 2 2023 (Web Technologies)",
      "3rd Place Winner of Lomba Kompetensi Siswa Wilayah Jakarta Timur 2 2022 (Web Technologies)",
      "Highest TOEIC score at SMK Negeri 10 Jakarta (935)",
      "Semifinalist (Top 50) of Kompetensi Literasi dan Numerasi Tingkat Nasional 2023",
    ],
  },
  {
    year: "2022 and older",
    items: [
      "Pelajar Pelopor Lalu Lintas dan Angkutan Jalan DKI Jakarta 2022",
      "Best Graduate of 2021 Class of Santo Yoseph Junior High School",
      "Best Brainly.id Moderator (August 2020)",
    ],
  },
];

export default function Achievements() {
  return (
    <Page title="Achievements" description="Highlights of my personal achievements.">
      <div className="pf-page-list">
        {groups.map((group, groupIndex) => (
          <div key={group.year}>
            <h2 className="pf-page-year" data-reveal="">
              {group.year}
            </h2>
            {group.items.map((item, index) => (
              <div
                key={item}
                className="pf-page-row"
                data-reveal=""
                style={revealDelay(index + groupIndex)}
              >
                <div className="pf-page-row-description" style={{ marginTop: 0 }}>
                  {item}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Page>
  );
}

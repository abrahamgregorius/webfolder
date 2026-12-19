import Page, { PageLink } from "../components/portfolio/Page.jsx";
import { revealDelay } from "../hooks/useReveal.js";
import { projects as homeProjects } from "../data/portfolio.js";

const projects = [
  { title: "TenizenMart", description: "All-in-one web app for school transactions", link: "" },
  { title: "JFLS Hub v3", description: "Jabar Future Leaders Scholarship portal", link: "" },
  { title: "SalesPoint", description: "Compact web-based POS application", link: "https://github.com/abrahamgregorius/salespoint" },
  { title: "The Borobudur", description: "Interactive site about Borobudur Temple", link: "https://github.com/Connexsoft-Team/the-borobudur" },
  { title: "Kryptonim", description: "Modern and minimalistic landing page", link: "https://github.com/abrahamgregorius/kryptonim" },
  { title: "Fintech Web App", description: "BNSP Competency Certification Test - Web", link: "https://github.com/abrahamgregorius/usk-web" },
  { title: "Fintech Mobile App", description: "BNSP Competency Certification Test - Mobile", link: "https://github.com/abrahamgregorius/usk-mobile" },
  { title: "Liga SMK Slicing", description: "Slicing test for Liga SMK Competition", link: "https://github.com/abrahamgregorius/ligasmkslicing" },
  { title: "Laisindo", description: "Laisindo Autoparts company profile website", link: "https://laisindo.com" },
  { title: "Mauvin", description: "Theme for a Wordpress-based website", link: "https://github.com/abrahamgregorius/mauvin" },
  { title: "CSD", description: "Customer Service Administrator Dashboard", link: "" },
  { title: "ClickCart", description: "Template for an online shop website", link: "" },
  { title: "ExpenTrack", description: "Website for tracking personal expenses", link: "" },
  { title: "GmailBot", description: "A bot to generate Gmail accounts by using UIAutomator", link: "" },
  { title: "ShopeeFSBot", description: "Shopee Flash Sale autoclicker bot by using UIAutomator", link: "" },
  { title: "RecipeCrate App", description: "Result of LKSN server side module training", link: "" },
  { title: "Vaccinify App", description: "Result of LKSN server side module training", link: "" },
  { title: "Job Vacancy App", description: "Result of LKSN server side module training", link: "" },
  { title: "Head Soccer Game", description: "Result of LKS Nasional 2023 client side module", link: "" },
  { title: "PvZ Game", description: "Result of LKS DKI Jakarta 2023 client side module", link: "https://github.com/abrahamgregorius/seleknaspvz" },
  { title: "Snake Game", description: "Result of LKSN client side module training", link: "https://github.com/abrahamgregorius/snakegame" },
  { title: "Othello Game", description: "", link: "" },
  { title: "TeleAuto", description: "Automating Telegram tasks and functions with a bot", link: "https://github.com/abrahamgregorius/telegramAutomation" },
  { title: "WhatsAuto", description: "Automating Whatsapp tasks and functions with a bot", link: "https://github.com/abrahamgregorius/whatsappAutomation" },
];

// Curated repos from the homepage, shown first. Skips ones already listed above.
const curated = homeProjects.secondary
  .filter((p) => !projects.some((existing) => existing.title === p.name))
  .map((p) => ({ title: p.name, description: p.description, link: p.link }));

const allProjects = [...curated, ...projects];

export default function Projects() {
  return (
    <Page title="Projects" description="Selected and recent work.">
      <div className="pf-page-list">
        {allProjects.map((item, index) => (
          <PageLink
            key={item.title}
            href={item.link || null}
            external
            data-reveal=""
            style={revealDelay(index)}
          >
            <div className="pf-page-row-name">{item.title}</div>
            {item.description ? (
              <div className="pf-page-row-description">{item.description}</div>
            ) : null}
          </PageLink>
        ))}
      </div>
    </Page>
  );
}

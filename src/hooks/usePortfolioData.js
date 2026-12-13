import { useEffect, useState } from "react";

const DATA_URL =
  "https://raw.githubusercontent.com/CodeWithUsmanOfficial25/personal-portfolio/main/public/portfolio-data.json";

const PROJECTS_API =
  "https://api.github.com/repos/CodeWithUsmanOfficial25/JavaScript-Real-World-Projects/contents";

const fallbackData = {
  skills: [],
  services: [],
  projects: []
};

function formatProjectName(folder) {
  return folder
    .replace(/^\d+-/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, letter => letter.toUpperCase());
}

export function usePortfolioData() {
  const [data, setData] = useState(fallbackData);

  useEffect(() => {
    let active = true;

    async function loadPortfolio() {
      try {
        const [dataResponse, projectsResponse] = await Promise.all([
          fetch(`${DATA_URL}?t=${Date.now()}`),
          fetch(PROJECTS_API, {
            headers: { Accept: "application/vnd.github+json" }
          })
        ]);

        if (!dataResponse.ok) {
          throw new Error("Portfolio data could not be loaded.");
        }

        const remoteData = await dataResponse.json();

        let projects = remoteData.projects || [];

        if (projectsResponse.ok) {
          const folders = await projectsResponse.json();

          const projectFolders = folders
            .filter(item => item.type === "dir" && /^\d{2}-/.test(item.name))
            .sort((a, b) => a.name.localeCompare(b.name));

          projects = projectFolders.map((folder, index) => {
            const saved = remoteData.projects?.find(
              project => project.folder === folder.name
            );

            return {
              number: folder.name.match(/^\d+/)?.[0] || String(index + 1).padStart(2, "0"),
              title: saved?.title || formatProjectName(folder.name),
              type: saved?.type || "WEB APPLICATION",
              description: saved?.description ||
                "Explore this project, its features and implementation on GitHub.",
              tags: saved?.tags || ["JavaScript", "HTML", "CSS"],
              url: folder.html_url
            };
          });
        }

        if (active) {
          setData({
            skills: remoteData.skills || [],
            services: remoteData.services || [],
            projects
          });
        }
      } catch (error) {
        console.error("Portfolio data loading failed:", error);
      }
    }

    loadPortfolio();

    return () => {
      active = false;
    };
  }, []);

  return data;
}

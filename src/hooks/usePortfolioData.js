import { useEffect, useState } from 'react'

const DATA_URL = '/portfolio-data.json'
const PROJECTS_API = 'https://api.github.com/repos/CodeWithUsmanOfficial25/JavaScript-Real-World-Projects/contents'

const emptyData = { skills: [], services: [], projects: [] }

function titleFromFolder(folder) {
  return folder.replace(/^\d+-/, '').replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase())
}

export function usePortfolioData() {
  const [data, setData] = useState(emptyData)

  useEffect(() => {
    let active = true

    async function loadData() {
      try {
        const [dataResponse, projectsResponse] = await Promise.all([
          fetch(DATA_URL),
          fetch(PROJECTS_API, { headers: { Accept: 'application/vnd.github+json' } }),
        ])

        if (!dataResponse.ok) throw new Error('Portfolio data unavailable')
        const savedData = await dataResponse.json()
        let projects = savedData.projects || []

        if (projectsResponse.ok) {
          const folders = await projectsResponse.json()
          const projectFolders = folders
            .filter(item => item.type === 'dir' && /^\d{2}-/.test(item.name))
            .sort((a, b) => a.name.localeCompare(b.name))

          projects = projectFolders.map((folder, index) => {
            const saved = (savedData.projects || []).find(project => project.folder === folder.name)
            return {
              number: folder.name.match(/^\d+/)?.[0] || String(index + 1).padStart(2, '0'),
              title: saved?.title || titleFromFolder(folder.name),
              type: saved?.type || 'JAVASCRIPT PROJECT',
              description: saved?.description || 'A practical frontend project. Explore its source code and implementation on GitHub.',
              tags: saved?.tags || ['JavaScript', 'HTML', 'CSS'],
              url: folder.html_url,
            }
          })
        }

        if (active) {
          setData({
            skills: savedData.skills || [],
            services: savedData.services || [],
            projects,
          })
        }
      } catch (error) {
        console.error('Portfolio data could not be loaded:', error)
        try {
          const response = await fetch(DATA_URL)
          const savedData = await response.json()
          if (active) setData({ ...emptyData, ...savedData })
        } catch {
          if (active) setData(emptyData)
        }
      }
    }

    loadData()
    return () => { active = false }
  }, [])

  return data
}

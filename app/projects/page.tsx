import Link from 'next/link';
import { ProfileData } from '@/types/profile';
import '../project.page.css';

async function getData(): Promise<ProfileData> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/profile.json`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  return res.json();
}

export default async function ProjectsPage() {
  const data = await getData();

  if (!data || typeof data !== 'object') {
    return <div>No project data found</div>;
  }

  if (!data.projects || typeof data.projects !== 'object') {
    return <div>No project data found</div>;
  }

  return (
    <main className="projects-page">
      <Link href="/" className="back-button">
        ← Zpět na úvod
      </Link>

      <h1>Moje projekty</h1>
      <ul className="projects-list">
        {data.projects.map((project, index) => (
          <li key={project.id} className="project-item">
            <Link href={`/project/${index}`} className="project-link">
              <img
                src={project.img}
                alt={project.title}
                className="project-img"
              />
              <div className="project-info">
                <h2>{project.title}</h2>
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <p>{project.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

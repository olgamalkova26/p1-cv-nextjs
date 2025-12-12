import Link from 'next/link';
import { ProfileData } from '@/types/profile';
import '../../projectDetail.page.css';

async function getData(): Promise<ProfileData> {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/profile.json`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }

  return res.json();
}

export default async function ProjectDetailPage({
  params,
}: {
  params: { projectID: string };
}) {
  const data = await getData();

  if (!data || typeof data !== 'object') {
    return <div>No project data found</div>;
  }

  if (!data.projects || typeof data.projects !== 'object') {
    return <div>No project data found</div>;
  }

  const currentProjectIndex = parseInt(params.projectID);
  const currentProject = data.projects[currentProjectIndex];

  if (!currentProject) {
    return <div>Project not found</div>;
  }

  return (
    <main className="project-detail-page">
      <Link href="/projects" className="back-button">
        ← Zpět na projekty
      </Link>

      <div className="project-detail">
        <img
          src={currentProject.img}
          alt={currentProject.title}
          className="project-detail-img"
        />

        <h1>{currentProject.title}</h1>

        <div className="project-tags">
          {currentProject.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>

        <p className="project-description">{currentProject.description}</p>

        {currentProject.url && currentProject.url !== '#' && (
          <a
            href={currentProject.url}
            target="_blank"
            rel="noopener noreferrer"
            className="project-url"
          >
            Zobrazit projekt →
          </a>
        )}
      </div>
    </main>
  );
}

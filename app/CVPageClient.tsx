'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ProfileData } from '@/types/profile';
import Header from '@/components/header/Header';
import Footer from '@/components/footer/Footer';
import CvSection from '@/components/cvSection/CvSection';
import JobItem from '@/components/job/JobItem';
import SkillList from '@/components/skills/SkillList';
import Modal from '@/components/modal/Modal';
import JobModalContent from '@/components/job/JobModalContent';

interface CVPageClientProps {
  data: ProfileData;
}

export default function CVPageClient({ data }: CVPageClientProps) {
  const [selectedJobIndex, setSelectedJobIndex] = useState<number | null>(null);
  const router = useRouter();
  const { personalInfo, jobs, metadata, links, projects } = data;

  const closeModal = () => {
    setSelectedJobIndex(null);
  };

  return (
    <main className="cv" style={{ background: 'whitesmoke' }}>
      {selectedJobIndex !== null && selectedJobIndex >= 0 && selectedJobIndex < jobs.length && (
        <Modal
          title={
            <JobItem
              title={jobs[selectedJobIndex].title}
              icon={jobs[selectedJobIndex].icon}
              period={jobs[selectedJobIndex].period}
            />
          }
          onClose={closeModal}
        >
          <JobModalContent
            skills={jobs[selectedJobIndex].skills}
            description={jobs[selectedJobIndex].description}
          />
        </Modal>
      )}

      <Header
        name={personalInfo.name}
        email={personalInfo.email}
        phone={personalInfo.phone}
        website={personalInfo.website}
        photoSrc={personalInfo.photoSrc}
      />

      <CvSection title="Pracovní zkušenosti">
        {jobs.map((experience, index) => (
          <JobItem
            key={experience.title}
            title={experience.title}
            icon={experience.icon}
            period={experience.period}
            onClick={() => setSelectedJobIndex(index)}
          />
        ))}
      </CvSection>

      <CvSection title="Dovednosti">
        <SkillList skills={metadata.skills} />
      </CvSection>

      <CvSection title="Projekty">
        {projects.map((project, index) => (
          <JobItem
            key={project.id}
            title={project.title}
            icon={project.img}
            period={project.tags.join(', ')}
            onClick={() => router.push(`/project/${index}`)}
          />
        ))}
      </CvSection>

      <Footer links={links} />
    </main>
  );
}

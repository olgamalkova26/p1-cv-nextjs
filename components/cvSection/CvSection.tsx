import { ReactNode } from 'react';

interface CvSectionProps {
  title: string;
  children: ReactNode;
}

const CvSection = ({ title, children }: CvSectionProps) => {
  return <section className="cv-section">
    <h2>
      {title}
    </h2>
    {children}
  </section>
}

export default CvSection;

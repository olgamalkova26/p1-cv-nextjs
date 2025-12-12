import './skills.css';

interface SkillListProps {
  skills: string[];
}

const SkillList = ({ skills }: SkillListProps) => {
  return (
    <ul className="skill-list">
      {skills.map((skillData, i) => (
        <li className="skill-item" key={i}>{skillData}</li>
      ))}
    </ul>
  );
};

export default SkillList;

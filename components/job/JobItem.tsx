import './jobItem.css';

interface JobItemProps {
  icon: string;
  title: string;
  period: string;
  onClick?: () => void;
}

const JobItem = ({ icon, title, period, onClick }: JobItemProps) => {
  return (
    <li className="work-item" onClick={onClick}>
      <img src={icon} alt="ikona práce" className="work-item-icon" />
      <div className="work-item-content">
        <span className="work-item-title">{title}</span>
        <span className="work-item-period">{period}</span>
      </div>
    </li>
  );
};

export default JobItem;

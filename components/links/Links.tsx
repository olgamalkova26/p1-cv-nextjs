import { Link } from "@/types/profile";

interface LinksProps {
  links: Link[];
}

const Links = ({ links }: LinksProps) => {
  if (!links || links.length === 0) {
    return null;
  }

  return (
    <>
      {links.map((linkData, i) => (
        <a href={linkData.url} target="_blank" rel="noopener noreferrer" key={i}>
          {linkData.label}
        </a>
      ))}
    </>
  );
};

export default Links;

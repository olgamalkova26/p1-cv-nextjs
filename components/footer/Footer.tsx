import Links from "../links/Links";
import "./footer.css"
import { Link } from "@/types/profile";

interface FooterProps {
  links: Link[];
}

const Footer = ({ links }: FooterProps) => {
    return <footer className="cv-footer">
        <Links links={links} />
    </footer>
}

export default Footer;

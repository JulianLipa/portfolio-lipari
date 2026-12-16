import RollText from "../atoms/RollText";
import { SOCIAL_LINKS } from "../../lib/socials";

export default function SocialButtons() {
  return (
    <ul className="flex list-none flex-wrap gap-2">
      {SOCIAL_LINKS.filter((s) => s.href).map(({ name, href }) => (
        <li key={name}>
          <a href={href} target="_blank" rel="noopener noreferrer" className="btn-pill roll-host txt focus-ring">
            <RollText text={name} />
            <span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

import { NavLink } from "react-router-dom";
import { NavbarStyled } from "./Navbar.styled";
const links = [
  ["/", "VERDENSMÅLENE"],
  ["/undervisning", "UNDERVISNING"],
  ["/byg-dit-eget-maal", "BYG DIT EGET MÅL"],
  ["/faq", "FAQ"],
  ["/kontakt", "KONTAKT OS"],
  ["/login", "LOGIN"],
];
export const Navbar = () => (
  <NavbarStyled>
    <ul>
      {links.map(([to, label]) => (
        <li key={to}>
          {/* Only match Home exactly so it doesn't stay active on subroutes. */}
          <NavLink to={to} end={to === "/"}>
            {label}
          </NavLink>
        </li>
      ))}
    </ul>
  </NavbarStyled>
);

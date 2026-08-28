import { useLocation } from "react-router-dom";
import { PageTitleStyled } from "./PageTitle.styled";
const titles: Record<string, string> = {
  "/": "VERDENSMÅLENE",
  "/undervisning": "UNDERVISNING",
  "/byg-dit-eget-maal": "BYG DIT EGET MÅL",
  "/faq": "FAQ",
  "/kontakt": "KONTAKT OS",
  "/login": "LOGIN",
};
export const PageTitle = () => {
  const location = useLocation();

  // The homepage has its own hero, so skip the generic title bar there.
  if (location.pathname === "/") {
    return null;
  }

  // Use a shared title for all individual SDG goal pages.
  const title = location.pathname.startsWith("/maal/")
    ? "MÅL"
    : titles[location.pathname] || "VERDENSMÅLENE";
  return (
    <PageTitleStyled>
      <h1>{title}</h1>
    </PageTitleStyled>
  );
};

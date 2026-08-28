import logo from "../../assets/images/logo-sdg.svg";
import { Navbar } from "../Navbar/Navbar";
import { HeaderStyled, Logo, LogoLink } from "./Header.styled";

export const Header = () => (
  <HeaderStyled>
    <LogoLink to="/">
    <Logo src={logo} alt="FN's Verdensmål" />
    </LogoLink>
    <Navbar />
  </HeaderStyled>
);

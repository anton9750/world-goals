import { Link } from "react-router-dom";
import styled from "styled-components";

export const HeaderStyled = styled.header`
  position: sticky;
  top: 0;
  z-index: 30;
  background: #fff;
  border-top: 6px solid ${({ theme }) => theme.colors.blue};
  box-shadow: 0 1px 0 rgba(7, 24, 38, 0.08);
  min-height: 84px;
  padding: 14px max(30px, calc((100% - 850px) / 2));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
`;

// Style the router link so the logo keeps its original layout.
export const LogoLink = styled(Link)`
  display: block;
  line-height: 0;
`;

export const Logo = styled.img`
  width: 200px;
  max-width: auto;
`;
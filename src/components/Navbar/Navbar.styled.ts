import styled from "styled-components";
export const NavbarStyled = styled.nav`
  ul {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 16px;
    margin: 0;
    padding: 0;
  }
  a {
    font-family: ${({ theme }) => theme.fonts.main};
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }
  a:hover {
    color: ${({ theme }) => theme.colors.darkBlue};
  }
  a.active {
    color: ${({ theme }) => theme.colors.blue};
  }
  @media (max-width: 680px) {
    ul {
      gap: 9px;
    }
    a {
      font-size: 9px;
    }
  }
`;

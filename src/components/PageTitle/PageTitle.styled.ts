import styled from "styled-components";
export const PageTitleStyled = styled.section`
  background: ${({ theme }) => theme.colors.lightGray};
  padding: 18px max(30px, calc((100% - 850px) / 2));
  h1 {
    margin: 0;
    font-size: 19px;
  }
`;

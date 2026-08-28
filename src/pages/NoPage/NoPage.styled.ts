import styled from "styled-components";

export const NoPageStyled = styled.article`
  max-width: 600px;

  h2 {
    font-size: 17px;
  }

  p {
    line-height: 1.4;
  }

  a {
    display: inline-block;
    margin-top: 8px;
    color: ${({ theme }) => theme.colors.darkBlue};
    font-weight: bold;
  }
`;
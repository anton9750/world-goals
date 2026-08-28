import styled from "styled-components";
export const EducationStyled = styled.div`
  max-width: 800px;
  p {
    font-size: 14px;
    line-height: 1.3;
    margin-bottom: 16px;
  }
  section {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  article {
    height: 110px;
    color: #fff;
    display: grid;
    place-items: center;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 15px;
  }
  @media (max-width: 500px) {
    section {
      grid-template-columns: repeat(2, 1fr);
    }
  }
`;

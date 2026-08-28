import styled from "styled-components";
export const CustomGoalStyled = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 30px;
  aside {
    width: 180px;
    height: 180px;
    background: ${({ theme }) => theme.colors.blue};
    display: grid;
    place-items: center;
    color: #fff;
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 18px;
  }
  @media (max-width: 500px) {
    flex-direction: column;
  }
`;

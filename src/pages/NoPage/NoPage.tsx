import { Link } from "react-router-dom";
import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { NoPageStyled } from "./NoPage.styled";

export const NoPage = () => (
  <ContentWrapper
    pagetitle="Siden blev ikke fundet | FN's Verdensmål"
    description="Den ønskede side blev ikke fundet."
  >
    <NoPageStyled>
      <h2>Siden blev ikke fundet</h2>
      <p>Den side, du leder efter, findes ikke.</p>
      <Link to="/">← Tilbage til forsiden</Link>
    </NoPageStyled>
  </ContentWrapper>
);
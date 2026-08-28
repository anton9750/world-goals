import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { PageContent } from "../PageContent.styled";
import { CustomGoalStyled } from "./CustomGoal.styled";
export const CustomGoal = () => (
  <ContentWrapper
    pagetitle="Opret verdensmål | FN's Verdensmål"
    description="Opret og tilpas dit eget verdensmål."
  >
    <CustomGoalStyled>
      <PageContent>
        <h2>Mangler der et mål?</h2>
        <p>
          Med dette værktøj kan du bygge dit eget mål og dele det med resten af
          verden.
        </p>
        <label>
          Målsætning:
          <input placeholder="Indtast dit mål" />
        </label>
        <label>
          Forandring:
          <input placeholder="Indtast forandring i verden" />
        </label>
      </PageContent>
      <aside>MIN MÅLTEKST</aside>
    </CustomGoalStyled>
  </ContentWrapper>
);

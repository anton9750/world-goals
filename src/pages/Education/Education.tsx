import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { EducationStyled } from "./Education.styled";
const subjects = [
  ["BIOLOGI", "#ad1748"],
  ["BIOTEKNOLOGI", "#e2a82d"],
  ["KEMI", "#45a336"],
  ["DANSK", "#ed6df0"],
  ["DESIGN", "#3213bf"],
  ["HISTORIE", "#9ec8a3"],
  ["FYSIK", "#13769e"],
  ["IDRÆT", "#2db6d4"],
  ["MATEMATIK", "#6b98ab"],
];
export const Education = () => (
  <ContentWrapper
    pagetitle="Undervisning | FN's Verdensmål"
    description="Find inspiration og øvelser til undervisning i FN's Verdensmål."  
  >
    <EducationStyled>
      <p>
        Her finder du inspiration til din undervisning i form af introducerende
        øvelser, der kan bruges til at sætte verdensmålene i spil sammen med
        dine elever. Øvelserne er udarbejdet på baggrund af bogen “Bliver verden
        bedre”.
      </p>
      <section>
        {subjects.map(([name, color]) => (
          <article style={{ background: color }} key={name}>
            {name}
          </article>
        ))}
      </section>
    </EducationStyled>
  </ContentWrapper>
);

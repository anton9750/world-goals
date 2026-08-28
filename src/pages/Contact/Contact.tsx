import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { PageContent } from "../PageContent.styled";
export const Contact = () => (
  <ContentWrapper
    pagetitle="Kontakt | FN's Verdensmål"
    description="Kontakt os, hvis du har spørgsmål om FN's Verdensmål for bæredygtig udvikling."
  >
    <PageContent>
      <p>
        Udfyld og send formularen og vi vil hurtigst muligt besvare dine
        spørgsmål.
      </p>
      <form>
        <label>
          Navn*
          <input placeholder="Indtast dit navn" />
        </label>
        <label>
          Email*
          <input type="email" placeholder="Indtast din email" />
        </label>
        <label>
          Besked*
          <textarea placeholder="Indtast din besked" />
        </label>
        <button type="button">Send</button>
      </form>
    </PageContent>
  </ContentWrapper>
);

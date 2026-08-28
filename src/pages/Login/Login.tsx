import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { PageContent } from "../PageContent.styled";
export const Login = () => (
  <ContentWrapper
    pagetitle="Login | FN's Verdensmål"
    description="Log ind på FN's Verdensmål."
  >
    <PageContent>
      <p>
        Indtast din email og adgangskode og klik login for at logge ind. Din
        email vil aldrig blive offentliggjort.
      </p>
      <form>
        <label>
          Email*
          <input type="email" placeholder="Indtast din email" />
        </label>
        <label>
          Adgangskode*
          <input type="password" placeholder="Indtast din adgangskode" />
        </label>
        <button type="button">Login</button>
      </form>
    </PageContent>
  </ContentWrapper>
);

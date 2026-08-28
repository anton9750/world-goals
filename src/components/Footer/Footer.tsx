import danida from "../../assets/images/logo-danida.svg";
import globaleGymnasier from "../../assets/images/logo-globale-gymnasier.svg";
import msVerdensklasse from "../../assets/images/logo-ms-verdensklasse.svg";
import undp from "../../assets/images/logo-undp.svg";
import map from "../../assets/images/worldmap.png";
import { FooterStyled } from "./Footer.styled";
export const Footer = () => (
  <FooterStyled>
    <img className="map" src={map} alt="" />
    <div className="content">
      <div>
        <h2>OM HJEMMESIDEN</h2>
        <p>
          Dette digitale læringssite er udviklet af UNDP's nordiske kontor i
          Danmark, Globale Gymnasier og Mellemfolkeligt Samvirke/VerdensKlasse
          med støtte fra Danidas Oplysningsbevilling.
        </p>
        <p>
          Vores mål med dette site er at give lærere og elever på landets
          ungdomsuddannelser mulighed for at opnå viden, holdninger og
          handlingskompetence i forhold til FN's verdensmål for bæredygtig
          udvikling.
        </p>
        <h2>TILMELD NYHEDSBREV</h2>
        <p>
          Tilmeld dig vores nyhedsbrev og få sidste nyt tilsendt direkte til din
          indbakke.
        </p>
        <form>
          <input placeholder="Indtast din e-mail" />
          <button type="button">Tilmeld</button>
        </form>
        <strong>ANTAL SEKUNDER TIL 2030: 189176242087 sekunder</strong>
      </div>
      <div className="organizations">
        <h2>ORGANISATIONERNE BAG</h2>
        <div className="logos">
          <img src={undp} alt="UNDP" />
          <img src={msVerdensklasse} alt="Verdensklasse" />
          <img src={globaleGymnasier} alt="Globale Gymnasier" />
        </div>
        <h2>UDVIKLET MED STØTTE FRA DANIDAS OPLYSNINGSBEVILLING</h2>
        <img className="danida" src={danida} alt="Danida" />
      </div>
    </div>
  </FooterStyled>
);

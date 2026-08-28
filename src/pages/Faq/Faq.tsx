import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper";
import { FaqStyled } from "./Faq.styled";
const answers = [
  [
    "Hvad er verdensmålene?",
    "Den 25. september 2015 vedtog FN's medlemslande verdensmålene for bæredygtig udvikling, som gælder frem til 2030. De 17 verdensmål har 169 delmål og 230 globale indikatorer. Verdensmålene er den mest ambitiøse aftale for bæredygtig udvikling, som verdens ledere har vedtaget.",
  ],
  [
    "Hvordan blev verdensmålene udviklet?",
    "Det er FN's 193 medlemsstater, som i fællesskab har udviklet verdensmålene. Processen for udviklingen af verdensmålene er unik i FN's historie og er præget af gennemsigtighed, hvor repræsentanter fra regeringer, den private sektor, forskere, civilsamfund og millioner af borgere gav deres stemme.",
  ],
  [
    "Hvem har ansvaret for, at verdensmålene realiseres?",
    "Hvis verdensmålene skal indfries, skal alle dele af samfundet, organisationer, industri, den offentlige sektor, forskere og enkeltpersoner, inkluderes. Verdensmålene er for alle, og alle skal deltage aktivt i arbejdet.",
  ],
  [
    "Hvordan skal arbejdet med verdensmålene følges op?",
    "FN har udviklet globale indikatorer til måling af verdensmålenes resultater på globalt plan. Hvert land skal ligeledes udvikle nationale indikatorer og metoder for måling af arbejdet.",
  ],
  [
    "Hvordan hænger verdensmålene sammen?",
    "Selvom verdensmålene har 17 tal, betyder det ikke, at det ene mål prioriteres højere end et andet. Ved at opfylde ét mål forenkler det vejen mod et andet.",
  ],
  [
    "Hvorfor er det vigtigt, at alle kender verdensmålene?",
    "Eftersom verdensmålene gælder for alle mennesker på Jorden, er det første skridt, at alle kender til målene. Når alle kender målene, kan vi samle kræfterne og skabe bedre forudsætninger for at realisere dem.",
  ],
  [
    "Hvordan kan du selv bidrage til en bæredygtig udvikling?",
    "Alle kan bidrage til en bedre fremtid. Men måske kan det være svært at se, hvordan du som enkeltperson kan bidrage til realiseringen af verdensmålene. Der er flere muligheder for at gøre en forskel i din hverdag.",
  ],
];
export const Faq = () => (
  <ContentWrapper
    pagetitle="FAQ | FN's Verdensmål"
    description="Find svar på ofte stillede spørgsmål om FN's Verdensmål for bæredygtig udvikling." 
  >
    <FaqStyled>
      {answers.map(([question, answer]) => (
        <section key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
    </FaqStyled>
  </ContentWrapper>
);

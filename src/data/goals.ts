import goal1 from "../assets/images/17goals/goal1-no-poverty.svg";
import goal2 from "../assets/images/17goals/goal2-zero-hunger.svg";
import goal3 from "../assets/images/17goals/goal3-good-health-and-well-being.svg";
import goal4 from "../assets/images/17goals/goal4-quality-education.svg";
import goal5 from "../assets/images/17goals/goal5-gender-equality.svg";
import goal6 from "../assets/images/17goals/goal6-clean-water-and-sanitation.svg";
import goal7 from "../assets/images/17goals/goal7-affordable-clean-energy.svg";
import goal8 from "../assets/images/17goals/goal8-decent-work-and-economic-growth.svg";
import goal9 from "../assets/images/17goals/goal9-industry-innovation-infrastructure.svg";
import goal10 from "../assets/images/17goals/goal10-reduced-inequalities.svg";
import goal11 from "../assets/images/17goals/goal11-sustainable-cities-communities.svg";
import goal12 from "../assets/images/17goals/goal12-responsible-consumption.svg";
import goal13 from "../assets/images/17goals/goal13-climate-action.svg";
import goal14 from "../assets/images/17goals/goal14-life-below-water.svg";
import goal15 from "../assets/images/17goals/goal15-life-on-land.svg";
import goal16 from "../assets/images/17goals/goal16-peace-justice-strong-institutions.svg";
import goal17 from "../assets/images/17goals/goal17-partnerships-for-the-goals.svg";
const images = [
  goal1,
  goal2,
  goal3,
  goal4,
  goal5,
  goal6,
  goal7,
  goal8,
  goal9,
  goal10,
  goal11,
  goal12,
  goal13,
  goal14,
  goal15,
  goal16,
  goal17,
];
const names = [
  "Afskaff fattigdom",
  "Stop sult",
  "Sundhed og trivsel",
  "Kvalitetsuddannelse",
  "Ligestilling mellem kønnene",
  "Rent vand og sanitet",
  "Bæredygtig energi",
  "Anstændige jobs og økonomisk vækst",
  "Industri, innovation og infrastruktur",
  "Mindre ulighed",
  "Bæredygtige byer og lokalsamfund",
  "Ansvarligt forbrug og produktion",
  "Klimaindsats",
  "Livet i havet",
  "Livet på land",
  "Fred, retfærdighed og stærke institutioner",
  "Partnerskaber for handling",
];
// Local SDG images used by the goal grid and detail pages.
export const goals = images.map((image, index) => ({
  id: index + 1,
  image,
  title: names[index],
}));

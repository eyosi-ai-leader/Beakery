import CardGrid from "components/ui/CardGrid";
import Steps from "components/ui/Steps";
import InfoTable from "components/ui/InfoTable";
import Faq from "components/ui/Faq";
import CtaBox from "components/ui/CtaBox";
import { pageContent } from "data/pageContent";

const RENDERERS = {
  cards: CardGrid,
  steps: Steps,
  table: InfoTable,
  faq: Faq,
};

export default function PageSections({ id }) {
  const sections = pageContent[id] || [];
  return (
    <div className="sec">
      {sections.map(({ type, ...props }) => {
        const Section = RENDERERS[type];
        return <Section key={props.title} {...props} />;
      })}
      <CtaBox isContact={id === "contact"} />
    </div>
  );
}

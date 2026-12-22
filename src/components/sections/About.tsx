import { ScrollText } from '../common/ScrollText';
import { SplitHeading } from '../common/SplitHeading';

export function About() {
  return (
    <section id="about" className="about section" data-screen-label="§02 About">
      <div className="about__grid">
        <SplitHeading className="h2 about__h2" text="We keep your file in order, so you can run the business." />
        <ScrollText
          className="about__statement"
          text="HV Consultancy is a small HR and compliance practice in Hyderabad. If you know a form is due but not which one, or what it needs, call us. We explain it in plain words, ask only for what is missing, and prepare it properly."
        />
      </div>
    </section>
  );
}

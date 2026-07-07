import Container from "../common/Container";
import Counter from "../common/Counter";
import stats from "../../data/stats";

// Editable stat counters. Update the numbers in src/data/stats.js -- the
// counting animation triggers automatically once each is in view.
export default function Statistics() {
  return (
    <section className="relative border-y border-white/5 bg-base-panel py-20 md:py-28">
      <Container>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((stat) => (
            <Counter key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </Container>
    </section>
  );
}

import { Card } from '@/components/ui/Card.jsx';
import { CRITIQUES } from '@/data/critiques.js';

export function CritiquePanel() {
  return (
    <section>
      <p className="lede" style={{ marginTop: 0 }}>
        A framework you are going to run your life on deserves to be pushed on. Here is where this
        one is weakest.
      </p>
      <div className="grid-2" style={{ marginTop: 20 }}>
        {CRITIQUES.map((item) => (
          <Card key={item.title}>
            <h3 className="card-title">{item.title}</h3>
            <p className="body" style={{ margin: 0 }}>
              {item.body}
            </p>
          </Card>
        ))}
      </div>
      <p className="small" style={{ marginTop: 20 }}>
        None of this makes the framework useless. Prompts that get you to look at your calendar, your
        people and your health honestly are worth having, even when the scaffolding around them is
        borrowed.
      </p>
    </section>
  );
}

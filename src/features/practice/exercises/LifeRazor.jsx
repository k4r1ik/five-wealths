import { ExerciseIntro } from '@/components/practice/ExerciseIntro.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { TextArea } from '@/components/ui/Field.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { useStore } from '@/store/useStore.js';

const COLOR = 'var(--mental)';

const TESTS = [
  {
    key: 'controllable',
    title: 'Controllable',
    body: "It depends on my choices, not on anyone else's decision, on luck, or on an outcome I cannot force.",
  },
  {
    key: 'ripple',
    title: 'Ripple-creating',
    body: 'Honouring it forces good behaviour in other parts of my life as a side effect.',
  },
  {
    key: 'identity',
    title: 'Identity-defining',
    body: 'Someone who knows me would recognise this as a true statement about who I am.',
  },
];

export default function LifeRazor() {
  const { state, dispatch } = useStore();
  const razor = state.razor;
  const passed = TESTS.filter((t) => razor[t.key]).length;

  const patch = (patchObj) => dispatch({ type: 'PATCH_RAZOR', patch: patchObj });

  return (
    <div>
      <ExerciseIntro title="Life razor">
        A razor is a rule that makes a decision for you so you do not have to relitigate it every
        time. One sentence, present tense, about the kind of person you are. Bloom&rsquo;s is about
        coaching his son&rsquo;s teams — note that it says nothing about sport. It is a rule about
        being physically present, and it decides his travel, his job and his working hours without a
        further conversation.
      </ExerciseIntro>

      <Card>
        <Eyebrow style={{ marginBottom: 10 }}>I am the kind of person who —</Eyebrow>
        <TextArea
          label="Your life razor"
          value={razor.text}
          onChange={(e) => patch({ text: e.target.value })}
          placeholder="…is home for dinner on weeknights."
          style={{
            fontSize: 19,
            fontFamily: 'var(--font-display)',
            fontWeight: 600,
            lineHeight: 1.35,
          }}
        />
      </Card>

      <section style={{ marginTop: 22 }}>
        <Eyebrow style={{ marginBottom: 10 }}>Three tests — {passed}/3</Eyebrow>
        {TESTS.map((test) => {
          const on = Boolean(razor[test.key]);
          return (
            <button
              key={test.key}
              type="button"
              aria-pressed={on}
              onClick={() => patch({ [test.key]: !on })}
              style={{
                display: 'flex',
                gap: 12,
                width: '100%',
                textAlign: 'left',
                background: on ? 'var(--raised)' : 'none',
                border: '1px solid var(--rule)',
                borderLeft: on ? `3px solid ${COLOR}` : '1px solid var(--rule)',
                padding: 14,
                marginBottom: 8,
              }}
            >
              <span className="mono" style={{ fontSize: 15, color: on ? COLOR : 'var(--rule)' }}>
                {on ? '✓' : '○'}
              </span>
              <span>
                <span className="display" style={{ fontWeight: 700, fontSize: 15, display: 'block' }}>
                  {test.title}
                </span>
                <span className="small">{test.body}</span>
              </span>
            </button>
          );
        })}
      </section>

      {passed === TESTS.length && razor.text.trim() && (
        <Card accent={COLOR} style={{ marginTop: 16 }}>
          <p className="body" style={{ margin: 0 }}>
            That is a working razor. The test now is whether it survives an expensive decision. Expect
            to rewrite it in a year — it is supposed to change as the season does.
          </p>
        </Card>
      )}
    </div>
  );
}

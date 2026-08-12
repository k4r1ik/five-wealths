import { ExerciseIntro } from '@/components/practice/ExerciseIntro.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { TextArea } from '@/components/ui/Field.jsx';
import { useStore } from '@/store/useStore.js';

const PROMPTS = [
  { key: 'place', question: 'Where do you live, and what does the place look like?' },
  { key: 'people', question: 'Who is in the house with you, and who is nearby?' },
  { key: 'tuesday', question: 'Describe an ordinary Tuesday. Not a holiday — a Tuesday.' },
  {
    key: 'things',
    question: "What do you own that you don't own now? Be specific and be finite.",
  },
  {
    key: 'money',
    question: 'What does that life cost per month, and what would have to be true to fund it?',
  },
];

export default function EnoughLife() {
  const { state, dispatch } = useStore();
  const answered = PROMPTS.filter((p) => (state.enough[p.key] ?? '').trim()).length;

  const set = (field, value) => dispatch({ type: 'SET_FIELD', key: 'enough', field, value });

  return (
    <div>
      <ExerciseIntro title="Enough">
        Most people cannot say what enough looks like, which is why they never arrive at it — the
        target moves at exactly the speed they approach it. The fix is not a number. It is a picture
        detailed enough that you would notice if you were already living in it. Write the picture
        first. The number falls out of it.
      </ExerciseIntro>

      {PROMPTS.map((prompt, i) => (
        <Card key={prompt.key} number={i + 1} style={{ marginBottom: 12 }}>
          <p className="prompt" style={{ marginTop: 0, marginBottom: 10, paddingRight: 34 }}>
            {prompt.question}
          </p>
          <TextArea
            label={prompt.question}
            value={state.enough[prompt.key] ?? ''}
            onChange={(e) => set(prompt.key, e.target.value)}
          />
        </Card>
      ))}

      {answered === PROMPTS.length && (
        <Card accent="var(--financial)">
          <p className="body" style={{ margin: 0 }}>
            Now the useful question: how much of that is already true? For most people the honest
            answer is most of it, and the gap is one or two specific things rather than a different
            life. Diary this for a year from now and see whether the picture moved on its own.
          </p>
        </Card>
      )}
    </div>
  );
}

import { useState } from 'react';
import { ExerciseIntro } from '@/components/practice/ExerciseIntro.jsx';
import { ItemRow } from '@/components/practice/ItemRow.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { TextInput } from '@/components/ui/Field.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';
import { EmptyState } from '@/components/ui/EmptyState.jsx';
import { useStore } from '@/store/useStore.js';
import { createId } from '@/lib/id.js';

const MAX_GOALS = 25;
const MAX_CHOSEN = 5;

export default function TwoLists() {
  const { state, dispatch } = useStore();
  const [text, setText] = useState('');

  const full = state.goals.length >= MAX_GOALS;
  const locked = state.chosen.length >= MAX_CHOSEN;

  const add = () => {
    if (!text.trim() || full) return;
    dispatch({ type: 'ADD_ITEM', key: 'goals', item: { id: createId(), text: text.trim() } });
    setText('');
  };

  const chosen = state.goals.filter((g) => state.chosen.includes(g.id));
  const rest = state.goals.filter((g) => !state.chosen.includes(g.id));

  return (
    <div>
      <ExerciseIntro title="Two lists">
        Write down twenty-five things you want. Then circle five. The trap is assuming the other
        twenty are a nice-to-have list you will get to later — they are not. They are the twenty most
        convincing things that will keep you from the five, precisely because you genuinely want
        them. Avoid them at all costs until the five are done.
      </ExerciseIntro>

      <Card>
        <div className="row row-wrap">
          <div style={{ flex: '1 1 220px' }}>
            <TextInput
              label="Something you want"
              placeholder={`Something you want (${state.goals.length}/${MAX_GOALS})`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && add()}
              disabled={full}
            />
          </div>
          <Button size="sm" onClick={add} disabled={full || !text.trim()}>
            Add
          </Button>
        </div>
        <p className="small" style={{ marginTop: 10, marginBottom: 0 }}>
          {!full
            ? 'Get all twenty-five down before you start choosing. The last few are usually the honest ones.'
            : `Now pick five. ${state.chosen.length}/${MAX_CHOSEN} chosen.`}
        </p>
      </Card>

      {state.goals.length === 0 ? (
        <EmptyState>Career, money, health, people, projects, places. Anything you want.</EmptyState>
      ) : (
        <div className="grid-2" style={{ marginTop: 22 }}>
          <section>
            <Eyebrow style={{ marginBottom: 10 }}>
              The five {chosen.length ? `(${chosen.length})` : ''}
            </Eyebrow>
            {chosen.length === 0 && <EmptyState>Promote items from the other list.</EmptyState>}
            {chosen.map((goal) => (
              <ItemRow key={goal.id}>
                <span style={{ flex: 1, fontSize: 15 }}>{goal.text}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dispatch({ type: 'TOGGLE_CHOSEN', id: goal.id })}
                >
                  Drop
                </Button>
              </ItemRow>
            ))}
          </section>

          <section>
            <Eyebrow style={{ marginBottom: 10 }}>
              {locked ? 'Avoid at all costs' : 'Everything else'}
            </Eyebrow>
            {rest.map((goal) => (
              <ItemRow
                key={goal.id}
                onRemove={() => dispatch({ type: 'REMOVE_GOAL', id: goal.id })}
                removeLabel={`Delete ${goal.text}`}
              >
                <span
                  style={{
                    flex: 1,
                    fontSize: 15,
                    opacity: locked ? 0.5 : 1,
                    textDecoration: locked ? 'line-through' : 'none',
                  }}
                >
                  {goal.text}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dispatch({ type: 'TOGGLE_CHOSEN', id: goal.id })}
                  disabled={locked}
                >
                  Pick
                </Button>
              </ItemRow>
            ))}
          </section>
        </div>
      )}
    </div>
  );
}

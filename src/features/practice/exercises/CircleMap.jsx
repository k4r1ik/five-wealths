import { useState } from 'react';
import { ExerciseIntro } from '@/components/practice/ExerciseIntro.jsx';
import { ItemRow } from '@/components/practice/ItemRow.jsx';
import { Matrix } from '@/components/practice/Matrix.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { Rating } from '@/components/ui/Rating.jsx';
import { TextInput } from '@/components/ui/Field.jsx';
import { EmptyState } from '@/components/ui/EmptyState.jsx';
import { useStore } from '@/store/useStore.js';
import { createId } from '@/lib/id.js';

const COLOR = 'var(--social)';

export default function CircleMap() {
  const { state, dispatch } = useStore();
  const [name, setName] = useState('');
  const [matters, setMatters] = useState(4);
  const [given, setGiven] = useState(3);

  const add = () => {
    if (!name.trim()) return;
    dispatch({
      type: 'ADD_ITEM',
      key: 'circle',
      item: { id: createId(), label: name.trim(), x: given, y: matters },
    });
    setName('');
  };

  const neglected = state.circle.filter((c) => c.y >= 4 && c.x <= 2);
  const anchors = state.circle.filter((c) => c.y <= 2 && c.x >= 4);

  return (
    <div>
      <ExerciseIntro title="Circle map">
        Put the people in your life on two axes: how much they actually matter to you, and how much
        time and attention you actually give them. The gap between those two numbers is the entire
        exercise.
      </ExerciseIntro>

      <Card style={{ marginBottom: 22 }}>
        <TextInput
          label="Name"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
        />
        <div className="row row-wrap" style={{ gap: 14, marginTop: 12 }}>
          <Rating label="How much they matter" value={matters} onChange={setMatters} color={COLOR} />
          <Rating label="Time you actually give" value={given} onChange={setGiven} color={COLOR} />
        </div>
        <Button size="sm" style={{ marginTop: 12 }} onClick={add} disabled={!name.trim()}>
          Place on map
        </Button>
      </Card>

      <div className="grid-2">
        <Matrix
          items={state.circle}
          color={COLOR}
          xLabel="time given"
          yLabel="matters"
          quadrants={{
            tl: "Neglected — matters, doesn't get you",
            tr: 'Where it should be',
            bl: 'Fine as it is',
            br: "Boat anchors — takes time, doesn't matter",
          }}
        />

        <div>
          {state.circle.length === 0 && (
            <EmptyState>Add five or six people. Include the ones you feel guilty about.</EmptyState>
          )}

          {neglected.length > 0 && (
            <Card accent={COLOR} style={{ marginBottom: 12 }}>
              <h3 className="card-title">Neglected</h3>
              <p className="body" style={{ margin: 0 }}>
                {neglected.map((n) => n.label).join(', ')} — these matter and are not getting you.
                Message one today, without an occasion.
              </p>
            </Card>
          )}

          {anchors.length > 0 && (
            <Card style={{ marginBottom: 12 }}>
              <h3 className="card-title">Taking more than they give</h3>
              <p className="body" style={{ margin: 0 }}>
                {anchors.map((n) => n.label).join(', ')}. You do not have to cut anyone off. But
                every hour here is an hour not spent above.
              </p>
            </Card>
          )}

          {state.circle.map((person) => (
            <ItemRow
              key={person.id}
              onRemove={() => dispatch({ type: 'REMOVE_ITEM', key: 'circle', id: person.id })}
              removeLabel={`Remove ${person.label}`}
            >
              <span style={{ flex: 1, fontSize: 15 }}>{person.label}</span>
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-2)' }}>
                matters {person.y} / time {person.x}
              </span>
            </ItemRow>
          ))}
        </div>
      </div>
    </div>
  );
}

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

const COLOR = 'var(--mental)';

export default function PursuitMap() {
  const { state, dispatch } = useStore();
  const [name, setName] = useState('');
  const [skill, setSkill] = useState(3);
  const [energy, setEnergy] = useState(3);

  const add = () => {
    if (!name.trim()) return;
    dispatch({
      type: 'ADD_ITEM',
      key: 'pursuit',
      item: { id: createId(), label: name.trim(), x: skill, y: energy },
    });
    setName('');
  };

  const genius = state.pursuit.filter((p) => p.x >= 4 && p.y >= 4);
  const danger = state.pursuit.filter((p) => p.x >= 4 && p.y <= 2);

  return (
    <div>
      <ExerciseIntro title="Pursuit map">
        List what actually fills your working week — specific activities, not job titles. Rate each
        on how good you are at it and how much energy it gives you back. The top-right is where you
        compound. The bottom-right is the dangerous one: things you are excellent at that quietly
        cost you, which is exactly what the world will keep asking you to do more of.
      </ExerciseIntro>

      <Card style={{ marginBottom: 22 }}>
        <TextInput
          label="Activity"
          placeholder="Code review, client demos, writing docs"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && add()}
        />
        <div className="row row-wrap" style={{ gap: 14, marginTop: 12 }}>
          <Rating label="How good you are" value={skill} onChange={setSkill} color={COLOR} />
          <Rating label="Energy it gives back" value={energy} onChange={setEnergy} color={COLOR} />
        </div>
        <Button size="sm" style={{ marginTop: 12 }} onClick={add} disabled={!name.trim()}>
          Place on map
        </Button>
      </Card>

      <div className="grid-2">
        <Matrix
          items={state.pursuit}
          color={COLOR}
          xLabel="competence"
          yLabel="energy"
          quadrants={{
            tl: 'Hobby zone — love it, not good yet',
            tr: 'Zone of genius',
            bl: 'Dead weight — drop it',
            br: 'Danger zone — good at it, it costs you',
          }}
        />

        <div>
          {state.pursuit.length === 0 && (
            <EmptyState>Break the week into six or eight real activities, then rate them.</EmptyState>
          )}

          {genius.length > 0 && (
            <Card accent={COLOR} style={{ marginBottom: 12 }}>
              <h3 className="card-title">Zone of genius</h3>
              <p className="body" style={{ margin: 0 }}>
                {genius.map((g) => g.label).join(', ')}. Protect the hours these need before anything
                else gets scheduled.
              </p>
            </Card>
          )}

          {danger.length > 0 && (
            <Card style={{ marginBottom: 12 }}>
              <h3 className="card-title">Danger zone</h3>
              <p className="body" style={{ margin: 0 }}>
                {danger.map((g) => g.label).join(', ')}. Being good at something is not a reason to
                keep doing it. Ask what delegating or automating one of these would take.
              </p>
            </Card>
          )}

          {state.pursuit.map((item) => (
            <ItemRow
              key={item.id}
              onRemove={() => dispatch({ type: 'REMOVE_ITEM', key: 'pursuit', id: item.id })}
              removeLabel={`Remove ${item.label}`}
            >
              <span style={{ flex: 1, fontSize: 15 }}>{item.label}</span>
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-2)' }}>
                skill {item.x} / energy {item.y}
              </span>
            </ItemRow>
          ))}
        </div>
      </div>
    </div>
  );
}

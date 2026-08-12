import { useState } from 'react';
import { ExerciseIntro } from '@/components/practice/ExerciseIntro.jsx';
import { ItemRow } from '@/components/practice/ItemRow.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { Chip } from '@/components/ui/Chip.jsx';
import { TextInput } from '@/components/ui/Field.jsx';
import { EmptyState } from '@/components/ui/EmptyState.jsx';
import { useStore } from '@/store/useStore.js';
import { createId } from '@/lib/id.js';

const TAGS = [
  { id: 'creates', label: 'Creates', color: 'var(--time)' },
  { id: 'neutral', label: 'Neutral', color: 'var(--ink-2)' },
  { id: 'drains', label: 'Drains', color: 'var(--social)' },
];

export default function EnergyAudit() {
  const { state, dispatch } = useStore();
  const [text, setText] = useState('');
  const [tag, setTag] = useState('creates');

  const add = () => {
    if (!text.trim()) return;
    dispatch({
      type: 'ADD_ITEM',
      key: 'energy',
      item: { id: createId(), label: text.trim(), tag },
    });
    setText('');
  };

  const counts = TAGS.map((t) => state.energy.filter((e) => e.tag === t.id).length);
  const total = state.energy.length || 1;

  return (
    <div>
      <ExerciseIntro title="Energy audit">
        Go through last week&rsquo;s calendar and log what was actually on it. Mark each entry by
        what it did to your energy, not by how important it looked. The goal is not to delete
        everything red — some of it is the job. The goal is to see the ratio, and move it a little
        each quarter.
      </ExerciseIntro>

      <Card>
        <div className="row row-wrap">
          <div style={{ flex: '1 1 200px' }}>
            <TextInput
              label="Calendar entry"
              placeholder="Standup, gym, that recurring sync"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && add()}
            />
          </div>
          <Button size="sm" onClick={add} disabled={!text.trim()}>
            Add
          </Button>
        </div>
        <div className="row" style={{ gap: 6, marginTop: 10 }}>
          {TAGS.map((t) => (
            <Chip key={t.id} active={tag === t.id} color={t.color} onClick={() => setTag(t.id)}>
              {t.label}
            </Chip>
          ))}
        </div>
      </Card>

      {state.energy.length === 0 ? (
        <EmptyState>Add ten entries from last week. Ten is enough to see the shape.</EmptyState>
      ) : (
        <>
          <div
            style={{ display: 'flex', height: 26, marginTop: 22, border: '1px solid var(--rule)' }}
            role="img"
            aria-label={`${counts[0]} create energy, ${counts[1]} neutral, ${counts[2]} drain energy`}
          >
            {TAGS.map((t, i) => (
              <div
                key={t.id}
                style={{ width: `${(counts[i] / total) * 100}%`, background: t.color, opacity: 0.85 }}
              />
            ))}
          </div>
          <div
            className="mono"
            style={{ fontSize: 10, letterSpacing: '0.07em', color: 'var(--ink-2)', marginTop: 6 }}
          >
            {counts[0]} CREATE · {counts[1]} NEUTRAL · {counts[2]} DRAIN
          </div>

          <div style={{ marginTop: 18 }}>
            {state.energy.map((entry) => {
              const t = TAGS.find((x) => x.id === entry.tag);
              return (
                <ItemRow
                  key={entry.id}
                  onRemove={() => dispatch({ type: 'REMOVE_ITEM', key: 'energy', id: entry.id })}
                  removeLabel={`Remove ${entry.label}`}
                >
                  <span className="tag" style={{ borderColor: t.color, color: t.color }}>
                    {t.label}
                  </span>
                  <span style={{ flex: 1, fontSize: 15 }}>{entry.label}</span>
                </ItemRow>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

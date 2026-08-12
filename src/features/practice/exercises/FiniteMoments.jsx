import { useState } from 'react';
import { ExerciseIntro } from '@/components/practice/ExerciseIntro.jsx';
import { ItemRow } from '@/components/practice/ItemRow.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { Card } from '@/components/ui/Card.jsx';
import { TextInput } from '@/components/ui/Field.jsx';
import { EmptyState } from '@/components/ui/EmptyState.jsx';
import { useStore } from '@/store/useStore.js';
import { createId } from '@/lib/id.js';

export default function FiniteMoments() {
  const { state, dispatch } = useStore();
  const [name, setName] = useState('');
  const [perYear, setPerYear] = useState('');
  const [years, setYears] = useState('');

  const canAdd = name.trim() && Number(perYear) > 0 && Number(years) > 0;

  const add = () => {
    if (!canAdd) return;
    dispatch({
      type: 'ADD_ITEM',
      key: 'moments',
      item: { id: createId(), name: name.trim(), perYear: Number(perYear), years: Number(years) },
    });
    setName('');
    setPerYear('');
    setYears('');
  };

  return (
    <div>
      <ExerciseIntro title="Finite moments">
        Pick a person. Estimate how many times you see them in a normal year, and how many years they
        realistically have left. Multiply. This is the arithmetic that started the whole book — a
        friend pointed out to Bloom that he had roughly fifteen visits left with his parents.
      </ExerciseIntro>

      <Card>
        <div className="row row-wrap">
          <div style={{ flex: '2 1 180px' }}>
            <TextInput
              label="Who"
              placeholder="Who"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div style={{ flex: '1 1 90px' }}>
            <TextInput
              label="Times per year"
              type="number"
              min="0"
              placeholder="Times / year"
              value={perYear}
              onChange={(e) => setPerYear(e.target.value)}
            />
          </div>
          <div style={{ flex: '1 1 90px' }}>
            <TextInput
              label="Years left"
              type="number"
              min="0"
              placeholder="Years left"
              value={years}
              onChange={(e) => setYears(e.target.value)}
            />
          </div>
          <Button size="sm" onClick={add} disabled={!canAdd}>
            Add
          </Button>
        </div>
      </Card>

      {state.moments.length === 0 ? (
        <EmptyState>Start with the person you see least and worry about most.</EmptyState>
      ) : (
        <div style={{ marginTop: 22 }}>
          {state.moments.map((m) => (
            <ItemRow
              key={m.id}
              onRemove={() => dispatch({ type: 'REMOVE_ITEM', key: 'moments', id: m.id })}
              removeLabel={`Remove ${m.name}`}
            >
              <div style={{ flex: 1 }}>
                <div className="display" style={{ fontWeight: 600, fontSize: 16 }}>
                  {m.name}
                </div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--ink-2)' }}>
                  {m.perYear} × {m.years} years
                </div>
              </div>
              <div
                className="display"
                style={{ fontSize: 30, fontWeight: 800, color: 'var(--time)' }}
              >
                {m.perYear * m.years}
              </div>
            </ItemRow>
          ))}
          <p className="small" style={{ marginTop: 16 }}>
            If a number here made you flinch, the useful response is not guilt. It is changing one
            input — times per year is the only variable you control.
          </p>
        </div>
      )}
    </div>
  );
}

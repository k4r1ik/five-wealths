import { Button } from '@/components/ui/Button.jsx';
import { Eyebrow } from '@/components/ui/Eyebrow.jsx';

export default function NotFound() {
  return (
    <div className="wrap page page--narrow">
      <Eyebrow>404</Eyebrow>
      <h2 className="section" style={{ marginTop: 8 }}>
        No channel here
      </h2>
      <p className="body">That address does not match anything in the app.</p>
      <Button to="/" style={{ marginTop: 16 }}>
        Back to the console
      </Button>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Button } from '../../../packages/ui/components/ui/button';

function Nested() {
  return (
    <div>
      <h1>Nested Page</h1>
      <p>This is the nested route</p>
      <Button variant="outline" className="text-white">Button</Button>
      <div style={{ marginTop: "2rem" }}>
        <Link to="/admin">Back to /admin</Link>

      </div>

    </div>
  );
}

export default Nested;


import "./index.css";

import { Button } from "@commercehub/ui";

function App() {
  return (
    <div className="flex min-h-screen items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">CommerceHub Admin</h1>

      <Button variant="secondary">
        Manage Products
      </Button>
    </div>
  );
}

export default App;

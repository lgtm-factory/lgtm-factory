import { Button } from "@/components/shadcn-ui/button";

function NotFound() {
  return (
    <div className="container mt-8 space-y-8">
      <h2 className="text-2xl font-bold">🚨 404 Not Found 🐈‍⬛</h2>
      <Button asChild>
        <a href="/">Return Home</a>
      </Button>
    </div>
  );
}

export default NotFound;

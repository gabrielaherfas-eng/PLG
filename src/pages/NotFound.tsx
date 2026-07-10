import { Link } from "react-router-dom";
import { Compass } from "lucide-react";
import { Button } from "../components/ui/primitives";

export function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
        <Compass size={26} />
      </span>
      <h1 className="mt-5 text-[24px] font-semibold tracking-tight text-ink">
        Page not found
      </h1>
      <p className="mt-1 max-w-sm text-[14px] text-muted">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link to="/" className="mt-5">
        <Button variant="primary">Back to overview</Button>
      </Link>
    </div>
  );
}

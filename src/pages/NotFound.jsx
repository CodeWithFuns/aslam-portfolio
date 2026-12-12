import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="container flex max-w-content flex-col items-start py-28 sm:py-40">
      <p className="label">Error 404 · invalid triple</p>
      <h1 className="mt-4 text-5xl font-medium sm:text-7xl">This page isn’t in the graph.</h1>
      <p className="mt-6 max-w-lg text-lg text-muted">The link may be outdated or mistyped. Every real page is one click away from home.</p>
      <Link to="/" className="btn-primary mt-10">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to home
      </Link>
    </div>
  );
}

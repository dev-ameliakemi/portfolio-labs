import { LinkButton } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex min-h-[52vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold text-brand">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-ink">We couldn't find that area</h1>
      <p className="mt-2 max-w-sm text-sm text-ink-muted">
        The neighbourhood you're looking for isn't in AreaLens yet.
      </p>
      <LinkButton to="/explore" className="mt-6">
        Explore neighbourhoods
      </LinkButton>
    </div>
  );
}

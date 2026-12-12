type ErrorStateProps = {
  title?: string;
  description?: string;
};

export function ErrorState({
  title = 'Something went wrong',
  description = 'Please try again. If the problem continues, return to the home page.',
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="border-danger/30 bg-paper-elevated rounded-lg border px-6 py-10 text-center"
    >
      <p className="font-display text-ink text-xl">{title}</p>
      <p className="text-ink-muted mx-auto mt-2 max-w-md text-sm">{description}</p>
    </div>
  );
}

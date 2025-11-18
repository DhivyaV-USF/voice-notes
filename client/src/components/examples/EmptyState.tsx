import EmptyState from "../EmptyState";

export default function EmptyStateExample() {
  return (
    <div className="space-y-8">
      <div className="h-96 border border-border rounded-md">
        <EmptyState variant="no-selection" />
      </div>
      <div className="h-96 border border-border rounded-md">
        <EmptyState variant="no-notes" />
      </div>
    </div>
  );
}

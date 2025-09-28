import { Card, CardHeader } from "@/components/ui/card";

export function TaskCard({ task }: { task: Task }) {
  return (
    <Card className="w-[95%] max-w-md mx-auto shadow-sm border border-border/40 rounded-sm hover:shadow-md transition p-1">
      <CardHeader className="p-1">
        <h3 className="text-lg font-semibold truncate">{task.title}</h3>
        <p className="text-xs text-muted-foreground">
          {new Date(task.createdAt).toLocaleDateString()}
        </p>
      </CardHeader>
    </Card>
  );
}

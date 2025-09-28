import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiClient } from "@/api-config";

export default function ApplyTaskPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state } = useLocation();
  const task = state;

  const [message, setMessage] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: { message: string; taskId: string }) => {
      const response = await apiClient.post(`/tasks/${id}/apply`, data);
      return response.data;
    },
    onSuccess: () => {
      toast.success("Application submitted successfully");
      setMessage("");
    },
    onError: () => {
      toast.error("Error submitting application");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate({ message, taskId: id ?? task._id });
  };

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      {/* Task info from state */}
      {task && (
        <div className="border rounded-lg p-4 bg-muted/30">
          <h2 className="text-xl font-semibold">{task.title}</h2>
          <p className="text-sm text-muted-foreground mt-1">
            {task.description}
          </p>
        </div>
      )}

      <h1 className="text-2xl font-semibold">Apply to Task</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="message">Application Message</Label>
          <Textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell the task creator why you're interested and what you can bring to this task..."
            rows={6}
            required
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Submitting..." : "Submit Application"}
          </Button>
        </div>
      </form>
    </div>
  );
}

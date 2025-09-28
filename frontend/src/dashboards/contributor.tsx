import { apiClient } from "@/api-config";
import { TaskCard } from "@/components/extra/task-card";
import { CreateTaskDialog } from "@/dashboards/create-task";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

export default function ContributorDashboard() {
  async function fetchData() {
    const res = await apiClient.get("/tasks/my-posted-tasks");
    return res.data;
  }

  const { data } = useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: fetchData,
  });

  return (
    <div className="flex flex-col gap-2 mt-2 max-w-2xl mx-auto">
      {data?.map((task) => (
        <Link key={task._id} to={`/task/${task._id}/applications`}>
          <TaskCard task={task} />
        </Link>
      ))}
      <CreateTaskDialog />
    </div>
  );
}

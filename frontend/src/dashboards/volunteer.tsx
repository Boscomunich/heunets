import { apiClient } from "@/api-config";
import { TaskCard } from "@/components/extra/task-card";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";

export default function VolunteerDashboard() {
  async function fetchData() {
    const res = await apiClient.get("/tasks");
    return res.data;
  }

  const { data } = useQuery<Task[]>({
    queryKey: ["all-tasks"],
    queryFn: fetchData,
  });

  return (
    <div className="flex flex-col gap-2 mt-2 max-w-2xl mx-auto">
      {data?.map((task) => (
        <Link key={task._id} to={`/task/${task._id}`} state={task}>
          <TaskCard task={task} />
        </Link>
      ))}
    </div>
  );
}

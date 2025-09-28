import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api-config";

type Application = {
  _id: string;
  message: string;
};

export function TaskApplications() {
  const { id } = useParams<{ id: string }>();

  const { data } = useQuery({
    queryKey: ["taskApplications", id],
    queryFn: async () => {
      const response = await apiClient.get(`/tasks/${id}/applications`);
      return response.data as Application[];
    },
  });

  console.log(data);

  return (
    <div className="space-y-3 flex flex-col max-w-md gap-2 mt-2 w-[95%] mx-auto">
      {data?.map((app) => (
        <div
          key={app._id}
          className="p-3 border rounded-sm bg-muted/30 text-sm"
        >
          {app.message}
        </div>
      ))}
    </div>
  );
}

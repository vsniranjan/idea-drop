import { createFileRoute, Link } from "@tanstack/react-router";
import type { Idea } from "../../../types/ideas";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

const fetchIdea = async (ideaId: string): Promise<Idea> => {
  const res = await fetch(`/api/ideas/${ideaId}`);

  if (!res.ok) throw new Error("Failed to fetch data");

  const data = (await res.json()) as Idea;
  return data;
};

const ideaQueryOptions = (ideaId: string) =>
  queryOptions({
    queryKey: ["idea", ideaId],
    queryFn: () => fetchIdea(ideaId),
  });

export const Route = createFileRoute("/ideas/$ideaId/")({
  component: RouteComponent,
  loader: ({ params, context: { queryClient } }): Promise<Idea> => {
    return queryClient.ensureQueryData(ideaQueryOptions(params.ideaId));
  },
});

function RouteComponent() {
  const { ideaId } = Route.useParams();
  const { data: idea } = useSuspenseQuery(ideaQueryOptions(ideaId));

  return <>{idea.title}</>;
}

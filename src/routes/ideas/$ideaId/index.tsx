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
  ``;
  const { ideaId } = Route.useParams();
  const { data: idea } = useSuspenseQuery(ideaQueryOptions(ideaId));

  return (
    <div className='p-4'>
      <Link to='/ideas' className='text-blue-500 underline display:block'>
        Back to ideas
      </Link>
      <h2 className='text-2xl font-bold'>{idea.title}</h2>
      <p className='mt-2'>{idea.description}</p>
    </div>
  );
}

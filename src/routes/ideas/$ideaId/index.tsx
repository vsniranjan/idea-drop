import { createFileRoute } from "@tanstack/react-router";
import type { Idea } from "../../../types/ideas";

const fetchIdea = async (ideaId: string): Promise<Idea> => {
  const res = await fetch(`http://localhost:8000/ideas/${ideaId}`);

  if (!res.ok) {
    throw new Error("Failed to fetch data");
  }
  const data = (await res.json()) as Idea;
  return data;
};

export const Route = createFileRoute("/ideas/$ideaId/")({
  component: RouteComponent,
  loader: ({ params }): Promise<Idea> => {
    return fetchIdea(params.ideaId);
  },
});

function RouteComponent() {
  const idea = Route.useLoaderData();

  return <div>{idea.title}</div>;
}

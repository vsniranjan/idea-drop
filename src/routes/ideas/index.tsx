import { createFileRoute } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

import type { Idea } from "@/types/ideas";

import { fetchIdeas } from "@/api/ideas";
import IdeaCard from "@/components/IdeaCard";

const ideasQueryOption = () =>
  queryOptions({
    queryKey: ["ideas"],
    queryFn: fetchIdeas,
  });

export const Route = createFileRoute("/ideas/")({
  head: () => ({
    meta: [
      {
        title: "Idea Hub - Browse ideas",
      },
    ],
  }),

  component: IdeasPage,

  loader: ({ context: { queryClient } }): Promise<Idea[]> => {
    return queryClient.ensureQueryData(ideasQueryOption());
  },
});

function IdeasPage() {
  const { data: ideas } = useSuspenseQuery(ideasQueryOption());

  return (
    <div className='p-4'>
      <h1 className='2xl font-bold mb-4'>Ideas</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
        {ideas.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} button={true} />
        ))}
      </div>
    </div>
  );
}

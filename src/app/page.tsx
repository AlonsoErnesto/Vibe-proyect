'use client';
import { Button } from '@/components/ui/button';
import { useTRPC } from '@/trpc/client';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

export default function Home() {
  const trpc = useTRPC();
  const invoke = useMutation(
    trpc.invoke.mutationOptions({
      onSuccess: () => {
        toast.success('Background jop starter');
      },
    }),
  );

  return (
    <div className="mx-auto max-w-7xl p-4">
      <Button
        disabled={invoke.isPending}
        className="cursor-pointer"
        onClick={() => invoke.mutate({ text: 'Test' })}
      >
        Invoke background jobx
      </Button>
    </div>
  );
}

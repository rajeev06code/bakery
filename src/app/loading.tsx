
import { Cake } from 'lucide-react';

export default function Loading() {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-background z-[100]">
      <div className="relative flex items-center justify-center">
        <div className="absolute h-24 w-24 rounded-full border-t-4 border-b-4 border-primary animate-spin"></div>
        <Cake className="h-12 w-12 text-primary" />
      </div>
      <h2 className="mt-6 text-xl font-semibold text-primary">Sweet Surrender</h2>
      <p className="text-muted-foreground">Baking something sweet for you...</p>
    </div>
  );
}

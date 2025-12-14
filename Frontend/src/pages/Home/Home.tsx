import { Button, Card } from '@/components';
import { useCounterStore } from '@/store';

export const Home = () => {
  const { count, increment, decrement, reset } = useCounterStore();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Welcome to {import.meta.env.VITE_APP_NAME || 'YourPixel'}</h1>
      
      <div className="max-w-md mx-auto">
        <Card>
          <div className="text-center">
            <h2 className="text-2xl font-semibold mb-4">Counter Example</h2>
            <p className="text-4xl font-bold mb-6">{count}</p>
            <div className="flex gap-2 justify-center">
              <Button onClick={decrement} variant="secondary">
                Decrement
              </Button>
              <Button onClick={reset} variant="outline">
                Reset
              </Button>
              <Button onClick={increment} variant="primary">
                Increment
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};


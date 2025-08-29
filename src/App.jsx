import { useState } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import Loader from './components/Loader';
import ResultBox from './components/ResultBox';

function App() {
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="bg-[#0D1117] min-h-screen text-gray-200 font-sans p-4 sm:p-8 flex flex-col items-center">
      <div className="w-full max-w-3xl">
        <Header />
        <main>
          <InputForm setResult={setResult} setIsLoading={setIsLoading} isLoading={isLoading} />
          {isLoading && <Loader />}
          {!isLoading && result && <ResultBox result={result} />}
        </main>
        <footer className="text-center mt-12 text-gray-600 text-xs">
          <p>Powered by AI. Always verify critical information from trusted sources.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
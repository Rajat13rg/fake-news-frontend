import { VscTerminalPowershell } from 'react-icons/vsc';

const Header = () => (
  <header className="text-center mb-10">
    <div className="flex justify-center items-center gap-3 mb-2">
      <VscTerminalPowershell className="text-4xl text-blue-400" />
      <h1 className="text-4xl font-bold text-gray-100 tracking-tight">
        TruthFinder AI
      </h1>
    </div>
    <p className="text-md text-gray-500">
      Analyze news articles with advanced AI (English, Hindi, Bengali)
    </p>
  </header>
);

export default Header;
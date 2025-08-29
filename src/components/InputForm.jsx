import { useState } from 'react';
import axios from 'axios';
import { FiSearch } from 'react-icons/fi';

const InputForm = ({ setResult, setIsLoading, isLoading }) => {
  const [text, setText] = useState('');
  const [lang, setLang] = useState('eng'); // Default to English

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setResult(null); // Clear previous results

    try {
      const res = await axios.post(
        axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/detect`, { text })
      );
      setResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to detect. Please check the backend server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#161B22] p-6 border border-gray-700 rounded-lg shadow-lg">
      <textarea
        rows="8"
        className="w-full p-3 bg-[#0D1117] border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow duration-300"
        placeholder="Paste the news article text here to begin analysis..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
        disabled={isLoading}
      />
      <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4">
        <div className="flex items-center">
          <label className="mr-2 text-gray-400">Language:</label>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="bg-[#0D1117] border border-gray-600 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={isLoading}
          >
            <option value="eng">English</option>
            <option value="hi">Hindi</option>
            <option value="bn">Bengali</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed px-6 py-3 rounded-md text-white font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-blue-600/30"
          disabled={isLoading}
        >
          <FiSearch />
          {isLoading ? 'Analyzing...' : 'Analyze Text'}
        </button>
      </div>
    </form>
  );
};

export default InputForm;
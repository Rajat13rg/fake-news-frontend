import { FiCheckCircle, FiXCircle } from 'react-icons/fi';

const ResultBox = ({ result }) => {
  if (!result) return null;

  const isFake = result.result?.toLowerCase() !== 'real news';
  const confidencePercent = parseFloat(result.confidence.replace('%', ''));
  const strokeDashoffset = 283 - (283 * confidencePercent) / 100;

  const config = isFake
    ? {
        title: "Potential Misinformation",
        Icon: FiXCircle,
        textColor: "text-red-400",
        borderColor: "border-red-500/50",
        shadowColor: "shadow-red-500/20",
      }
    : {
        title: "Likely Factual",
        Icon: FiCheckCircle,
        textColor: "text-green-400",
        borderColor: "border-green-500/50",
        shadowColor: "shadow-green-500/20",
      };

  return (
    <div className={`mt-8 p-6 bg-[#161B22] border ${config.borderColor} rounded-lg shadow-xl ${config.shadowColor} transition-all duration-500`}>
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="flex-grow">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-1">
            Analysis Complete
          </h2>
          <div className="flex items-center gap-3">
            <config.Icon className={`text-3xl ${config.textColor}`} />
            <p className={`text-3xl font-bold ${config.textColor}`}>
              {config.title}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm text-gray-400 font-medium">Confidence Score</p>
          <div className="relative w-24 h-24">
            <svg className="w-full h-full" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle className="text-gray-700" strokeWidth="10" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
              {/* Progress circle */}
              <circle
                className={config.textColor}
                strokeWidth="10"
                strokeDasharray="283"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="45"
                cx="50"
                cy="50"
                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
              />
            </svg>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-2xl font-bold text-white">
              {Math.round(confidencePercent)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultBox;
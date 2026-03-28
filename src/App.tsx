import { useState } from 'react';
import { validateSAID } from './validator';
import type { ValidationResult } from './validator';

function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 13);
    setInput(value);
    
    if (value.length === 13) {
      setResult(validateSAID(value));
    } else {
      setResult(null);
    }
  };

  const handleSampleClick = (id: string) => {
    setInput(id);
    setResult(validateSAID(id));
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(input);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-ZA', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  const getCitizenshipLabel = (citizenship: string): string => {
    return citizenship === 'sa-citizen' ? 'SA Citizen' : 'Permanent Resident';
  };

  const getGenderIcon = (gender: string): string => {
    return gender === 'male' ? '♂' : '♀';
  };

  const sampleIds = [
    { id: '8001015009087', label: 'Male, 1980' },
    { id: '0012310001081', label: 'Female, 2000' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="text-4xl" role="img" aria-label="South African flag">🇿🇦</span>
            <h1 className="text-3xl font-bold text-slate-900">
              South African ID Validator
            </h1>
          </div>
          <p className="text-slate-600">
            Validate SA ID numbers and extract citizen information
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">
            ID Number
          </label>
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={handleInputChange}
              placeholder="Enter 13-digit ID number"
              className={`w-full h-14 text-lg px-4 pr-12 border-2 rounded-lg focus:outline-none focus:ring-2 transition-colors ${
                result?.valid
                  ? 'border-emerald-500 focus:ring-emerald-200'
                  : result?.valid === false && input.length === 13
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-slate-200 focus:border-blue-500 focus:ring-blue-200'
              }`}
            />
            {input.length === 13 && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                {result?.valid ? (
                  <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
            )}
          </div>
          <p className="text-sm text-slate-500 mt-2">
            {input.length}/13 digits
          </p>
        </div>

        {/* Results Card - Valid */}
        {result?.valid && result.extractedData && (
          <div className="bg-white rounded-lg shadow-md border-l-4 border-emerald-500 p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-emerald-700">
                ✓ Valid ID Number
              </h2>
              <button
                onClick={copyToClipboard}
                className="text-sm px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors text-slate-700"
              >
                {copied ? 'Copied!' : 'Copy ID'}
              </button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500 uppercase tracking-wide">Birth Date</p>
                <p className="text-lg font-semibold text-slate-900">
                  {formatDate(result.extractedData.birthDate)}
                </p>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500 uppercase tracking-wide">Gender</p>
                <p className="text-lg font-semibold text-slate-900 capitalize">
                  {getGenderIcon(result.extractedData.gender)} {result.extractedData.gender}
                </p>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500 uppercase tracking-wide">Citizenship</p>
                <p className="text-lg font-semibold text-slate-900">
                  {getCitizenshipLabel(result.extractedData.citizenship)}
                </p>
              </div>
              
              <div className="bg-slate-50 rounded-lg p-3">
                <p className="text-xs text-slate-500 uppercase tracking-wide">Age</p>
                <p className="text-lg font-semibold text-slate-900">
                  {result.extractedData.age} years
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Results Card - Invalid */}
        {result?.valid === false && input.length === 13 && (
          <div className="bg-white rounded-lg shadow-md border-l-4 border-red-500 p-6 mb-6">
            <h2 className="text-lg font-semibold text-red-700 mb-3">
              ✗ Invalid ID Number
            </h2>
            <ul className="space-y-2">
              {result.errors.map((error, index) => (
                <li key={index} className="flex items-start text-red-600">
                  <span className="mr-2">•</span>
                  {error}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Sample IDs */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-sm font-medium text-slate-700 mb-3">
            Try these sample IDs
          </h3>
          <div className="flex flex-wrap gap-2">
            {sampleIds.map((sample) => (
              <button
                key={sample.id}
                onClick={() => handleSampleClick(sample.id)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm text-slate-700 transition-colors"
              >
                <span className="font-mono">{sample.id}</span>
                <span className="ml-2 text-slate-500">({sample.label})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-8">
          Validates South African ID numbers using the Luhn algorithm
        </p>
      </div>
    </div>
  );
}

export default App;

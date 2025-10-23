'use client';

import { useState } from 'react';
import { TrendingUp, Globe, AlertTriangle, Lightbulb, BarChart3, LineChart as LineChartIcon } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const regions = [
  { value: 'world', label: 'World' },
  { value: 'north-america', label: 'North America' },
  { value: 'europe', label: 'Europe' },
  { value: 'asia', label: 'Asia' },
  { value: 'africa', label: 'Africa' },
  { value: 'south-america', label: 'South America' },
  { value: 'oceania', label: 'Oceania' },
];

const globalChallenges = [
  {
    icon: AlertTriangle,
    title: 'Climate Change',
    description: 'Rising global temperatures and extreme weather events threaten ecosystems and human societies worldwide.',
  },
  {
    icon: Globe,
    title: 'Resource Scarcity',
    description: 'Depletion of natural resources including water, minerals, and fossil fuels poses significant challenges.',
  },
  {
    icon: TrendingUp,
    title: 'Economic Inequality',
    description: 'Growing wealth gaps between nations and within societies create social and economic instability.',
  },
];

const solutions = [
  {
    icon: Lightbulb,
    title: 'Renewable Energy',
    description: 'Transition to solar, wind, and other sustainable energy sources to reduce carbon emissions.',
  },
  {
    icon: Globe,
    title: 'Circular Economy',
    description: 'Implement sustainable production and consumption patterns to minimize waste and resource use.',
  },
  {
    icon: TrendingUp,
    title: 'Global Cooperation',
    description: 'Strengthen international partnerships to address shared challenges and promote equitable development.',
  },
];

const generateData = (region: string) => {
  const baseMultiplier = region === 'world' ? 1 : Math.random() * 0.5 + 0.75;
  
  return {
    emissions: [
      { year: '2020', value: 35 * baseMultiplier },
      { year: '2021', value: 36 * baseMultiplier },
      { year: '2022', value: 37 * baseMultiplier },
      { year: '2023', value: 36.5 * baseMultiplier },
      { year: '2024', value: 35.8 * baseMultiplier },
      { year: '2025', value: 34 * baseMultiplier },
    ],
    renewable: [
      { source: 'Solar', percentage: 12 * baseMultiplier },
      { source: 'Wind', percentage: 18 * baseMultiplier },
      { source: 'Hydro', percentage: 16 * baseMultiplier },
      { source: 'Geothermal', percentage: 5 * baseMultiplier },
      { source: 'Biomass', percentage: 8 * baseMultiplier },
    ],
    temperature: [
      { year: '2020', anomaly: 1.02 * baseMultiplier },
      { year: '2021', anomaly: 0.98 * baseMultiplier },
      { year: '2022', anomaly: 1.06 * baseMultiplier },
      { year: '2023', anomaly: 1.15 * baseMultiplier },
      { year: '2024', anomaly: 1.22 * baseMultiplier },
      { year: '2025', anomaly: 1.18 * baseMultiplier },
    ],
  };
};

export default function Home() {
  const [selectedRegion, setSelectedRegion] = useState('world');
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [data, setData] = useState(generateData('world'));

  const handleAnalyze = () => {
    setData(generateData(selectedRegion));
    setShowAnalysis(true);
  };

  const handleRegionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedRegion(e.target.value);
    if (showAnalysis) {
      setData(generateData(e.target.value));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" role="navigation" aria-label="Main navigation">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Globe className="w-8 h-8 text-blue-600" aria-hidden="true" />
              <h1 className="text-2xl font-bold text-gray-900">CurrentGoals</h1>
            </div>
            <div className="flex items-center space-x-4">
              <label htmlFor="region-select" className="text-sm font-medium text-gray-700">
                Select Region:
              </label>
              <select
                id="region-select"
                value={selectedRegion}
                onChange={handleRegionChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Select region for analysis"
              >
                {regions.map((region) => (
                  <option key={region.value} value={region.value}>
                    {region.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </nav>
      </header>

      <main role="main">
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20" aria-labelledby="hero-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 id="hero-heading" className="text-4xl sm:text-5xl font-bold mb-6">
              Understanding Our World&apos;s Future
            </h2>
            <p className="text-xl mb-8 max-w-3xl mx-auto">
              Analyze global trends, explore current challenges, and discover potential solutions for a sustainable future.
            </p>
            <button
              onClick={handleAnalyze}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-4 focus:ring-blue-300"
              aria-label="Analyze global data and trends"
            >
              <span className="flex items-center space-x-2">
                <BarChart3 className="w-6 h-6" aria-hidden="true" />
                <span>Analyze Data</span>
              </span>
            </button>
          </div>
        </section>

        {showAnalysis && (
          <section className="py-16 bg-white" aria-labelledby="analysis-heading">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 id="analysis-heading" className="text-3xl font-bold text-gray-900 mb-8 text-center">
                Data Analysis for {regions.find(r => r.value === selectedRegion)?.label}
              </h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                    <LineChartIcon className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <span>CO2 Emissions Trend (Gt)</span>
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data.emissions}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} name="CO2 Emissions" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg shadow-md">
                  <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                    <BarChart3 className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <span>Renewable Energy Sources (%)</span>
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={data.renewable}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="source" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="percentage" fill="#2563eb" name="Percentage" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg shadow-md lg:col-span-2">
                  <h3 className="text-xl font-semibold mb-4 flex items-center space-x-2">
                    <TrendingUp className="w-6 h-6 text-blue-600" aria-hidden="true" />
                    <span>Temperature Anomaly (°C)</span>
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={data.temperature}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="anomaly" stroke="#dc2626" strokeWidth={2} name="Temperature Anomaly" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="py-16 bg-gray-100" aria-labelledby="challenges-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="challenges-heading" className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Current Global Challenges
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {globalChallenges.map((challenge, index) => (
                <article key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <challenge.icon className="w-12 h-12 text-blue-600 mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-semibold mb-3">{challenge.title}</h3>
                  <p className="text-gray-600">{challenge.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white" aria-labelledby="solutions-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="solutions-heading" className="text-3xl font-bold text-gray-900 mb-12 text-center">
              Potential Solutions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {solutions.map((solution, index) => (
                <article key={index} className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <solution.icon className="w-12 h-12 text-blue-600 mb-4" aria-hidden="true" />
                  <h3 className="text-xl font-semibold mb-3">{solution.title}</h3>
                  <p className="text-gray-600">{solution.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-blue-600 text-white" aria-labelledby="forecast-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 id="forecast-heading" className="text-3xl font-bold mb-8 text-center">
              Future Forecasts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-blue-700 p-6 rounded-lg">
                <h3 className="text-2xl font-semibold mb-4">2030 Outlook</h3>
                <p className="text-blue-100 mb-4">
                  By 2030, renewable energy is projected to account for 50% of global electricity generation. Carbon emissions are expected to decrease by 25% from 2020 levels if current policies are maintained.
                </p>
                <ul className="space-y-2 text-blue-100">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Global temperature increase limited to 1.8°C</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Electric vehicles reach 30% market share</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Circular economy practices adopted by 60% of industries</span>
                  </li>
                </ul>
              </div>
              <div className="bg-blue-700 p-6 rounded-lg">
                <h3 className="text-2xl font-semibold mb-4">2050 Vision</h3>
                <p className="text-blue-100 mb-4">
                  Achieving net-zero emissions by 2050 requires transformative changes across all sectors. Sustainable practices and technological innovations will reshape our global economy.
                </p>
                <ul className="space-y-2 text-blue-100">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>100% renewable energy in developed nations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Carbon capture technology widely deployed</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Sustainable agriculture feeds 10 billion people</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-8" role="contentinfo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            &copy; 2024 CurrentGoals. Analyzing global trends for a sustainable future.
          </p>
        </div>
      </footer>
    </div>
  );
}

import React from 'react';

const ChainSelector = ({ selectedChains, setSelectedChains }) => {
  const chains = [
    { id: 'ethereum', name: 'Ethereum', color: 'bg-blue-500' },
    { id: 'arbitrum', name: 'Arbitrum', color: 'bg-blue-400' },
    { id: 'optimism', name: 'Optimism', color: 'bg-red-500' },
    { id: 'polygon', name: 'Polygon', color: 'bg-purple-500' },
    { id: 'base', name: 'Base', color: 'bg-blue-600' },
  ];

  const toggleChain = (chainId) => {
    if (selectedChains.includes(chainId)) {
      setSelectedChains(selectedChains.filter(id => id !== chainId));
    } else {
      setSelectedChains([...selectedChains, chainId]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {chains.map((chain) => (
        <button
          key={chain.id}
          onClick={() => toggleChain(chain.id)}
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedChains.includes(chain.id)
              ? 'bg-primary text-white'
              : 'bg-surface text-text-secondary hover:text-text-primary hover:bg-surface/80'
          }`}
        >
          <div className={`w-3 h-3 rounded-full ${chain.color}`} />
          <span>{chain.name}</span>
        </button>
      ))}
    </div>
  );
};

export default ChainSelector;
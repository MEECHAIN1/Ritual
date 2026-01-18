// src/pages/AdminDashboard.tsx
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Trophy, Gift, Users, TrendingUp, 
  Plus, Edit2, Trash2, Check, X, Lock, Unlock,
  Calendar, Clock, Award, Zap, BarChart3, Activity, Upload, Link as LinkIcon
} from 'lucide-react';
import { uploadToIPFS, uploadMetadataToIPFS, getIPFSURL } from '../services/pinata';
import { useMeeChainContext } from '../contexts/MeeChainContext';

type Card = {
  id: number;
  name: string;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  ipfsHash: string;
  mintedAt: Date;
  owner?: string;
  locked: boolean;
};

type Mission = {
  id: number;
  name: string;
  description: string;
  reward: string;
  minRarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  expiresAt: Date;
  participants: number;
  completed: number;
  active: boolean;
};

type Stats = {
  totalCards: number;
  totalMissions: number;
  activeUsers: number;
  totalRewards: number;
  missionsCompleted: number;
  cardsMinted: number;
};

// Mock data
const MOCK_STATS: Stats = {
  totalCards: 1247,
  totalMissions: 23,
  activeUsers: 389,
  totalRewards: 1567,
  missionsCompleted: 892,
  cardsMinted: 1247,
};

const MOCK_CARDS: Card[] = [
  { id: 1, name: 'Genesis Explorer', rarity: 'LEGENDARY', ipfsHash: 'Qm...abc', mintedAt: new Date(), locked: false },
  { id: 2, name: 'First Quest', rarity: 'EPIC', ipfsHash: 'Qm...def', mintedAt: new Date(), locked: false },
  { id: 3, name: 'Community Builder', rarity: 'RARE', ipfsHash: 'Qm...ghi', mintedAt: new Date(), locked: true },
];

const MOCK_MISSIONS: Mission[] = [
  {
    id: 1,
    name: 'Complete Your Profile',
    description: 'Set up your MeeBot profile and connect wallet',
    reward: 'Profile Badge NFT',
    minRarity: 'COMMON',
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    participants: 156,
    completed: 89,
    active: true,
  },
  {
    id: 2,
    name: "Collector's Journey",
    description: 'Collect 3 different rarity cards',
    reward: 'Collector Achievement',
    minRarity: 'RARE',
    expiresAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    participants: 203,
    completed: 45,
    active: true,
  },
];

const RARITY_COLORS = {
  COMMON: 'from-gray-400 to-gray-600',
  RARE: 'from-blue-400 to-blue-600',
  EPIC: 'from-purple-400 to-purple-600',
  LEGENDARY: 'from-yellow-400 to-orange-600',
};

// Create Mission Modal Component
function CreateMissionModal({ onClose, onCreate }: { onClose: () => void; onCreate: (data: any) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    reward: '',
    minRarity: 'COMMON',
    duration: 7,
  });
  const [isUploading, setIsUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    try {
      // In a real scenario, we'd upload mission metadata
      const metadata = {
        name: formData.name,
        description: formData.description,
        reward: formData.reward,
        minRarity: formData.minRarity,
        type: 'mission'
      };
      const ipfsHash = await uploadMetadataToIPFS(metadata);
      onCreate({ ...formData, ipfsHash });
    } catch (error) {
      console.error('Failed to create mission:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-3xl p-8 max-w-2xl w-full border border-white/20 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-3xl font-bold text-white mb-6 flex items-center space-x-3">
          <Trophy className="w-8 h-8 text-yellow-400" />
          <span>Create New Mission</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-purple-300 mb-2">Mission Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter mission name..."
              required
            />
          </div>

          <div>
            <label className="block text-sm text-purple-300 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Describe the mission..."
              rows={3}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-purple-300 mb-2">Reward</label>
              <input
                type="text"
                value={formData.reward}
                onChange={(e) => setFormData({ ...formData, reward: e.target.value })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Reward name..."
                required
              />
            </div>

            <div>
              <label className="block text-sm text-purple-300 mb-2">Minimum Rarity</label>
              <select
                value={formData.minRarity}
                onChange={(e) => setFormData({ ...formData, minRarity: e.target.value as any })}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="COMMON">Common</option>
                <option value="RARE">Rare</option>
                <option value="EPIC">Epic</option>
                <option value="LEGENDARY">Legendary</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-purple-300 mb-2">Duration (days)</label>
            <input
              type="number"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              min="1"
              max="365"
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={isUploading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg disabled:opacity-50"
            >
              {isUploading ? 'Uploading Metadata...' : 'Create Mission'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Mint Card Modal Component
function MintCardModal({ onClose, onMint }: { onClose: () => void; onMint: (data: any) => void }) {
  const [formData, setFormData] = useState({
    name: '',
    rarity: 'COMMON',
    ipfsHash: '',
    recipient: '',
  });
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file && !formData.ipfsHash) return;

    setIsUploading(true);
    try {
      let finalHash = formData.ipfsHash;
      if (file) {
        finalHash = await uploadToIPFS(file);
        
        // Also upload metadata
        const metadata = {
          name: formData.name,
          rarity: formData.rarity,
          image: getIPFSURL(finalHash)
        };
        finalHash = await uploadMetadataToIPFS(metadata);
      }
      onMint({ ...formData, ipfsHash: finalHash });
    } catch (error) {
      console.error('Failed to mint card:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-gradient-to-br from-purple-900 to-pink-900 rounded-3xl p-8 max-w-2xl w-full border border-white/20 shadow-2xl overflow-y-auto max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-3xl font-bold text-white mb-6 flex items-center space-x-3">
          <Sparkles className="w-8 h-8 text-yellow-400" />
          <span>Mint New Card</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-purple-300 mb-2">Card Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter card name..."
              required
            />
          </div>

          <div>
            <label className="block text-sm text-purple-300 mb-2">Rarity</label>
            <select
              value={formData.rarity}
              onChange={(e) => setFormData({ ...formData, rarity: e.target.value as any })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="COMMON">Common</option>
              <option value="RARE">Rare</option>
              <option value="EPIC">Epic</option>
              <option value="LEGENDARY">Legendary</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-purple-300 mb-2">Image Upload</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-white/20 border-dashed rounded-xl hover:border-purple-500 transition-colors relative group">
              {preview ? (
                <div className="space-y-1 text-center">
                  <img src={preview} alt="Preview" className="mx-auto h-32 w-32 object-cover rounded-lg" />
                  <button type="button" onClick={() => {setFile(null); setPreview(null);}} className="text-xs text-red-400 mt-2">Remove</button>
                </div>
              ) : (
                <div className="space-y-1 text-center">
                  <Upload className="mx-auto h-12 w-12 text-purple-400" />
                  <div className="flex text-sm text-purple-300">
                    <label className="relative cursor-pointer bg-white/5 rounded-md font-medium text-purple-400 hover:text-purple-300">
                      <span>Upload a file</span>
                      <input type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                    </label>
                  </div>
                  <p className="text-xs text-purple-400">PNG, JPG up to 10MB</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm text-purple-300 mb-2">Manual IPFS Hash (Optional)</label>
            <input
              type="text"
              value={formData.ipfsHash}
              onChange={(e) => setFormData({ ...formData, ipfsHash: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Qm..."
            />
          </div>

          <div>
            <label className="block text-sm text-purple-300 mb-2">Recipient Address</label>
            <input
              type="text"
              value={formData.recipient}
              onChange={(e) => setFormData({ ...formData, recipient: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="0x..."
              required
            />
          </div>

          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={isUploading}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all shadow-lg disabled:opacity-50"
            >
              {isUploading ? 'Uploading to IPFS...' : 'Mint Card'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-semibold transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'missions' | 'cards' | 'users'>('overview');
  const [stats, setStats] = useState<Stats>(MOCK_STATS);
  const [missions, setMissions] = useState<Mission[]>(MOCK_MISSIONS);
  const [cards, setCards] = useState<Card[]>(MOCK_CARDS);
  const [showCreateMission, setShowCreateMission] = useState(false);
  const [showMintCard, setShowMintCard] = useState(false);
  const { mintNewCard, completeMissionById } = useMeeChainContext();

  // Real-time stats update simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 3 - 1),
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCreateMission = async (missionData: any) => {
    console.log('Creating mission with data:', missionData);
    // In a real app, call your mission creation contract function
    setShowCreateMission(false);
  };

  const handleMintCard = async (cardData: any) => {
    console.log('Minting card with data:', cardData);
    try {
      // rarity is index: 0=common, 1=rare, 2=epic, 3=legendary
      const rarityMap: Record<string, number> = {
        'COMMON': 0, 'RARE': 1, 'EPIC': 2, 'LEGENDARY': 3
      };
      await mintNewCard(rarityMap[cardData.rarity] as any, cardData.ipfsHash);
      setShowMintCard(false);
    } catch (err) {
      console.error('Minting failed:', err);
    }
  };

  const handleToggleMission = async (id: number) => {
    setMissions(prev =>
      prev.map(m => (m.id === id ? { ...m, active: !m.active } : m))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">MeeChain Admin</h1>
            <p className="text-purple-300">Manage your mystical NFT ecosystem</p>
          </div>
          <div className="flex space-x-4">
            <button 
              onClick={() => setShowMintCard(true)}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold flex items-center space-x-2 hover:scale-105 transition-all"
            >
              <Sparkles className="w-5 h-5" />
              <span>Mint Card</span>
            </button>
            <button 
              onClick={() => setShowCreateMission(true)}
              className="px-6 py-3 bg-white/10 text-white rounded-xl font-semibold flex items-center space-x-2 hover:bg-white/20 transition-all border border-white/10"
            >
              <Plus className="w-5 h-5" />
              <span>New Mission</span>
            </button>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8 p-1 bg-white/5 backdrop-blur rounded-2xl border border-white/10 w-fit">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'missions', label: 'Missions', icon: Trophy },
            { id: 'cards', label: 'Cards', icon: Gift },
            { id: 'users', label: 'Users', icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'text-purple-300 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Total Cards', value: stats.totalCards, icon: Gift, color: 'text-blue-400' },
              { label: 'Active Missions', value: stats.totalMissions, icon: Trophy, color: 'text-yellow-400' },
              { label: 'Active Users', value: stats.activeUsers, icon: Users, color: 'text-green-400' },
              { label: 'Completion Rate', value: '72%', icon: Activity, color: 'text-pink-400' },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-6 flex items-center space-x-4">
                <div className={`p-4 bg-white/5 rounded-xl ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-purple-300 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Missions Tab */}
        {activeTab === 'missions' && (
          <div className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-white/10 text-purple-300 text-sm uppercase tracking-wider">
                  <th className="px-6 py-4">Mission</th>
                  <th className="px-6 py-4">Rarity</th>
                  <th className="px-6 py-4">Stats</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {missions.map((mission) => (
                  <tr key={mission.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-white">{mission.name}</p>
                      <p className="text-sm text-purple-300 truncate max-w-xs">{mission.description}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${RARITY_COLORS[mission.minRarity]} text-white`}>
                        {mission.minRarity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2 text-sm text-purple-300">
                        <Users className="w-4 h-4" />
                        <span>{mission.participants}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => handleToggleMission(mission.id)}
                        className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-bold transition-all ${
                          mission.active ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'
                        }`}
                      >
                        {mission.active ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                        <span>{mission.active ? 'Active' : 'Inactive'}</span>
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="p-2 hover:bg-white/10 rounded-lg transition-all text-purple-300">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 rounded-lg transition-all text-red-400">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Cards Tab */}
        {activeTab === 'cards' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card) => (
              <div key={card.id} className="bg-white/5 backdrop-blur rounded-2xl border border-white/10 p-6 group">
                <div className="relative mb-6">
                  <div className={`absolute inset-0 bg-gradient-to-br ${RARITY_COLORS[card.rarity]} blur-2xl opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                  <div className={`w-full aspect-square bg-gradient-to-br ${RARITY_COLORS[card.rarity]} rounded-xl flex items-center justify-center text-6xl relative z-10`}>
                    🎴
                  </div>
                </div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{card.name}</h3>
                    <p className="text-sm text-purple-300 font-mono">#{card.id}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-[10px] font-black tracking-widest bg-gradient-to-r ${RARITY_COLORS[card.rarity]} text-white`}>
                    {card.rarity}
                  </span>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-xs">
                    <span className="text-purple-300">Minted</span>
                    <span className="text-white">{card.mintedAt.toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-purple-300">IPFS Hash</span>
                    <a href={getIPFSURL(card.ipfsHash)} target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 flex items-center space-x-1">
                      <span>{card.ipfsHash.slice(0, 10)}...</span>
                      <LinkIcon className="w-3 h-3" />
                    </a>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button className="flex-1 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm transition-all flex items-center justify-center space-x-2">
                    {card.locked ? <Lock className="w-4 h-4 text-red-400" /> : <Unlock className="w-4 h-4 text-green-400" />}
                    <span>{card.locked ? 'Unlock' : 'Lock'}</span>
                  </button>
                  <button className="p-2 hover:bg-red-500/10 rounded-lg transition-all text-red-400">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modals */}
        {showCreateMission && (
          <CreateMissionModal 
            onClose={() => setShowCreateMission(false)} 
            onCreate={handleCreateMission}
          />
        )}
        {showMintCard && (
          <MintCardModal 
            onClose={() => setShowMintCard(false)} 
            onMint={handleMintCard}
          />
        )}
      </div>
    </div>
  );
}

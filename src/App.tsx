import './App.scss'
import { useState, useEffect } from 'react';
import { RotateCcw, X, Plus, Edit, Trash2, ChevronRight } from 'lucide-react';
import TiktakLogo from './assets/images/optiktak-vectorel.svg';

const teams = ['Back End Team', 'Front End Team', 'Mobile Team', 'QA Team', 'Product Team'];

function App() {
  const [teamMembers, setTeamMembers] = useState(teams);
  const [newMemberName, setNewMemberName] = useState('');
  const [currentSpeaker, setCurrentSpeaker] = useState('');
  const [remainingMembers, setRemainingMembers] = useState<string[]>([]);
  const [isStandupActive, setIsStandupActive] = useState(false);
  const [completedMembers, setCompletedMembers] = useState<string[]>([]);
  const [showSettings, setShowSettings] = useState(false);
  const [isPopping, setIsPopping] = useState(false);
  const [currentSpeakerTime, setCurrentSpeakerTime] = useState(0);
  const [totalTime, setTotalTime] = useState(0);

  // Timer effect
  useEffect(() => {
    let interval: any;
    
    if (isStandupActive) {
      interval = setInterval(() => {
        setCurrentSpeakerTime(prev => prev + 1);
        setTotalTime(prev => prev + 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isStandupActive]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const addMember = () => {
    if (newMemberName.trim() && !teamMembers.includes(newMemberName.trim())) {
      setTeamMembers([...teamMembers, newMemberName.trim()]);
      setNewMemberName('');
    }
  };

  const removeMember = (memberToRemove: any) => {
    setTeamMembers(teamMembers.filter(member => member !== memberToRemove));
  };

  const startStandup = () => {
    if (teamMembers.length === 0) return;

    setIsPopping(true);

    setTimeout(() => {
      // Fisher-Yates shuffle for true randomization
      const shuffled = [...teamMembers];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      setRemainingMembers(shuffled);
      setCurrentSpeaker(shuffled[0]);
      setCompletedMembers([]);
      setIsStandupActive(true);
      setShowSettings(false);
      setIsPopping(false);
      setTotalTime(0);
    }, 800);
  };

  const popNext = () => {
    if (remainingMembers.length <= 1) {
      setIsStandupActive(false);
      setCurrentSpeaker('');
      setRemainingMembers([]);
      setCompletedMembers([]);
      return;
    }

    setIsPopping(true);

    setTimeout(() => {
      const current = remainingMembers[0];
      const remaining = remainingMembers.slice(1);

      setCompletedMembers([...completedMembers, current]);
      setRemainingMembers(remaining);
      setCurrentSpeaker(remaining[0] || '');
      setCurrentSpeakerTime(0);
      setIsPopping(false);
    }, 400);
  };

  const resetSelection = () => {
    setIsStandupActive(false);
    setCurrentSpeaker('');
    setRemainingMembers([]);
    setCompletedMembers([]);
    setIsPopping(false);
    setCurrentSpeakerTime(0);
    setTotalTime(0);
  };

  const resetToDefault = () => {
    setTeamMembers(teams);
  };

  const clearAll = () => {
    setTeamMembers([]);
  };

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter') {
      addMember();
    }
  };

  const progressPercentage = isStandupActive ? (completedMembers.length / teamMembers.length) * 100 : 0;

  return (
    <div className="min-h-screen min-w-full bg-gray-50 p-8">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🍿</div>
          <h1 className="text-3xl font-semibold text-gray-900 mb-1">Team popcorn</h1>
          <div className="flex items-center justify-center -mt-2">
            <p className="text-xs text-gray-600">powered by</p>
            <img src={TiktakLogo} alt="Team popcorn" className="h-8" />
          </div>
          <p className="text-gray-600">Everyone gets heard, no one gets forgotten</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 mb-6 overflow-hidden">
          {/* Progress Bar */}
          {isStandupActive && (
            <div className="h-1 bg-gray-100">
              <div
                className="h-full bg-gradient-to-r from-[#ebaec6] to-[#eb005c] transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          )}

          <div className="p-8">
            {isStandupActive ? (
              /* Active Standup View */
              <div className="text-center">
                <p className="text-5xl font-bold text-gray-900 mb-1 tracking-wide">{formatTime(currentSpeakerTime)}</p>
                <p className="text-md text-gray-500 mb-3 tracking-wide">Total time: {formatTime(totalTime)}</p>
                <div className={`transition-all duration-300 ${isPopping ? 'scale-105 opacity-70' : 'scale-100 opacity-100'}`}>
                  <h2 className="text-4xl font-semibold text-gray-900 mb-8">
                    {currentSpeaker}
                  </h2>
                </div>

                <button
                  onClick={popNext}
                  disabled={isPopping}
                  className="w-full bg-gray-900 hover:bg-gray-800 disabled:bg-gray-300 text-white font-medium py-4 px-6 rounded-2xl text-base transition-all duration-200 flex items-center justify-center gap-3 shadow-sm"
                >
                  {isPopping ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      {remainingMembers.length <= 1 ? 'Complete' : 'Next'}
                      {remainingMembers.length > 1 && <ChevronRight className="w-4 h-4" />}
                    </>
                  )}
                </button>

                <button
                  onClick={resetSelection}
                  className="mt-4 text-gray-500 hover:text-gray-700 text-sm transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>
            ) : (
              /* Pre-Standup View */
              <div className="text-center">
                <button
                  onClick={startStandup}
                  disabled={teamMembers.length === 0 || isPopping}
                  className={`w-full bg-gray-900 hover:bg-gray-800 disabled:bg-gray-300 text-white font-medium py-4 px-6 rounded-2xl text-base transition-all duration-200 shadow-sm ${isPopping ? 'animate-pulse scale-95' : 'hover:scale-105 active:scale-95'
                    }`}
                >
                  {isPopping ? 'Starting...' : 'Let\'s pop!'}
                </button>

                <button
                  onClick={resetSelection}
                  className="mt-4 text-gray-500 hover:text-gray-700 text-sm transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Team Members */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 mb-6">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Teams</h3>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">{teamMembers.length}</span>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                  disabled={isStandupActive}
                >
                  <Edit className="w-4 h-4 text-gray-500" />
                </button>
              </div>
            </div>

            {/* Settings Panel - Now integrated */}
            {showSettings && (
              <div className="mb-6 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div className="space-y-4">
                  <div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newMemberName}
                        onChange={(e) => setNewMemberName(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder={'Enter team name'}
                        className="flex-1 px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-sm"
                        maxLength={20}
                      />
                      <button
                        onClick={addMember}
                        disabled={!newMemberName.trim()}
                        className="px-4 py-2 bg-gray-900 hover:bg-gray-800 disabled:bg-gray-300 text-white rounded-xl font-medium transition-all flex items-center gap-2 text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        Add
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-gray-200">
                    <button
                      onClick={resetToDefault}
                      className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors text-sm"
                    >
                      Reset
                    </button>

                    <button
                      onClick={clearAll}
                      className="flex-1 px-4 py-2 bg-[#eb005c]/10 hover:bg-[#eb005c] hover:text-white text-[#eb005c] rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                      Clear all
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-xl transition-all ${completedMembers.includes(member)
                      ? 'bg-gray-50 text-gray-400'
                      : member === currentSpeaker
                        ? 'bg-[#eb005c]/5 text-[#eb005c] ring-1 ring-[#eb005c]'
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${completedMembers.includes(member)
                        ? 'bg-gray-200 text-gray-500'
                        : member === currentSpeaker
                          ? 'bg-[#eb005c]/10 text-[#eb005c]'
                          : 'bg-white text-gray-700 border border-gray-200'
                      }`}>
                      {member.charAt(0).toUpperCase()}
                    </div>
                    <span className={`font-medium ${completedMembers.includes(member) ? 'line-through' : ''
                      }`}>
                      {member}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {member === currentSpeaker && (
                      <div className="w-2 h-2 bg-[#eb005c] rounded-full animate-pulse" />
                    )}

                    {completedMembers.includes(member) && (
                      <div className="w-4 h-4 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs text-gray-500">✓</span>
                      </div>
                    )}

                    {showSettings && !isStandupActive && (
                      <button
                        onClick={() => removeMember(member)}
                        className="p-1 hover:bg-red-100 rounded-md transition-colors"
                      >
                        <X className="w-4 h-4 text-[#eb005c]" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App
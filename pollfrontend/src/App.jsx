import { useState } from 'react';


import CreatePoll from './components/CreatePoll';
import PollList from './components/PollList';
import VotePage from './components/VotePage';
import ResultPage from './components/ResultPage';

function App() {
  const [view, setView] = useState('home');
  const [selectedPollId, setSelectedPollId] = useState(null);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="text-center p-4 bg-blue-600 text-white text-2xl font-bold">
        Polling App
      </div>

      {view === 'home' && (
        <>
          <CreatePoll />
          <PollList
            onVoteClick={(id) => {
              setSelectedPollId(id);
              setView('vote');
            }}
            onResultClick={(id) => {
              setSelectedPollId(id);
              setView('result');
            }}
          />
        </>
      )}

      {view === 'vote' && (
        <VotePage
          pollId={selectedPollId}
          onBack={() => setView('home')}
        />
      )}

      {view === 'result' && (
        <ResultPage
          pollId={selectedPollId}
          onBack={() => setView('home')}
        />
      )}
    </div>
  );
}

export default App;

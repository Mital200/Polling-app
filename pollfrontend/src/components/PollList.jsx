import { useEffect, useState } from 'react';
import axios from 'axios';

export default function PollList({ onVoteClick, onResultClick }) {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/polls')
      .then(res => setPolls(res.data));
  }, []);

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">All Polls</h2>
      {polls.map(poll => (
        <div key={poll._id} className="border p-4 mb-4 rounded shadow">
          <h3 className="font-semibold">{poll.question}</h3>
          <button
            onClick={() => onVoteClick(poll._id)}
            className="bg-green-600 text-white px-2 py-1 rounded mr-2"
          >
            Vote
          </button>
          <button
            onClick={() => onResultClick(poll._id)}
            className="bg-gray-600 text-white px-2 py-1 rounded"
          >
            View Results
          </button>
        </div>
      ))}
    </div>
  );
}

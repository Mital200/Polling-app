import { useEffect, useState } from 'react';
import axios from 'axios';

export default function VotePage({ pollId, onBack }) {
  const [poll, setPoll] = useState(null);
  const [selectedOption, setSelectedOption] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:8080/polls/${pollId}`)
      .then(res => setPoll(res.data));
  }, [pollId]);

  const handleVote = async () => {
    await axios.post(`http://localhost:8080/polls/${pollId}/vote`, {
      option: selectedOption,
    });
    alert("Vote submitted!");
    onBack();
  };

  if (!poll) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{poll.question}</h2>
      {poll.options.map(opt => (
        <div key={opt.text} className="mb-2">
          <label>
            <input
              type="radio"
              name="vote"
              value={opt.text}
              onChange={(e) => setSelectedOption(e.target.value)}
              className="mr-2"
            />
            {opt.text}
          </label>
        </div>
      ))}
      <button
        onClick={handleVote}
        className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
      >
        Submit Vote
      </button>
    </div>
  );
}

import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ResultPage({ pollId, onBack }) {
  const [poll, setPoll] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8080/polls/${pollId}`)
      .then(res => setPoll(res.data));
  }, [pollId]);

  if (!poll) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-xl font-bold mb-4">{poll.question}</h2>
      {poll.options.map(opt => (
        <div key={opt.text} className="mb-2">
          {opt.text} - {opt.votes} vote(s)
        </div>
      ))}
      <button onClick={onBack} className="mt-4 text-blue-600 underline">← Back</button>
    </div>
  );
}

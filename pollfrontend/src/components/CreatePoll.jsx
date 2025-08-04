import { useState } from 'react';
import axios from 'axios';

export default function CreatePoll() {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['', '']);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:8080/polls', {
      question,
      options,
    });
    alert("Poll created!");
    setQuestion('');
    setOptions(['', '']);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create a Poll</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          placeholder="Enter your question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        {options.map((opt, idx) => (
          <input
            key={idx}
            className="w-full p-2 border rounded"
            placeholder={`Option ${idx + 1}`}
            value={opt}
            onChange={(e) => {
              const newOptions = [...options];
              newOptions[idx] = e.target.value;
              setOptions(newOptions);
            }}
          />
        ))}
        <button
          type="button"
          onClick={() => setOptions([...options, ''])}
          className="text-blue-600"
        >
          + Add Option
        </button>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Poll
        </button>
      </form>
    </div>
  );
}

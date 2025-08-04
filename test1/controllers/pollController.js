const Poll = require('../models/Poll');

exports.createPoll = async (req, res) => {
  const { question, options } = req.body;
  const formattedOptions = options.map(opt => ({ text: opt }));
  const poll = new Poll({ question, options: formattedOptions });
  await poll.save();
  res.status(201).json(poll);
};

exports.getAllPolls = async (req, res) => {
  const polls = await Poll.find();
  res.json(polls);
};

exports.votePoll = async (req, res) => {
  const { id } = req.params;
  const { option } = req.body;
  const ip = req.ip;

  const poll = await Poll.findById(id);
  if (!poll) return res.status(404).json({ message: 'Poll not found' });

  // Bonus: Prevent multiple votes from same IP
  if (poll.votedIPs.includes(ip)) {
    return res.status(403).json({ message: 'You have already voted' });
  }

  const opt = poll.options.find(o => o.text === option);
  if (!opt) return res.status(400).json({ message: 'Invalid option' });

  opt.votes += 1;
  poll.votedIPs.push(ip);
  await poll.save();
  res.json(poll);
};

exports.getPollById = async (req, res) => {
  const poll = await Poll.findById(req.params.id);
  if (!poll) return res.status(404).json({ message: 'Poll not found' });
  res.json(poll);
};

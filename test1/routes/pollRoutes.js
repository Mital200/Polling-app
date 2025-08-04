const express = require('express');
const router = express.Router();
const {
  createPoll,
  getAllPolls,
  votePoll,
  getPollById
} = require('../controllers/pollController');

router.post('/', createPoll);
router.get('/', getAllPolls);
router.post('/:id/vote', votePoll);
router.get('/:id', getPollById);

module.exports = router;

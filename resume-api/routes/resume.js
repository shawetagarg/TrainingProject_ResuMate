const express = require('express');
const router = express.Router();
const { saveResume,signupUser,loginUser,getResumesForAdmin,getUsers,makeAdmin } = require('../controllers/resumeController');

router.post('/resume', saveResume);
router.post('/signup', signupUser);
router.post('/login', loginUser);
router.get('/resumesForAdmin', getResumesForAdmin);
router.get('/users', getUsers);
router.put('/makeAdmin/:id', makeAdmin);
module.exports = router;

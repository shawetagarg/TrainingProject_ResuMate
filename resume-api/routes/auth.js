const express = require('express');
const router = express.Router();
const { signupUser,loginUser,getLatestResume,getResumeById,deleteUser } = require('../controllers/resumeController'); 

router.post('/', signupUser);
router.post('/login', loginUser);
router.get('/latestResume', getLatestResume);
router.get('/resume/:id', getResumeById);
router.delete('/deleteUser/:id', deleteUser)

module.exports = router;
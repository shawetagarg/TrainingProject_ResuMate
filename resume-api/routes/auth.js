const express = require('express');
const router = express.Router();
const { signupUser,loginUser } = require('../controllers/resumeController'); 

router.post('/', signupUser);
router.post('/login', loginUser);

module.exports = router;
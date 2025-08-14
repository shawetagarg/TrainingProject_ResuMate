const pool = require('../db');

const saveResume = async (req, res) => {
      //console.log('Payload:', req.body);
  const {
    name,
    email,
    phone,
    address,
    dob,
    achievementSummary,
    experience,
    skills,
    awards,
    message,
    certifications,
    achievements,
  } = req.body;

  try {
    const query = `
      INSERT INTO tbl_Resumes (
        name, email, phone, address, dob,
        achievement_summary, experience, skills,
        awards, project, education, achievements
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING *`;

    const values = [
      name,
      email,
      phone,
      address,
      dob,
      achievementSummary,
      experience,
      skills,
      awards,
      message,
      certifications,
      achievements,
    ];

    const result = await pool.query(query, values);
    res.status(201).json({ message: 'Resume saved', data: result.rows[0] });
  } catch (err) {
    console.error('Error saving resume:', err);
    res.status(500).json({ error: 'Failed to save resume', details: err.message });
  }
};

const getResumesForAdmin = async (req, res) => {
  try {
    const query = 'SELECT * FROM tbl_resumes ORDER BY created_at';
    
    const result = await pool.query(query); // No 'values' needed here
    res.status(200).json({ 
      message: 'Resumes fetched successfully', 
      data: result.rows 
    });
    
  } catch (err) {
    console.error('Error fetching resumes:', err);
    res.status(500).json({ 
      error: 'Failed to fetch resumes', 
      details: err.message 
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const query = 'SELECT * FROM tbl_usermst ORDER BY created_at';
    
    const result = await pool.query(query); // No 'values' needed here
    res.status(200).json({ 
      message: 'Users fetched successfully', 
      data: result.rows 
    });
    
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ 
      error: 'Failed to fetch users', 
      details: err.message 
    });
  }
};

const signupUser = async (req, res) => {
  const { fullName, userId, password } = req.body;

  if (!fullName || !userId || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const existing = await pool.query(
      'SELECT * FROM tbl_userMst WHERE user_id = $1',
      [userId]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'User ID already exists' });
    }

    const result = await pool.query(
      'INSERT INTO tbl_userMst (full_name, user_id, password,is_admin) VALUES ($1, $2, $3,0) RETURNING *',
      [fullName, userId, password]
    );

    res.status(201).json({ message: 'User registered successfully', data: result.rows[0] });
  } catch (err) {
    console.error('Error during signup:', err);
    res.status(500).json({ error: 'Signup failed', details: err.message });
  }
};

const loginUser = async (req, res) => {
  const { userId, password } = req.body;

  if (!userId || !password) {
    return res.status(400).json({ error: 'User ID and password are required' });
  }

  try {
    // Check if user exists
    const userResult = await pool.query(
      'SELECT * FROM tbl_userMst WHERE user_id = $1',
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid User ID or password' });
    }

    const user = userResult.rows[0];

    // Compare plain-text passwords (⚠ not secure for production)
    if (user.password !== password) {
      return res.status(401).json({ error: 'Invalid User ID or password' });
    }

    // If matched, send success response
    res.status(200).json({
      message: 'Login successful',
      data: {
        id: user.id,
        fullName: user.full_name,
        userId: user.user_id,
        isAdmin: user.is_admin
      }
    });

  } catch (err) {
    console.error('Error during login:', err);
    res.status(500).json({ error: 'Login failed', details: err.message });
  }
};


module.exports = { saveResume,signupUser,loginUser,getResumesForAdmin,getUsers };

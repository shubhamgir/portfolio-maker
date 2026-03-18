import { Router } from 'express';
import { fetchGithubProfile } from '../services/github';

const router = Router();

// Proxy frontend client-side requests through the backend to leverage the GITHUB_TOKEN
// Limits rate-limiting from 60/hr to 5,000/hr
router.get('/repos/:username', async (req, res) => {
  const { username } = req.params;
  
  if (!username) {
    return res.status(400).json({ error: 'Username is required' });
  }

  try {
    const data = await fetchGithubProfile(username);
    if (!data.success) {
      return res.status(500).json({ error: data.error });
    }
    
    // fetchGithubProfile returns { profile, topLanguages, repos }
    // We extracted the top 6 repos already, but the frontend component expects the raw array to filter manually if necessary.
    // For seamless compatibility with the new React component, we'll return its expected schema.
    res.json(data.data.repos);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;

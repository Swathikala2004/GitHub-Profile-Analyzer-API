const db = require("../config/db");
const { getGithubProfile } = require("../services/githubService");

const analyzeProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const profile = await getGithubProfile(username);

    const sql = `
      INSERT INTO github_profiles
      (
        username,
        name,
        bio,
        public_repos,
        followers,
        following,
        public_gists,
        profile_url,
        avatar_url,
        account_created_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        bio = VALUES(bio),
        public_repos = VALUES(public_repos),
        followers = VALUES(followers),
        following = VALUES(following),
        public_gists = VALUES(public_gists),
        profile_url = VALUES(profile_url),
        avatar_url = VALUES(avatar_url),
        account_created_at = VALUES(account_created_at)
    `;

    db.query(
      sql,
      [
        profile.login,
        profile.name,
        profile.bio,
        profile.public_repos,
        profile.followers,
        profile.following,
        profile.public_gists,
        profile.html_url,
        profile.avatar_url,

        // FIXED DATE FORMAT
        new Date(profile.created_at)
          .toISOString()
          .slice(0, 19)
          .replace("T", " "),
      ],
      (err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            error: err,
          });
        }

        res.status(200).json({
          success: true,
          message: "Profile analyzed and saved successfully",
          data: profile,
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllProfiles = (req, res) => {
  db.query("SELECT * FROM github_profiles", (err, results) => {
    if (err) {
      return res.status(500).json({
        success: false,
        error: err,
      });
    }

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  });
};

const getSingleProfile = (req, res) => {
  const { username } = req.params;

  db.query(
    "SELECT * FROM github_profiles WHERE username = ?",
    [username],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
          error: err,
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          message: "Profile not found",
        });
      }

      res.status(200).json({
        success: true,
        data: results[0],
      });
    }
  );
};

module.exports = {
  analyzeProfile,
  getAllProfiles,
  getSingleProfile,
};
const fs = require('fs');

const USERNAME = process.env.GITHUB_REPOSITORY_OWNER || process.argv[2];
const TOKEN = process.env.GITHUB_TOKEN;

if (!USERNAME) {
  console.error('Error: GITHUB_REPOSITORY_OWNER environment variable or username CLI argument is required.');
  process.exit(1);
}

async function run() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  };

  if (TOKEN) {
    headers.Authorization = `Bearer ${TOKEN}`;
  }

  const res = await fetch(
    `https://api.github.com/users/${USERNAME}/repos?sort=pushed&direction=desc&per_page=10&type=owner`,
    { headers }
  );

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }

  const repos = await res.json();

  const results = await Promise.all(
    repos.map(async (repo) => {
        console.log(repo)
      const iconUrl = `https://raw.githubusercontent.com/${USERNAME}/${repo.name}/${repo.default_branch}/assets/icon.svg`;
      const iconRes = await fetch(iconUrl, { method: 'HEAD' });

      return {
        name: repo.name,
        description: repo.description || '',
        url: repo.html_url,
        icon: iconRes.ok ? iconUrl : null,
      };
    })
  );

  fs.mkdirSync('public/data', { recursive: true });
  fs.writeFileSync('public/data/repos.json', JSON.stringify(results, null, 2));
  console.log(`Successfully saved ${results.length} repositories to public/data/repos.json.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

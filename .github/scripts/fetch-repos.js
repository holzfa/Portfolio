const fs = require('fs');

const USERNAME = process.env.GITHUB_REPOSITORY_OWNER || process.argv[2];
const TOKEN = process.env.GITHUB_TOKEN;

if (!USERNAME) {
  console.error('Error: GITHUB_REPOSITORY_OWNER environment variable or username CLI argument is required.');
  process.exit(1);
}

function cap(word) {
    return word.charAt(0).toUpperCase() + word.slice(1)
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
      const iconUrl = `https://raw.githubusercontent.com/${USERNAME}/${repo.name}/${repo.default_branch}/assets/icon.svg`;
      let iconOk = false
      try { 
        iconOk = (await fetch(iconUrl, { method: 'HEAD' })).ok;
      } catch { }
      
      const tags = (repo.topics || []).map((t) => {
        return t.split("-").map(cap).join(" ")
      })
  
      return {
        name: repo.name,
        icon: iconRes.ok ? iconUrl : null,
        description: repo.description || '',
        url: repo.html_url,
        license_name: repo.license?.name ?? null,
        license_url: if (repo.license != null) { `https://choosealicense.com/licenses/${repo.license.spdx_id.toLowerCase()}` } else { null },
        lang: repo.language,
        tags: tags,
        page: repo.homepage,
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

# Trend scout (GitHub agent)

Runs in GitHub, so it works with your computer off. Workflow: `.github/workflows/trend-scout.yml`. Instructions to the agent: `.github/agent/scout-prompt.md`.

- **When:** every 30 minutes from 06:30 to 21:00 IST. Each run first does a free check (no AI cost): it stops if five articles are already dated today (IST), if an article is dated within an hour of now, if the agent is switched off, or if there is no API key.
- **What the agent does:** finds one rising topic (Google Trends, Hacker News, web search), reads the official sources, writes one article and its cover, or writes nothing. It has no permission to push to the site.
- **What the second job does:** checks that only one new article and its cover files were made, sets the publishing time (next :00 or :30, at least 5 minutes ahead, never the same minute as another article), runs the normal publish checks (`scripts/publish-article.mjs`), pushes it, and starts a site build at that time. If a check fails, nothing is published.
- **Switch on/off:** repository variable `AGENT_ENABLED` = `true` (on) or anything else (off). Settings > Secrets and variables > Actions > Variables.
- **Key:** repository secret `ANTHROPIC_API_KEY` (use a key made for this only, with a spending limit in the Anthropic console).
- **Test without the agent:** Actions > Trend scout > Run workflow > tick "cover_test".
- LinkedIn article posts are paused; the agent never posts.

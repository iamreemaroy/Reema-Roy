# Posting to LinkedIn automatically

- **Articles:** only the 09:00 IST article of the day is posted (one post a day). The other four daily articles are not posted; post one by hand if it deserves it (see below). Its text is the `linkedin:` line in the article (title and description if there is none).
- **Services:** posts in `social/linkedin-services.json` go out at 18:00 IST on their date, only when `"approved": true`.
- Each post carries the article's cover picture (services posts use the site's default picture). If the upload fails, the post still goes out with the link only.
- Nothing is sent until the `LINKEDIN_ACCESS_TOKEN` secret exists. Updates to the site never post; only the daily run does.

## One-time setup (you do these; never share the key or your password)

1. On LinkedIn, create a free Company Page if you do not have one (**For Business → Create a Company Page**). LinkedIn requires one to create an app. Your posts still go on your personal profile.
2. Go to https://www.linkedin.com/developers/apps and choose **Create app**. Pick your Page, add a logo, and use https://www.reemaroy.com/privacy/ as the privacy policy link. Verify the app for your Page when asked.
3. Open the app's **Products** tab and add **Share on LinkedIn** and **Sign In with LinkedIn using OpenID Connect**.
4. Open https://www.linkedin.com/developers/tools/oauth/token-generator, choose your app, tick `openid`, `profile` and `w_member_social`, and create the token. Copy it.
5. Open https://github.com/iamreemaroy/Reema-Roy/settings/secrets/actions, choose **New repository secret**, name it `LINKEDIN_ACCESS_TOKEN`, paste the token and save.

## Every 60 days

The key expires. Repeat steps 4 and 5. If it has expired, the daily run fails and GitHub emails you.

## Test or post by hand

GitHub → **Actions → LinkedIn post → Run workflow**. Leave **Only show the post** ticked to see the text without sending it. Untick it to post one article (its address, for example `raid-log-guide-with-template`) or one services post (`website`, `delivery`, `strategy`, `automation`).

A missed morning is not retried automatically: post it by hand. Running the same post twice may publish it twice.

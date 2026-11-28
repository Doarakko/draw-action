import { readFileSync } from "node:fs";

// @actions/github の context のうち、このアクションが使う分だけを再現する。
// @actions/github は Octokit 一式を抱えていて、context のためだけに入れるには重い。
const payload = process.env.GITHUB_EVENT_PATH
  ? JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, "utf8"))
  : {};
const [owner, repo] = (process.env.GITHUB_REPOSITORY || "/").split("/");

export const context = {
  eventName: process.env.GITHUB_EVENT_NAME,
  payload,
  repo: { owner, repo },
  issue: {
    owner,
    repo,
    number: (payload.issue || payload.pull_request || payload).number,
  },
};

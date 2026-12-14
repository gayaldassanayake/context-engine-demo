# Moving the repo or the docs site

The repo and the docs site live under `gayaldassanayake` for now and will move to the `wso2` org.

## The one place to change

The top of [`docusaurus.config.ts`](docusaurus.config.ts) defines where everything lives:

| Constant | Env var | Default |
| --- | --- | --- |
| `GITHUB_ORG` | `GITHUB_ORG` | `gayaldassanayake` |
| `GITHUB_REPO` | `GITHUB_REPO` | `context-engine-demo` |
| `GITHUB_BRANCH` | `GITHUB_BRANCH` | `main` |
| `SITE_URL` | `SITE_URL` | `https://<GITHUB_ORG>.github.io` |
| `BASE_URL` | `BASE_URL` | `/<GITHUB_REPO>/` |

Change `GITHUB_ORG` (and `GITHUB_REPO` if the name changes) and the rest follows: the site URL and base path, **Edit this page**, the sidebar and footer GitHub links, and the repository shown in the deploy guides.

The demo site's address is `DEMO_SITE_URL`, next to these. If the demo site moves, change only that: `DEMO_ASK_URL` and `DEMO_MCP_URL` are built from it.

## Writing docs

Never hardcode the org, the site URL or a demo site URL in a page. Use these tokens instead. They work in prose, link URLs, inline code, code blocks and table cells:

| Token | Becomes |
| --- | --- |
| `{{repo_url}}` | `https://github.com/<org>/<repo>` |
| `{{github_org}}`, `{{github_repo}}`, `{{branch}}` | The parts on their own |
| `{{site_url}}` | The docs site, with its base path |
| `{{demo_site_url}}` | The demo site |
| `{{demo_ask_url}}` | The demo site's **Ask** page |
| `{{demo_mcp_url}}` | The demo site's **Connect → MCP** page, with the MCP URL and token |

For example, `[the agent code]({{repo_url}}/tree/{{branch}}/agents)`.

Keep tokens out of a page's first paragraph, or give the page a `description` in its front matter. Docusaurus builds the page description from the raw first paragraph, before tokens are replaced.

In React components, read the same values from `siteConfig.customFields` (`githubOrg`, `githubRepo`, `githubBranch`, `repoUrl`, `demoSiteUrl`, `demoAskUrl`, `demoMcpUrl`).

## Checklist for the move

In this repo:

- [ ] `website/docusaurus.config.ts`: change the defaults above.
- [ ] `README.md`: the three link definitions at the bottom (`[site]`, `[ballerina-guide]`, `[python-guide]`).
- [ ] `agents/ballerina/hhm_hr_agent/README.md`: the link to the Ballerina guide.
- [ ] `agents/python/hhm_management_agent/README.md`: the repository URL for Agent Manager.
- [ ] `website/docs/connect/ballerina-agent.md` and `website/docs/connect/python-agent.md`: the repo name `context-engine-demo` in the deploy diagram, only if the repo is renamed.
- [ ] Optional: the Ballerina package `org` in `agents/ballerina/hhm_hr_agent/Ballerina.toml` and `agents/ballerina/hhm_hr_rag_agent/Ballerina.toml`. If you change it, rebuild each package so `Dependencies.toml` regenerates. Never edit `Dependencies.toml` by hand.

Outside the repo:

- [ ] GitHub Pages: on the new repo, set **Settings → Pages → Source** to **GitHub Actions**. The workflow in `.github/workflows/deploy-docs.yml` needs no change.
- [ ] Old site: add a notice or redirect on the old Pages site, or turn it off.
- [ ] Agent Manager: repoint existing agents (for example "HHM HR Agent v3") at the new repository URL on `main`. People paste this URL when they create an agent, so the deploy guides show the new one once the config changes.

# Improve an existing site

`/inhouse improve <path>` redesigns the site in the git repo at `<path>`. The run works on a new local branch in a separate worktree, ships every route the current site serves, and ends at that branch. It never pushes.

## Set up (replaces Start step 4)

1. Check that `<path>` is a git repo. The branch starts from its `HEAD`, so uncommitted changes are not in it. If there are any, say so in the first reply.
2. Make the branch and worktree beside the repo. Use the repo's absolute path for `<path>`, because `git -C` resolves a relative worktree path inside the repo.

   ```bash
   git -C <path> worktree add -b inhouse/<yyyy-mm-dd> <path>-inhouse-<yyyy-mm-dd> HEAD
   ```

   If the branch exists, add `-2`, `-3` and so on to both names. Every later step happens in the new worktree. That folder is the site folder.
3. Keep the run folder out of the product's history. Append `inhouse/` to the repo's exclude file, found with `git rev-parse --git-common-dir` (the file is `<that dir>/info/exclude`).
4. Create `inhouse/state.md` in the worktree and go on with Start step 5.

## Routes

Before research, list every route the current site serves in `inhouse/routes.md`, one per line as `- /path | <plan>`, where the plan is `redesign`, `port` or `keep`. Take the list from the first of these that exists.

1. The build output. Run the project's build into a temp folder and list each HTML file as a route.
2. The sitemap, `sitemap.xml` in the build or the source.
3. The source tree: the framework's pages or routes folder.

Include the routes nobody thinks of: legal pages, contact, checkout, account, portal, 404, and any redirect target. `redesign` routes go through the full stages. `port` routes keep their content and behaviour and take the new tokens and navigation. `keep` routes stay as they are, still linked from the new navigation.

A route the new site will not serve goes on a line `Dropped: /path | approved: <who, when>` once the owner agrees. In `auto full`, write `Dropped: /path | reported: auto full` and list it in the final report. Run `inhouse.py check routes inhouse/routes.md <built folder>` at critique. It fails on any route that the build lacks and that has no approved drop.

## How the stages change

- Research reads the existing site instead of starting blank. The own-properties researcher reads the repo's copy, content and assets, and cites them by file path. Legal text is ported word for word.
- The storyboard covers the `redesign` routes. `More than one page` still applies: the entry page goes through gate 4 first, then the rest after a go-ahead.
- Designers keep what works on the current site and say what they change and why.
- The stack stays the project's stack unless the owner orders otherwise. Builders work in the existing code, delete what the new pages replace, and keep functional routes working.
- The scope line in each candidate says which themes ship. A route that keeps the old theme is listed at gate 2.

## Commits and the end

Commit on the run branch at every gate, one concern per commit, with no run notes in the commits. Never push, merge or open a pull request. The final report gives the branch, the worktree path and the exact push command, and lists under `Decisions needed` that a push may create a public preview.

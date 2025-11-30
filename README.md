# Kalpa WEB WORKSPACES

## コミットルール

`<a href="https://azgjp.sharepoint.com/:p:/r/sites/pivot_pj-files/_layouts/15/Doc.aspx?sourcedoc=%7B3C80250E-4550-44FE-AF86-DB39E6DCF34E%7D&file=KALPA_git_rule.pptx&action=edit&mobileredirect=true " target="_blank">`PPTよりご確認ください `</a>`

## Getting Started

### ローカルで開発

#### 推奨環境

- bun:latest

**workspace info**
bun workspaces

workspace-nameは以下です。

- 管理画面 : kalpa-cms-app
- ユーザー画面 : kalpa-web-app

**install node_modules**

```bash
bun i
```

**run the web-app development server@**

```bash
bun dev
```

### ローカルでビルド

**run the build bash@**

```bash
bun run build
```

**preview in local server@**

```bash
bun preview
```

詳しいコマンドは各workspaceのREADMEより

### Storybookの起動@workspace

```bash
bun storybook
```

### Dockerを起動する 🚀🚀🚀

**bun container@.docker**

```bash
docker compose up
```

**Docker Exec内でローカルと同じコマンドを使う**

**WEB APP**
localhost:4000

**CMS APP**
localhost:4001

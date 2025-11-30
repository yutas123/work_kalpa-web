# Kalpa WEB APP

[![Version](https://img.shields.io/badge/version-1.0-blue)](https://bitbucket.org/cnt_develop/pvt_kalpa-web/)

## Getting Started

### ローカルで開発

#### 推奨環境

- bun:latest

**install node_modules**

```bash
bun install
```

**run the development server:**

```bash
bun dev
```

### ローカルでビルド

**run the build bash:**

```bash
bun run build
```

**preview in local server:**

```bash
bun preview
```

## Deploy on Server

**.ftpconfigを作成**

```json
{
  "FTP_SERVER": "",
  "FTP_USER": "",
  "FTP_PASS": "",
  "localDirectory": "dist"
  "remoteDirectory": "/"
}
```

**run the deploy bash:**

```bash
bun run deploy
```

## Storybook

[![Storybook](https://cdn.jsdelivr.net/gh/storybookjs/brand@main/badge/badge-storybook.svg)](https://kalpa-web.pj.pivot.jp/storybook-static)

```bash
# ローカルでstorybookを立ち上げる
bun storybook
# ローカルでstorybookをビルド
bun build-storybook
# テスト環境にデプロイ（デザイナーと共有）
bun deploy:sb
```

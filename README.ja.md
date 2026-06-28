# ReadmeLaunch

雑なプロジェクト案から、GitHub 公開用の下地を一気に作る小さなブラウザアプリです。

ReadmeLaunch は、アイデアを入力すると次のものを生成します。

- リポジトリ名の候補
- タグライン
- GitHub の短い説明文
- 機能の箇条書き
- 最初に切る Issue 案
- README のたたき台
- 公開チェックリスト
- スターを少し集めやすくするための簡易スコア

![ReadmeLaunch preview](./assets/og-preview.svg)

## この題材を選んだ理由

小さな GitHub プロジェクトが最初のスターを集めやすいのは、だいたい次の条件を満たすときです。

- 10 秒で何をするものか分かる
- ログイン不要で試せる
- 画像や短文で共有しやすい

ReadmeLaunch 自体が、その条件を満たしやすい公開支援ツールになっています。

## 特徴

- HTML / CSS / JavaScript だけで動く
- ビルド不要
- オフラインでも使える
- GitHub 公開向けの文面をそのまま作れる
- Codex 用の `AGENTS.md` 付き
- `CONTRIBUTING.md` と Issue テンプレート付き

## ローカルで動かす

`index.html` を直接ブラウザで開くか、次のように配信します。

```bash
python3 -m http.server 4173
```

ワークスペースのルートで実行した場合は `http://localhost:4173/readme-launch/`、
`readme-launch` ディレクトリ内で実行した場合は `http://localhost:4173/` を開いてください。

## 公開時のコツ

スターを少し取りにいくなら、公開前にこれを入れるのがおすすめです。

1. スクリーンショットを 2-3 枚入れる
2. GitHub の説明文を 140 文字以内にする
3. デモ URL を貼る
4. 最初の Issue を 3 本だけ自分で切る
5. 投稿文は「何を作ったか」より「何が 30 秒で楽になるか」で書く

## GitHub の説明文案

`Turn a rough project idea into a GitHub-ready README, launch checklist, and first issues.`

## 公開名のおすすめ

`aso1962/readme-launch`

## ライセンス

MIT

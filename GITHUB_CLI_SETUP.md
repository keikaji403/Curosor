# GitHub CLI セットアップガイド

このガイドでは、GitHub CLI (`gh`) をインストールして、keikaji403 アカウントに接続する手順を説明します。

## 1. GitHub CLI のインストール

### 方法A: Homebrew を使用（推奨）

権限の問題がある場合は、以下のコマンドで権限を修正してからインストールしてください：

```bash
# 権限の修正（必要に応じて）
sudo chown -R $(whoami) /Users/01053929/Library/Caches/Homebrew /opt/homebrew

# GitHub CLI のインストール
brew install gh
```

### 方法B: 直接ダウンロード

Homebrew が使えない場合は、公式サイトから直接ダウンロード：

1. https://cli.github.com/ にアクセス
2. macOS 用のインストーラーをダウンロード
3. ダウンロードした `.pkg` ファイルを実行してインストール

## 2. GitHub への認証

インストールが完了したら、以下のコマンドでログインします：

```bash
gh auth login
```

このコマンドを実行すると、対話形式で以下の選択肢が表示されます：

1. **GitHub.com** を選択
2. **HTTPS** または **SSH** を選択（HTTPS を推奨）
3. **Git 認証情報を認証** するかどうか（`Y` を推奨）
4. **ブラウザで認証** または **トークンで認証** を選択

### ブラウザ認証（推奨）

ブラウザ認証を選択すると：
- 自動的にブラウザが開きます
- GitHub にログインして、認証を承認します
- 認証が完了すると、ターミナルに戻ります

### トークン認証

トークン認証を選択する場合：
1. https://github.com/settings/tokens にアクセス
2. 「Generate new token (classic)」をクリック
3. 必要なスコープを選択（`repo`, `workflow`, `read:org` など）
4. トークンを生成してコピー
5. ターミナルにトークンを貼り付け

## 3. 認証の確認

認証が完了したら、以下のコマンドで確認できます：

```bash
# 現在の認証状態を確認
gh auth status

# GitHub ユーザー情報を表示
gh api user

# リポジトリ一覧を表示
gh repo list keikaji403
```

## 4. よく使うコマンド

GitHub CLI が使えるようになったら、以下のコマンドが使用可能です：

```bash
# リポジトリのクローン
gh repo clone keikaji403/ffp

# リポジトリの作成
gh repo create <repository-name> --public

# Issue の作成
gh issue create --title "タイトル" --body "本文"

# Pull Request の作成
gh pr create --title "タイトル" --body "本文"

# リポジトリの一覧表示
gh repo list

# 現在のリポジトリの情報を表示
gh repo view

# 認証情報の確認
gh auth status
```

## 5. トラブルシューティング

### 認証エラーが発生する場合

```bash
# 認証情報を再設定
gh auth refresh

# 認証情報を削除して再ログイン
gh auth logout
gh auth login
```

### 権限エラーが発生する場合

```bash
# 認証情報のスコープを確認
gh auth status

# 必要に応じて、GitHub の設定ページでトークンの権限を確認
# https://github.com/settings/tokens
```

## 6. このプロジェクトを GitHub に接続する

### ステップ1: Git リポジトリの初期化（まだ初期化していない場合）

```bash
cd /Users/01053929/Curosor

# Git リポジトリとして初期化
git init

# 初回コミット
git add .
git commit -m "Initial commit"
```

### ステップ2: GitHub リポジトリの作成と接続

GitHub CLI を使って、リポジトリを作成して接続する方法（推奨）：

```bash
# GitHub CLI でリポジトリを作成して接続（一括実行）
gh repo create <repository-name> --private --source=. --remote=origin --push
```

または、手動で接続する場合：

```bash
# GitHub CLI でリポジトリを作成（リモートは追加しない）
gh repo create <repository-name> --private

# リモートを追加
git remote add origin https://github.com/keikaji403/<repository-name>.git

# 既存のリモートを確認
git remote -v

# コードをプッシュ
git branch -M main
git push -u origin main
```

### ステップ3: 接続の確認

```bash
# リモートリポジトリの情報を確認
gh repo view

# リポジトリの状態を確認
git status
```

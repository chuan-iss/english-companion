# 在另一台电脑使用与更新

当前发布目标：Windows 10/11 x64 + Chrome。无需另装 Node.js、Electron 或 Codex CLI；完整 ZIP 已包含运行程序。本项目仍为试用版，未签名、未上架。

## 首次使用

1. 在另一台电脑打开 [GitHub Releases](https://github.com/chuan-iss/english-companion/releases/tag/v0.3.2)，下载 `EnglishCompanion-0.3.2-win-x64.zip`。私有仓库需要登录有访问权限的 GitHub 账号。
2. 完整解压，例如放在 `D:\Tools\EnglishCompanion`。不要直接在 ZIP 里运行，也不要只复制 Start.vbs。
3. 双击 `Start.vbs`。
4. 在窗口底部展开「连接与使用说明」，点击「使用 ChatGPT 登录」，在官方页面登录自己的 Plus 账号。如果该电脑已有 Codex 的 ChatGPT 登录，可直接复用。账号凭证不在发布包中。
5. Chrome 打开 `chrome://extensions`，开启开发者模式，加载此文件夹里的 `extension` 子文件夹。
6. 在助手中「复制配对码」，粘贴到扩展的设置页面，保存并测试连接。
7. 刷新社媒网页，划词后选择 Polish 或 Translate。

需要能访问 OpenAI 服务的网络；没有离线翻译功能。模型和额度以该电脑登录账号实际可用能力为准。

## 更新到新版本：目前为手动更新

请先结束正在生成的请求，并保存想保留的结果。关闭助手后：

1. 下载我们提供的新完整 ZIP，或与当前运行环境兼容的 `update.zip`。
2. 解压到**原来的安装位置**，覆盖同名程序文件。ZIP 内的根目录始终叫 `EnglishCompanion`，避免套出两层文件夹。
3. **保留原目录里的 `.runtime`，不要删除它。** 里面是这台电脑的配对码、窗口设置和缓存；发布包不会包含这个目录。
4. 双击原来的 Start.vbs。
5. Chrome 的 `chrome://extensions` 点击本扩展的「重新加载」，然后刷新社媒网页。不要移除再安装扩展，目录不变时通常无需重新配对。

`update.zip` 只更新应用与扩展，不包含 Electron 和 Codex。当前基线是 Electron 45.2.3、Codex 0.174.0；从 0.3.1 更新时应使用新的完整包。当前没有在线检查更新、自动下载或自动安装功能。

## Quicker

Quicker 只是入口，不代替上述程序和 Chrome 扩展。

- 启动入口：运行 `wscript.exe`，参数填写这台电脑上的 Start.vbs 完整路径。
- 取词入口：运行 `wscript.exe`，参数填写这台电脑上的 Quicker-Capture.vbs 完整路径。
- 取词前保持助手已运行，Chrome 快捷键 Ctrl+Shift+Y 可用。

## 怎么分享

自己另一台电脑：把完整 ZIP 通过 U 盘、网盘或局域网传过去即可。

公开试用：发布**生成的 ZIP**到 GitHub Releases 或你管理的下载地址，Quicker 动作说明链接到下载包和本说明。不要直接压缩你平时使用的安装目录，因为其中可能已有配对码和缓存。当前下载入口为 [GitHub Releases](https://github.com/chuan-iss/english-companion/releases/tag/v0.3.2)，访问权限跟随仓库设置。

正式自动更新：后续需要桌面安装包与更新源；Chrome 扩展需要独立的商店发布/更新流程。不能只更新 Quicker 动作就让所有组件自动升级。

## 构建与验证

开发电脑先运行 `npm install --prefix .runtime/codex-package @openai/codex@0.174.0 --no-save --ignore-scripts`，再运行 `python scripts/build-release.py`，可生成完整包、轻量更新包、文件清单与 SHA-256 校验文件。脚本使用明确的文件白名单，不包含 `.runtime`、账号凭证、测试数据、个人目录和 Git 元数据。

发布包携带 Electron 与 Codex 的第三方许可和说明。另一台电脑首次使用需要登录自己的账号、安装扩展并配对。

# 小游戏 UI 换装

给你的小游戏做一套圆润、有立体感的按钮、图标和小屋。画风来自《找猹》的薄荷色微缩小屋和《搬画上车》的玩具按钮。

![同一个森林邮局，左边是换装前，右边是换装后](demo/before-after.png)

## 直接用

把这段话和你的游戏截图一起发给能看图、生图的 AI。想直接换进游戏时，把游戏项目也打开给它。

> 请按这个仓库的 [小游戏 UI 换装 Skill](https://github.com/Alice-like-study/cozy-game-ui/tree/main/cozy-game-ui) 帮我改这款小游戏的 UI。先看我现在的主页和从主页能打开的弹窗，把风格不统一的旧按钮和小图案一起换掉。主页想要《找猹》那种薄荷绿小屋，主按钮和小图标想要圆润的玩具质感。请保留我自己的题材和玩法。分别生出无字场景、透明按钮底板、独立小图标和弹窗底板，把原来的文字、数字和点击功能接回去，再给我看改前和改后的效果。

用 **Codex** 的话，可以把仓库里的整个 [`cozy-game-ui/`](cozy-game-ui/) 文件夹放进你的游戏项目的 `.agents/skills/`，然后在该项目聊天里使用 `$cozy-game-ui`。装好后可以只说「帮我把这页换成小屋画风」或「先帮我画一个签到按钮」。[Codex 技能安装说明](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

只用生图聊天也可以，直接打开[提示词模板](cozy-game-ui/references/prompts.md)，复制你需要的那一段，再上传对应的[参考图](cozy-game-ui/references/art-direction.md)。

## 看看它怎么拼起来

下载仓库后，双击 [`demo/index.html`](demo/index.html)，可以点「开始送信」和「信箱」，看看换图前后怎么用同一套交互。

| 可以单独换的图片 | 游戏负责加上去的东西 |
| --- | --- |
| [小屋场景](cozy-game-ui/assets/post-office.webp) | 标题和画面布局 |
| [开始按钮底板](cozy-game-ui/assets/start-button.png) | 文字、按下反馈和点击动作 |
| [信箱图标](cozy-game-ui/assets/mail-icon.png) | 标签、角标和打开信箱的动作 |
| [木框面板](cozy-game-ui/assets/wood-panel.png) | 弹窗里的标题、内容和关闭按钮 |

「森林邮局」的四张示例图为这次制作新生成，可作为生图参考。小屋取材于《找猹》的正面微缩场景，按钮和图标参考《搬画上车》的色彩、厚边和灯光。
## 小游戏页面配置

[布局配置](game-layout-config/SKILL.md) 处理尺寸、安全区和位置。 [小游戏最后一公里](game-last-mile/SKILL.md) 负责按现有工程补足页面行为。两者复用项目已有 UI。下载完整仓库后，将下方路径替换为本机仓库绝对路径。

在游戏项目根目录运行 `node /仓库路径/game-last-mile/setup.cjs .` 生成布局、路由、机制参数。可在命令结尾追加 loading、home、settings、routes、supply、shop、rewards、pause、win 或 loss 单独生成。已有同名文件保留。商品、奖励、首屏资源由目标游戏决定，空数组需要按项目填入。

复制给编程助手：

> 请读取仓库里的 game-last-mile/SKILL.md 和 game-layout-config/SKILL.md，在当前小游戏执行一键补全。沿用现有画面与玩法，逐个入口接通，实测后交付修改和待配置项。

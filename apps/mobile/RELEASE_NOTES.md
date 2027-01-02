Baiyu Bot v1.7.0 for Android (arm64, Android 7+). Installs over v1.4.1 and later. Update the server to 0.1.46 first.

Up to date with agentes.chat v0.1.46, keeping this fork's name, 3D agents, icons, launch splash and phone fixes:

- Two-step sign-in, access records and recent sign-ins.
- Agents' email: swipe to mark read or move to Spam; a signature under what they send.
- Calls: bring another agent into a direct call; choose which steps of a recap become tasks.
- Notification levels, skills with approval, a monthly budget by department.
- Android no longer closes when a form with something written is left, and underlines are drawn again.

中文：同步官方 v0.1.46（安装前先把服务器升级到 0.1.46），可直接覆盖安装 v1.4.1 及以后版本。新增：两步验证和登录记录；智能体邮件可左滑标记已读或移入垃圾箱、可设签名；通话中可拉入另一个智能体；通知级别、技能审批、部门月度预算。修复：安卓上离开填过内容的表单时 App 关闭、下划线不显示。

Changes of v1.6.0:

Up to date with agentes.chat v0.1.43 (server 0.1.43), keeping this fork's name, 3D agents, icons, launch splash and phone fixes:

- A new look for conversations, the menu, You, settings, tasks, calendar, routines, the inbox, agents and the Drive.
- Edit and delete a message, with Undo and its versions; forward a message to people, agents and channels.
- The app opens on what it showed last, also with no network.
- Files up to 10 GB, uploaded in parts.
- A task, an event or a routine written in one line; the wiki by place, written on the page.
- Agents' own email; a new agent starts private.

中文：同步官方 v0.1.43（安装前先把服务器升级到 0.1.43），可直接覆盖安装 v1.4.1 及以后版本。新增：会话、菜单、设置、任务、日历、收件箱、智能体、网盘等页面换新界面；消息可编辑、删除（可撤销、看历史版本）和转发；没网时先显示上次内容；最大 10 GB 文件分块上传；一行文字新建任务、日程或例行任务；智能体自己的邮箱。保留摆鱼的名字、3D 形象、图标、启动页和各项修复。

Changes of v1.5.2:

- Fixed: v1.5.0 closed at launch. The launch screen's sky didn't give the sky drawing a value it now asks for
  (`fadeLeft`), and Skia stops the app on a missing one. A test now checks the splash gives every one.
- Kept from v1.5.1: when the app dies on an error, it shows what failed, with Copy and Share.

中文：修复 v1.5.0 一打开就闪退：启动页的天空少传了一个官方新加的绘图参数（fadeLeft），图形库遇到缺参数会直接让 App 退出。现在补上了，并加了测试防止再漏。保留 v1.5.1 的出错详情页。

Changes of v1.5.0:

Up to date with agentes.chat's main of 2026-12-18 (server 0.1.31), keeping this fork's name, 3D agents, icons,
launch splash and phone fixes:

- Calls: voice and video with people and agents. Agents see a shared screen and put the file they work on on the
  stage; raised hands, recording, a recap card when it ends, a dropped call that reconnects, Answer and Decline on
  a ringing call's notification.
- A held message lifts over the blurred conversation with its menu; any emoji as a reaction; Select text to copy
  or quote part of a message.
- Pictures in albums with their own screen; PDFs page by page, with marks and comments.
- Sends the server refused can be retried, and what you send offline waits for the connection.
- Storage as one number; compact agendas and meeting links; archiving an agent hands over what depends on it;
  agents by sector; the wiki's map in new shapes.
- Kept from this fork: uploads keep their names, the Tailscale name fix, still skies on Android, frozen hidden
  tabs; long drafts, pasted pictures and shared texts are now written before they are sent.

中文：同步官方 2026-12-18 的代码（对应服务器 0.1.31，安装前先升级服务器），可直接覆盖安装 v1.4.1。新增：和同事、智能体语音/视频通话（共享屏幕、举手、录音、结束总结、断线自动重连、来电通知可接听/拒绝）；长按消息浮起菜单、任意 emoji 回应、选择文字复制或引用；图片相册、PDF 翻页和标注；发送失败可重发、离线消息联网后自动发送；存储合并显示、日程更紧凑、智能体归档交接、按部门列出智能体。保留摆鱼的名字、3D 形象、图标、启动页和各项修复，并修好了长草稿、粘贴图片、分享文本可能发出空文件的问题。

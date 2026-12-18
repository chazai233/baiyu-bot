Baiyu Bot v1.5.1 for Android (arm64, Android 7+). Installs over v1.4.1 and v1.5.0. Update the server to 0.1.31 first.

- When the app dies on an error, it now shows what failed, with Copy and Share, instead of just closing: v1.5.0
  closed at launch on some phones, and this is how to see why.

中文：v1.5.0 在部分手机上一打开就闪退。这一版在出错时会显示错误详情（可复制、分享），不再直接闪退，用来找出原因。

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

# Dylan OS Codex 工作规则

## 每轮执行后必须生成 Markdown 报告

每完成一个 Patch，必须在 docs/patch-reports/ 下生成 Markdown 执行报告。

命名格式：

PATCH_阶段编号_阶段名称_REPORT.md

例如：
PATCH_1C_HERO_COMPOSITION_REPORT.md
PATCH_2_CHARACTER_PROFILE_REPORT.md

聊天窗口只允许输出：
- Patch 是否完成
- 报告文件路径
- npm run build 是否通过
- 是否需要用户截图验收

不要在聊天窗口输出完整长篇报告。

## 每轮执行边界

只执行用户明确指定的 Patch。
不允许自动进入下一阶段。
不允许自行扩大修改范围。
不允许删除文件。
不允许修改数据文件，除非用户明确要求。

## 设计方向

Dylan OS V3 的视觉方向是：
Apple Vision Pro / Detroit Become Human / 白色空间 / 液态玻璃 / 高级个人身份系统。

禁止：
大面积黑底、赛博朋克霓虹、HUD 边框、乱码小字、英文过多、普通简历网页、普通 SaaS 白卡片、每个模块不同风格。

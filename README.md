# 英语闯关大冒险 (English Quest)

面向 **1-5 年级** 小学生的英语学习通关游戏。基于《1-5年级英语学习通关游戏需求文档》实现，
通过"年级—主题—关卡"三级结构和多种游戏化玩法，让孩子在闯关中掌握词汇与语法。

## ✨ 功能特性

| 模块 | 说明 |
| --- | --- |
| 👨‍👩‍👧‍👦 多学习者档案 | 同一设备支持创建多个孩子的独立档案，进度/错题/连续学习互不干扰，可随时切换 |
| 🗺️ 关卡地图 | 年级 → 主题 → 关卡三级导航，28 个主题（含问候语/玩具/服装/交通工具/星期/运动/购物等贴近广州教材的主题）、约 162 个词汇关卡 + 6 个语法关卡，顺序解锁 |
| 🫧 字母泡泡龙 | 单词拼写玩法：按顺序点击字母拼出单词 |
| 🕵️ 声音侦探社 | 听力选择玩法：听发音选中文（Web Speech 合成） |
| 🪄 语音魔法阵 | 发音跟读玩法：朗读单词，语音识别评分（含不支持时的降级路径） |
| 🧠 记忆翻牌 | 配对玩法：翻开图案卡和单词卡找配对，连续配对成功有"连对"特效 |
| 🗺️ 语法闯关地图 | 语法选择玩法：3-5 年级 be 动词/时态/比较级/疑问句等填空题 |
| ⭐ 计分与星级 | 按正确率与失误次数计算分数，结算 1-3 星 |
| 🏆 游戏化系统 | 星星积分、成就徽章、进度追踪 |
| 📒 错题复习 | 自动收集答错的词/题，闪卡式复习，"已掌握"后移除 |
| 📊 数据分析 | 学习轨迹折线图 + 听说读写四维雷达图（纯 SVG，无第三方图表库） |
| 🔥 每日连续学习 | 记录连续学习天数（streak）与最长纪录 |
| 💾 本地持久化 | 进度 / 错题 / 连续学习均存于 localStorage |

## 🛠 技术栈

- **React 18 + TypeScript** — UI 与类型安全
- **Vite** — 开发与构建
- **React Router** — 页面路由
- **Zustand (+ persist)** — 状态管理与 localStorage 持久化
- **Tailwind CSS** — 样式
- **Vitest** — 单元测试
- **Web Speech API** — 语音合成（发音）与语音识别（跟读评分）

## 🚀 快速开始

```bash
npm install      # 安装依赖
npm run dev      # 启动开发服务器 (http://localhost:5173)
npm run build    # 生产构建
npm run test     # 运行单元测试
```

## 📁 目录结构

```
src/
├── App.tsx                 # 路由定义
├── components/             # 通用可视化组件
│   ├── LineChart.tsx       #   SVG 折线图（学习轨迹）
│   └── RadarChart.tsx      #   SVG 雷达图（听说读写）
├── data/                   # 内容与纯逻辑（可测试）
│   ├── levels.ts           #   词汇关卡（年级→主题→关卡）
│   ├── grammar.ts          #   语法关卡（3-5 年级）
│   ├── wordBank.ts         #   听力干扰项词库
│   ├── badges.ts           #   成就徽章规则
│   ├── analytics.ts        #   轨迹/雷达统计
│   └── helpers.ts          #   关卡查找与解锁逻辑
├── game/                   # 玩法组件与评分
│   ├── BubblePopGame.tsx   #   字母泡泡龙（拼写）
│   ├── ListenChooseGame.tsx#   声音侦探社（听力）
│   ├── SpeakRepeatGame.tsx #   语音魔法阵（发音）
│   ├── MemoryMatchGame.tsx #   记忆翻牌（配对）
│   ├── GrammarGame.tsx     #   语法闯关地图
│   ├── scoring.ts          #   计分/星级/洗牌
│   ├── feedback.ts         #   音效反馈
│   └── speechRecognition.ts#   语音识别封装
├── pages/                  # 页面
│   ├── HomePage.tsx        #   首页（连续学习/快捷入口）
│   ├── GradeSelectPage.tsx #   年级选择
│   ├── TopicSelectPage.tsx #   主题选择
│   ├── LevelSelectPage.tsx #   关卡选择
│   ├── PlayLevelPage.tsx   #   关卡游玩（按 mode 分发玩法）
│   ├── ProgressPage.tsx    #   进度与徽章
│   ├── ReviewPage.tsx      #   错题复习
│   └── StatsPage.tsx       #   数据分析
├── store/                  # Zustand 状态
│   ├── profileStore.ts     #   学习者档案（多孩子支持）
│   ├── progressStore.ts    #   关卡成绩（按档案隔离，保留最佳）
│   ├── reviewStore.ts      #   错题集（按档案隔离）
│   └── streakStore.ts      #   连续学习（按档案隔离）
└── types/index.ts          # 共享类型
```

## 🧩 内容数据模型

关卡通过 `mode` 字段区分玩法（`spelling` | `listening` | `pronunciation` | `grammar` | `matching`）。
词汇玩法使用 `words: VocabWord[]`，语法玩法使用 `questions: GrammarQuestion[]`。
新增内容只需在 `data/levels.ts` 或 `data/grammar.ts` 添加数据，无需改动玩法组件。

## ✅ 测试

核心纯逻辑均有单元测试（评分、徽章、解锁、错题、统计、连续学习、语音归一化）：

```bash
npm run test
```

## 👨‍👩‍👧‍👦 多学习者档案

如果家里有多个孩子共用一台设备，可以为每个孩子创建独立的学习档案：

1. 首次打开游戏（或点击首页左上角的档案徽章）进入「学习者管理」页面 `/profiles`。
2. 填写昵称、选择头像和年级后点击「创建档案」，即可开始闯关。
3. 之后可在「学习者管理」页面随时新增、切换、改名或删除档案。
4. 每个档案的关卡进度、错题本、连续学习天数、数据分析与家长报告均完全独立，互不影响。
5. 旧版本（单档案）已保存的数据会在升级后自动迁移为一个名为"我的学习记录"的档案，不会丢失。

## ☁️ 云同步设置（可选）

默认情况下游戏完全离线运行，所有数据存在浏览器 localStorage。如果想要跨设备同步进度，可以接入免费的 [Supabase](https://supabase.com)：

1. 在 Supabase 创建一个新项目（免费额度足够个人使用）。
2. 打开项目的 SQL 编辑器，运行 [`supabase/schema.sql`](supabase/schema.sql) 创建同步用的表和行级安全策略。
3. 在 Supabase 项目设置中找到 `Project URL` 和 `anon public key`。
4. 复制 `.env.example` 为 `.env`，填入这两个值：
   ```
   VITE_SUPABASE_URL=你的项目URL
   VITE_SUPABASE_ANON_KEY=你的anon key
   ```
5. 重启 `npm run dev`，进入「云同步」页面，用邮箱获取登录链接即可登录并同步进度。

不配置 `.env` 时，「云同步」页面会提示尚未启用，游戏其余功能不受影响。

「同步到云端」/「从云端恢复」会一次性覆盖本设备**全部学习者档案**，方便全家在多台设备间共享同一账号。

## 📱 安装到华为平板（PWA）

项目已接入 PWA（`vite-plugin-pwa`），支持离线缓存与"添加到桌面"，可在华为平板上当作独立 App 使用，无需上架应用市场：

1. 部署后用平板自带浏览器（华为浏览器 / Chrome）打开网站地址。
2. 浏览器菜单中选择「添加到桌面」（华为浏览器为 ⋮ → 添加到桌面）。
3. 桌面会出现「英语闯关」图标，点击后全屏启动，不显示浏览器地址栏。
4. 首次打开会自动缓存静态资源，之后断网也能正常进入游戏（联网时自动更新到最新版本）。

本地验证：`npm run build && npm run preview`，用同一局域网内的平板访问预览地址即可测试安装效果。

线上地址（GitHub Pages 自动部署）：https://shuguili350-svg.github.io/english-quest-game/

## 📌 开发计划

完整的分阶段 PR 计划见 [DEVELOPMENT_PLAN.md](DEVELOPMENT_PLAN.md)。

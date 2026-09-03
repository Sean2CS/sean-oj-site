# 邹佳乐信息学竞赛训练营 · OJ 静态版

这是一个可直接运行的「竞赛教练宣传站 + 教学规划站 + OJ 评测训练站」静态原型。站点融合了邹佳乐老师的个人介绍、竞赛与教学成果、学员阶段规划、课程安排、题单训练、题库、提交评测、评测状态、排名、讨论和管理台。

## 运行

直接双击 `index.html` 可以打开。更推荐用 Python 启动本地服务：

```powershell
python -m http.server 8080
```

然后访问：

```text
http://127.0.0.1:8080/
```

## GitHub 在线维护

经常修改的宣传和教学内容集中在 `content.json`：

- 老师介绍：`coachProfile`
- 首页成果数据：`coachMetrics`
- 教学亮点：`coachHighlights`
- 学员阶段规划：`studentStages`
- 学员统计：`teachingStats`
- 周训练安排：`weeklySchedule`
- 课程班型：`coursePrograms`
- 4级课程阶梯、课程对比表和每课主题：`courseLadder`
- 成长案例：`successStories`
- 家长 FAQ：`parentFaq`
- 训练闭环、入班诊断、家长周报：`teachingWorkflow`、`diagnosticDimensions`、`weeklyReport`

部署到 GitHub Pages 后，可以直接在 GitHub 网页里编辑 `content.json`。每次提交后，`.github/workflows/pages.yml` 会自动发布新版本，学生刷新页面即可看到更新。

不要把个人 Word 简历上传到公开仓库。`.gitignore` 已经忽略 `*.docx`、`deploy-static.zip` 和临时文件；GitHub Pages 工作流也只发布网页需要的文件。

## 已实现

- 教练宣传首页：展示头像、个人定位、NOIP 全国一等奖、教学成果、联系方式和课程咨询入口。
- 个人介绍：整合简历中的竞赛经历、教学经验、科研背景和教学理念。
- 教学规划页：展示零基础、算法入门、CSP-J、CSP-S / USACO 四阶段培养路线。
- 学员统计看板：展示在读人数、提交数、AC 数、待讲评错题和阶段分布。
- 周训练安排：展示班型、时间、训练任务和模拟赛安排。
- 课程体系：展示 L1 算法启航、L2 算法竞赛基础、L3 CSP-J / USACO Silver、L4 CSP-S / USACO Gold 四级课程阶梯，包含路线图、对比表和每课主题。
- 教学训练闭环：展示入班测评、路线制定、专题训练、代码复盘、模拟冲刺流程。
- 入班诊断维度：展示语法熟练度、算法覆盖、代码实现、调试能力和限时表现。
- 家长周报样例：展示本周训练、主要进步、待解决问题和下周安排。
- 成长案例：匿名展示学员起点、训练方法和阶段成果，适合公开宣传。
- 学员跟踪表：展示学生阶段、进度、弱项和下一步安排。
- 预约测评表单：家长可填写年级、基础、目标方向、联系方式和可沟通时间，本地保存到管理台。
- 咨询线索管理：管理员可查看前台提交的测评信息。
- 首页训练入口：题目、提交、收藏、个人 AC 统计。
- 题库筛选：内置 48 道演示题，支持关键词、难度、标签过滤，显示当前用户完成状态。
- 题库排序：支持题号、通过率、提交量排序，也可只看未做/尝试/收藏/AC。
- 题单训练：内置 20 个分层题单，覆盖 L1-L4、GESP、CSP-J/S、USACO Bronze/Silver 和赛前复盘。
- 题目详情：题面、样例、题目统计、收藏、学习笔记。
- 题目提示：内置提示和题解思路折叠区。
- 代码区：按语言保存草稿，支持 JavaScript/C++17/Python3 模板。
- 样例运行：JavaScript 代码会在浏览器 Web Worker 中运行样例。
- 自定义自测：在题目页粘贴输入并直接查看 `solve(input)` 输出，可填写期望输出自动对比。
- 提交评测：JavaScript 运行内置测试点，提交后进入详情页。
- 提交详情：展示状态、资源、评测信息、测试点详情和提交代码。
- 比赛系统：内置 16 场训练赛/模拟赛，包含报名中、未开始、已结束状态，比赛详情页展示题目列表和 32 人演示榜单。
- 评测状态：内置 156 条演示提交，覆盖 Accepted、Wrong Answer、Time Limit Exceeded、Runtime Error、Compile Error、Waiting、Judging。
- 排名榜：内置 32 名演示学员，展示 AC 数、Rating 和最近表现走势。
- 我的训练：汇总当前用户的 AC、尝试、收藏、笔记和最近提交。
- 讨论节点：发布主题并保存到本地。
- 管理台：用 `admin` 或包含 `admin` 的用户名登录后可新增题目、录入测试点 JSON、导入导出数据。
- 深色模式：主题偏好写入 `localStorage`。

## JavaScript 提交格式

提交代码需要提供一个 `solve(input)` 函数：

```javascript
function solve(input) {
  const [a, b] = input.trim().split(/\s+/).map(Number);
  return String(a + b);
}
```

## 生产版建议架构

静态版只适合原型和界面验证。真实 OJ 需要拆成这些服务：

- 前端：Vue/React 单页应用，连接后端 API。
- API 服务：用户、题目、比赛、讨论、提交记录、权限。
- 数据库：PostgreSQL 或 MySQL 存业务数据，Redis 存队列和缓存。
- 文件存储：保存题面附件、测试数据、提交代码。
- 评测队列：API 写入提交任务，Judge Worker 消费任务。
- 安全沙箱：Docker、nsjail、isolate 或 Firecracker，限制 CPU、内存、网络和文件系统。
- 判题器：编译、运行、Special Judge、分数汇总、状态回写。
- 运维：HTTPS、日志、监控、备份、限流和反作弊。

生产环境不要直接执行用户代码。所有评测必须放进隔离沙箱，并禁用默认网络访问。

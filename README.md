# DSE 一键选科匹配器 / JUPAS Score Radar

一个纯前端 MVP demo：学生输入一次 HKDSE 预测成绩，系统会用内置的 20 个五校示例专业数据，计算分数、检查最低要求、对比 2025 lower quartile / median / upper quartile，并输出 Safe / Reach / Borderline / Risky / Not Eligible。

## 启动

直接打开 [index.html](C:\agent4\index.html) 即可使用。

如果浏览器限制本地脚本，可以在当前目录启动静态服务后访问。

## 已包含功能

- 核心科目、M1/M2、最多 4 科 electives 输入
- 一句话输入解析，例如：`中4 英5 数5* M2 5 物理5 化学4 Econ 5*`
- DSE 7 分制转换：`5** = 7`、`5* = 6`、`5 = 5`
- minimum requirements 检查
- `best_5`、`best_6`、`core_plus_best_electives`、`weighted_subjects` 公式引擎
- 支持 programme-specific subject weighting，例如 `Maths × 1.5`、`Best Science × 1.5`、`Weighted Best 5`
- 支持按学生学科组合做 programme fit matching：指定科目、加权科目、学院方向都会参与匹配
- 五校 20 个示例专业
- 按大学、学院、状态筛选
- 专业方向雷达：根据强项科目提示 Engineering、Data Science、Business Analytics 等方向
- 按学科推荐最贴合当前学生科目组合的专业
- 每个专业给出 A1/A2、A3、Band B/C 等排位建议
- 专业详情弹窗展示计分过程
- JUPAS 排位建议和免责声明
- “一分改变命运”敏感度分析：模拟单科升一级后新增多少 Safe / Reach 机会
- 保存当前成绩到浏览器本地，下次打开自动恢复
- 按当前筛选结果导出 CSV
- 页面底部放入 JUPAS、HKU、CUHK、HKUST、CityUHK、PolyU 官方链接，方便逐项验证
- 每个 demo programme 增加课程 / curriculum 链接，方便查看该专业未来会修什么课
- 匹配结果里的专业名和“专业介绍”都可点击进入对应介绍页；详情弹窗内也提供中文专业简介
- 重新计算前弹出 99 元支付确认框；当前是 demo 模拟支付，不会真实扣款

## 注意

当前专业分数、公式、中文简介与课程链接是 demo sample data，不是官方完整数据。正式使用前需要逐条核对 JUPAS、HKU、CUHK、HKUST、CityU、PolyU 的官方招生资料、PDF、scoring formula、专业介绍和 programme curriculum 页面。

## 数据录入模板

[data-programme-template.json](C:\agent4\data-programme-template.json) 提供了正式录入 programme 时建议保存的字段，包括 minimum requirements、formula、2025 score quartiles、programmeIntroZh、introUrl、curriculumUrl 和官方来源链接。

每个专业都应单独录入 `formula.options.subjectWeights` 或 `formula.rules`，因为不同大学、不同专业对 English、Maths、Science、Business electives 等科目的加权可能完全不同。

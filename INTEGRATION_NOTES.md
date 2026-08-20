
## 本地页面验证

本地 VitePress 页面 `/guide/04-scheduler` 已正确渲染“先建立直觉”章节、内嵌 MP4 播放器和可用的播放器控件。视频在页面中以元数据预加载方式呈现，显示时长约 2 分 58 秒；文档的任务表也出现在互动实验前，形成先观看原理、再执行任务的学习顺序。

独立实验页 `/labs/scheduler.html` 已正确加载任务路径、对比任务按钮、Chunked Prefill 策略开关、预测下拉框、预算 token 槽、Waiting/Running 看板、日志和解释锚点。首屏在桌面宽度下未见裁切或重叠，控制区与状态区的层级明确。

## 交互回归说明

已验证预设按钮会正确创建 #1:8t、#2:24t、#3:60t 三条 waiting 请求。修改实验源码后，当前已打开的开发页没有自动刷新到新版本，因此下一步将通过显式页面刷新重新加载最新脚本，再验证“预算 64 + 重置相同任务 + 预测 #3”的完整闭环。

刷新后的实验页已加载新文案与逻辑。点击“装载 / 重置对比任务”后，#1:8t、#2:24t、#3:60t 正确进入 waiting；日志明确要求在预算 64 下重置为同一批请求，再进行预测与运行。这解决了原流程中“预算变化后请求状态已被前一轮消费”的可比性问题。

在切换 token budget 至 64 后，实验正确保留 #1、#2、#3 三条 waiting 请求，并将本轮 token 槽扩展到 64 格；日志提示用户先预测差异。由此确认“设置预算 64 后重置同一批请求”的新流程在实际界面中可执行。

预算 64 的端到端运行验证通过：#1 完整 Prefill 8t、#2 完整 Prefill 24t 并迁移至 running，#3 消耗剩余 32t 后以 Chunked Prefill 形式保留 28t 在 waiting。token 槽以完整 Prefill（青色）和 Chunked Prefill（红边）区分，日志、状态看板和“四个解释锚点”三处的结果一致。

最终预测反馈验证通过：在预算 64、开启 Chunked Prefill 的条件下，学习者选择“#3 做 Chunked Prefill”后，实验给出“预测与结果一致”的解释，并提示其用前序预算消耗、队列位置与策略开关说明原因。随后 `npm run check` 再次通过：课程结构检查、独立 HTML 实验语法检查、LLM 文本生成和 VitePress 静态构建均成功。

## Sequence 状态机实验验证

本地实验页已成功加载新的三步学习路径。装载 8-token Sequence 后，WAITING 状态被高亮，`total=8`、`prompt=8`、`completion=0`、`scheduled=0`、`cached=0` 与 `block_table=[7, 2]` 在看板中保持一致；token 档案显示 8 个尚未处理 token，日志明确要求学习者先预测缓存进度。

在选择“计划后 cached 仍为 0”并执行 Prefill 调度后，实验正确将状态从 WAITING 迁移到 RUNNING，显示 `scheduled=4` 与 `cached=0`，前四个 token 变为黄色“已计划、未提交”状态。日志、代码锚点和解释面板均指出 Scheduler 只写下计划而不替模型执行，预测闭环的核心教学目标已在浏览器中成立。

预测核对已给出“预测与结果一致”的机制反馈：计划阶段仅有 `scheduled=4`，`cached=0`。继续点击“执行并提交缓存”后，实验正确显示 `cached=4`，并说明 scheduled 与 cached 此刻相等是执行和 postprocess 已完成的结果，而不是两者天然相同。

已刷新到修正后的 Sequence 实验版本并重新装载预设请求。界面仍正确初始化为 WAITING、8 个未处理 token、`scheduled=0`、`cached=0` 与 `block_table=[7, 2]`；下一步将验证首次提交后可继续处理剩余 4 个 prompt token。

多轮 Prefill 修正已在浏览器中验证：第一次提交后，`cached=4`，界面明确提示“仍有 4 个 prompt token；请再次点击计划 Prefill”，并重新开放计划按钮、保持提交按钮禁用，避免在没有新计划时重复提交缓存。

完整操作链已到达 FINISHED：第二轮 Prefill、一次 Decode、缓存提交和 block 释放均可执行，最终显示 `total=9`、`prompt=8`、`completion=1`、`cached=9`、`block_table=[]`。同时发现摘要“尚未处理”直接以 `total-cached-scheduled` 计算，最后一次提交后因保留上轮 `scheduled=1` 显示为 -1；下一步将把该摘要改为基于 pending 计划计算，避免负值。

最终浏览器回归完成：两轮 Prefill、一次 Decode、最后提交和 FINISHED 均成功执行，返回 `total=9`、`completion=1`、`cached=9`、`blocks=[]`，状态摘要为“9 已提交 · 0 待提交 · 0 尚未处理”。token 摘要负值已消除。

## KV Cache 章节与实验验证

`/guide/05-kv-cache` 已正确渲染约 2 分 14 秒的 `kv-cache-paged.mp4` 动画，并能加载独立的中文 SRT 字幕轨。章节将视频放在核心判断之前，随后以任务表引导学习者先预测 block 数、尾部空位与追加边界，再在互动实验中验证 `block_table`、`can_append()`、`may_append()` 与释放队列；代码锚点明确标注为概念化阅读路径而非逐行源码。

独立实验页 `/labs/kv-cache.html` 的默认链路已在浏览器验证：在 `block_size=4`、A=11 token 下，选择“3 个 block、1 个尾部空位、跨页需要新 block”后，A 正确获得离散 table `[7, 2, 14]`，B 先填满 `[0]`，随后以 `can_append(B)=true` 和 `may_append(B)` 将物理 id `9` 加入 table，形成 `[0, 9]`。核对面板返回“三项预测正确”，并给出基于 `ceil(11/4)` 与跨入新逻辑页的机制解释。

资源生命周期验证通过：释放 A 后已用 / 空闲页从 `5 / 11` 变为 `2 / 14`；释放 B 后恢复为 `0 / 16`。参数对比验证也通过：将 block size 改为 8 后，旧 table 被清空并要求重新预测；A=11 的正确结论为 `2` 个 block 与 `5` 个尾部空位，核对反馈正确。`npm run check:html` 与完整的 `npm run check` 均通过，后者包含课程结构检查、HTML 实验语法检查、LLM 文本生成及 VitePress 生产构建。

## Prefill / Decode 章节与实验验证

`/guide/07-prefill-decode` 已正确引用约 2 分 19 秒的 `prefill-decode-rhythm.mp4` 及独立中文 SRT 字幕轨。动画以“同一请求的两种节奏”为钩子，依次展示批量 Prefill、单 token Decode、`is_prefill` 输入分支、TTFT/TPOT 与实验行动号召；代码锚点明确为概念化阅读路径。

独立实验页 `/labs/prefill-decode.html` 的默认闭环已在浏览器验证：学习者选择“20 token”与“`[2, 1]`”后，运行 Prefill 显示 `is_prefill=True`、概念输入形状 `[1, 20]` 以及 A/B 的 KV 建立；再运行一个 Decode step 后，界面切换为 `is_prefill=False`、输入形状 `[2, 1]`，同时说明 context lengths 从 `8/12` 增至 `9/13` 且历史 KV 仍被读取。核对反馈返回“两项预测正确”，并以“Prefill 聚合未缓存 prompt token、Decode 聚合各 Sequence 最后一个 token”解释差异。

实验支持将 B 的 prompt 长度在 4 至 24 token 间调整；参数变化会清空旧状态并要求重新预测，从而让学习者对比 Prefill 总 token 的变化与 Decode `[2, 1]` 形状的不变性。`npm run check:html` 与完整的 `npm run check` 均通过。

## Attention 动画阶段性验证

第 08 章现已嵌入 `attention-slot-mapping.mp4` 及独立中文 SRT 字幕。该动画用 `block_size=4`、`block_table=[3,8]` 和逻辑位置 5 推导物理 `slot=33`，随后展示 `slot_mapping` 驱动的 K/V scatter 写入、Prefill/Decode 注意力差异与形状安全检查。动画经历逐场低画质渲染、代表帧审查、ScatterWrite 分层修订和 1080p60 定稿；六场动画总长约 147.60 秒，对应旁白总长 147.68 秒。新增媒体嵌入后，`npm run check:html` 与完整 `npm run check` 均通过。

## Prefix Cache 动画阶段性验证

第 06 章现已嵌入 `prefix-cache-hash-chain.mp4` 及独立中文 SRT 字幕。动画以相同前缀避免重复 Prefill 为问题，依次展示完整 block 才可共享、链式 hash 绑定完整上下文、命中 block 的 `ref_count` 增加、分叉与尾页停止复用，以及预测可复用完整 block 的实验任务。动画经历低画质全场景渲染、完整 block 标签重叠修订与 1080p60 定稿；六场总动画时长约 147.53 秒，对应旁白总长 147.64 秒。新增媒体嵌入后，完整 `npm run check` 通过。

## CUDA Graph 动画阶段性验证

第 11 章现已嵌入 `cuda-graph-replay.mp4` 及独立中文 SRT 字幕。动画依次解释 Eager Decode 的重复 launch、静态缓冲区与 Context、稳定 shape 的 replay 条件、capture/replay 节奏、`enforce_eager` 的验证价值和 batch 命中预测任务。六场低画质渲染与代表帧审查均通过，随后已完成 1080p60 定稿。自动字幕转写服务在本轮出现额度不足，已依据逐段旁白文稿与实际音频累计时长生成并复核 SRT 时间轴，未影响媒体播放。新增第 11 章视频后，完整 `npm run check` 通过。

## Attention、Prefix Cache 与 CUDA Graph 实验闭环验证

独立实验页 `/labs/attention.html` 已完成浏览器回归。学习者在固定任务 `block_size=4`、`block_table=[3,8]`、逻辑 token 位置 5 下预测 `slot=33`；运行映射后，页面一致显示 `logical_block=1`、页内 `offset=1`、物理 block `8` 与 `slot=8×4+1=33`。执行概念化 K/V scatter 后，slot 33 的缓存格转为已写入状态；核对面板确认预测正确，并说明物理写入地址与逻辑阅读顺序由 `block_table` 分离。

独立实验页 `/labs/prefix-cache.html` 已完成浏览器回归。A、B 的前 8 个 token 相同且 `block_size=4` 时，学习者预测可复用 2 个完整 block。A 建立 `H0`、`H1` 两个链式 hash entry 后，B 依次命中二者，界面将命中数显示为 2，并把两个共享 block 的 `ref_count` 从 1 增至 2；在 `B8≠A8` 的第三 block 停止复用。核对面板返回 `floor(8/4)=2`，并强调完整 block 与 parent hash 是复用边界。

独立实验页 `/labs/cuda-graph.html` 已完成浏览器回归。默认 incoming batch 为 8，初始 Graph Cache 仅含 batch 1、4；学习者预测未命中后，页面先为 `[8,1]` 静态 last-token buffer 执行概念化 warmup/capture，并登记新的 shape graph。随后连续 replay 3 个 Decode step，计数正确显示 capture=1、replay=3；核对面板确认 batch 8 不在初始 key 集合 `[1,4]` 中，因而必须先 capture。三页都提供“概念化代码锚点（不等同于逐行源码）”与参数重置语义。

完成上述浏览器验证后，`npm run check:html` 与完整 `npm run check` 均通过；后者包含课程结构检查、独立 HTML 实验语法检查、LLM 文本生成和 VitePress 生产构建。

补充验证：将 CUDA Graph 实验重置后选择 batch 4（初始已捕获）并预测“命中：直接 replay”，页面正确保持 capture=0，取得既有 `decode [4,1]` graph，并只更新静态输入缓冲区；核对反馈返回“预测正确”。至此，未命中后的 capture/replay 与已命中的直接 replay 两条分支均已在浏览器中验证。

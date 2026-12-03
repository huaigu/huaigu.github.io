# 从一句 Prompt 到 46 个房间的像素银河恶魔城：拆解 Emberwick 的多智能体 WebGL 游戏工程

> 资料核对日期：2026 年 12 月 2 日。本文基于独立开发者 [@xikhar](https://x.com/xikhar) 公开的构建提示词（[GitHub Gist](https://gist.github.com/xikhar/4ebdb9a8e5d01f2ada942dedaefcf525)）、3 分 40 秒制作拆解视频、[Emberwick 在线试玩版仓库](https://github.com/xikhar/emberwick-demo)，以及 [Claude Code 子智能体文档](https://code.claude.com/docs/en/sub-agents)与社区技术资料整理。

过去一年里，用 Coding Agent“一句话生成网页小游戏”的演示并不少见，但绝大多数作品点开玩上三十秒就会露怯：要么是套皮的《贪吃蛇》《打砖块》，要么是用生图模型硬抠出来的雪碧图（Sprite Sheet）拼在一起——人物边缘带着半透明毛刺、不同房间的画风各唱各的调、光影死板地糊在贴图上，跳上两个平台还会卡进墙里。

最近开发者 [@xikhar](https://x.com/xikhar)（此前曾用 Claude Fable 5.2 与 Three.js 做出折纸风 3D 网页作品 [Papertrails](https://xikhar.github.io/papertrails/) 并在 X 上引发关注）放出了一个完成度相当惊人的纯浏览器像素银河恶魔城（Metroidvania）游戏——**[Emberwick](https://xikhar.github.io/emberwick-demo/)**（[原帖演示](https://x.com/xikhar/status/2127443467651747840)）。整个项目没有引入 Phaser、PixiJS 或 Three.js 等任何第三方引擎库，完全在原生 WebGL2 上手搓了 **55 个模块、22,154 行代码**，塞进了 **7 大互通区域、46 个房间、11 道实时延迟光照与阴影管线（Render Passes）以及 299 个音频文件**，最终打包成一个约 **11.4 MB 的单文件 `index.html`**（见 [xikhar/emberwick-demo 仓库](https://github.com/xikhar/emberwick-demo)）直接在浏览器里跑满 60 帧。

更值得细看的是他随后公开的 [原始启动 Gist](https://gist.github.com/xikhar/4ebdb9a8e5d01f2ada942dedaefcf525) 和制作拆解视频：他并没有把 AI 当成“批量吐贴图的美工”或“单线程写脚本的实习生”，而是搭起了一套**“锁死视觉真值（Ground Truth）→ 视频转程序化骨骼 → 零贴图延迟渲染管线 → `ultracode` 建造者与挑刺者（Builder-Critic）多轮对抗验收”**的闭环工业流水线。

这篇文章不聊空泛的“AI 颠覆游戏业”，直接顺着公开素材把 Emberwick 的五个工程子系统拆开，看看这套工作流到底做对了哪些架构取舍，有哪些硬伤和成本代价，以及我们自己在做 Web / WebGL 游戏时能直接抄走哪些设计。

> 视频待补：此处预留 [@xikhar](https://x.com/xikhar) 的 3 分 40 秒《How it's made: pixel-metroidvania》制作拆解实录（后续上传视频后替换为 `![Emberwick 制作拆解实录](https://你的视频直链.mp4)` 即可自动渲染原生播放器）。

## 一、 起点拆解：那份 420 词的原始 Gist 到底写了什么？

很多人看到成品后的第一反应是去找“神级长篇 Prompt”，但 [@xikhar 公开在 GitHub Gist 上的 `metroidvania-prompt.md`](https://gist.github.com/xikhar/4ebdb9a8e5d01f2ada942dedaefcf525) 全文只有四百多个英文单词，甚至连拼写笔误（比如 `environemnts`、`animaiton`、`refrences`、`verity`）都没修过。

为了方便直接对照阅读，这里把这份 Gist 原文一字不改地贴在下面：

```text
Build a high quality complete pixel style metroidvania game in the browser.

Platform and constraints: It should run in the browser. Graphics drawn using webgl. Gameplay engine built on top of webgl as well, no external libraries. you need to invent all the code to make and run the game great.

First part: Research. It needs to be a Metroidvania, so research on how they look like and what are the gameplay mechanisms, camera movements, world design, Techniques to build it. Webgl things to understand. study the existing games for some references. Read ENGINE section below for what more to research on that.

Second part: reference & Design. Use PIXELGAME.jpg in main-ref folder as the source of truth. Use available models on FAL MCP to generate more reference images as you need, or any video that you need. The first part of the process is to explore reference ideas and have a concrete plan of what to build, along with what it should look like. And the entire theme should be consistent across the game. generate more levels and different interconnected places, different lighting environemnts, enemies and gameplay constructs and beautiful parts as well. generate player design, generate player animation using video models for example to create each animation in motion, then using those frames to code that animaiton procedurally into the engine's character. same for animating other characters in game, enemies, game world objects etc. TO MAKE THE REFERENCES correctly, first design the game theme and story and characters, enemies, locations, and the whole world. build concrete ideas, generate refrences for them mulitple, select the ones which fit the theme of the world and lock them. use the locked references as input guides to generate any further ones and so on.

ENGINE: As said, naive browser engine on top of webgl, lightweight and extendable. It needs to be render the game as stylized pixels like in the PIXELGAME.jpg reference. Game is supposed to not be fixed sprites but everthing rendered as pixel elements. build tools to make the process easier and flexible. for example building assets and game parts exactly the same as relevant reference image, and making them able to have physics, motion, animation, colors, lights, etc. build a high quality and performant lighting/shadow system (so the refrence image lighting looks can be rendered rasterized and not fully hard coded). same for physics, animation, and whatever is needed for such games.

Building phase:

fan out subagents and ultracode. split the work among subagents. use builder agents to make things, specialist critic agents to verity exactness strictly against the references across metrics like style, design, motion, performance etc.

build tools to handle things, and upgrade/fix tools if they are not performing correctly perhaps.

Do multiple rounds of build -> review loops. After each round, diagnose what needs to be fixed and fix that in the next round along with other things which the critics have mentioned. Revert any changes which make things bad. Maintain a global status markdown file along with other relevant logging and tracking systems. So the entire history of what changes have been done by different agents is tracked. After every compaction or long rounds, read and write to the tracking files to maintain context.

Go back to research phase again, if builders are stuck with bad refrences or guides or some information is lacking to progress.
```

如果把这段口语化的指令剥离掉表层措辞，它其实没去替 AI 写一行具体的状态机参数，而是提前锁死了**四条非常老辣的工程边界**：

| 提示词段落 | 表面指令 | 背后真正锁死的工程约束 |
| :--- | :--- | :--- |
| **Platform & ENGINE** | 纯原生 WebGL、零外部库、不准用死板的固定贴图，全部按像素图元渲染并配齐实时光影 | 逼着 Agent 放弃“生图抠图贴 Canvas”的捷径，把美术表现变成**可读、可微调、受统一光照支配的代码与着色器（Shader）参数** |
| **Reference & Design** | 以单张 `PIXELGAME.jpg` 为唯一真值，调 `fal MCP` 多轮抽卡、筛选并锁定（Lock），再用视频模型生成动作帧后转写为程序化动画 | 用**链式条件生成 + 锁档目录**锁住全局色调与材质，切断多轮生成导致的画风漂移；让 AI 视频只做“动作参考”而不进最终包体 |
| **Tooling 自举** | 让 Agent 自己写辅助工具造资产与关卡，工具不好用就先升级工具 | 把大模型不擅长的“空间坐标心算”转化成**字符网格编译脚本与自动化连通性测试工具** |
| **Building & ultracode** | 扇出子智能体（Builder + Specialist Critic），多轮构建审查、劣化即回滚、写全局状态文件抗上下文压缩（Compaction） | 用**职责隔离的对抗验收**替代单 Agent 自吹自擂，用落盘的 Markdown 账本解决长周期编码任务的“失忆症” |

## 二、 五大核心子系统拆解：Emberwick 是怎么一步步长出来的？

结合制作拆解视频展示的仓库结构、渲染调试视图与运行指标，整套流水线可以拆成五个环环相扣的子系统。

### 1. 世界观与拓扑先行：先锁死 7 大区域与 46 个房间的能力锁钥图

银河恶魔城和普通横版过关最大的区别，在于地图不是一条直线，而是一张**由能力锁（Ability Gates）控制的非线性连通图**：玩家先拿到抓根攀爬能力 `Rootgrip` 或冲刺能力 `Ember Dash`，才能折返打开早期区域的高台或暗道。如果让 Agent 边写代码边随机拼房间，十有八九会造出死胡同或者提前跳关的破绽。

所以在生成任何一张新概念图、写任何一行渲染代码之前，主控 Agent 先完成了银河恶魔城的品类调研（镜头跟随阻尼、平台跳跃宽容度、地图连通范式），并在仓库里写下了两份顶层设计文档：`GAME_BIBLE.md`（世界观、主角 **Wick** 设定、叙事基调）和 `docs/design/WORLD.md`（完整世界拓扑表）。

在 `WORLD.md` 中，46 个房间被严密地划分进 7 个生态与光照截然不同的互通区域：

* **Mosswake Yards（`mw`）**：苔醒庭院，作为早期枢纽区（如初始房间 `mw_01_wake`，尺寸 `2x1`）；
* **Rootway Hollows（`rw`）**：根脉洞窟（如竖井房间 `rw_01_dropwell`，尺寸 `1x2`）；
* **Sunken Cistern（`ci`）**：沉没蓄水池，包含水下通道与水面反射场景（如 `ci_01_spillway`，尺寸 `2x1`）；
* **Glyph Archive（`ar`）**：铭文档案馆（如 `ar_01_vestibule`，尺寸 `1x1`）；
* **Cinder Foundry（`fo`）**：余烬铸造厂，高对比暖色熔炉光照区（如 `fo_01_gate`，尺寸 `1x2`）；
* **Stormcrown Canopy（`ca`）**：风暴树冠层（如 `ca_01_boughroad`，尺寸 `2x1`）；
* **The Sleeping Core（`co`）**：沉睡核心终局区域（如纵向长廊 `co_01_lightway`，尺寸 `1x3`）。

每个房间的网格尺寸、出入口连接关系、所需解锁能力（`Rootgrip` / `Ember Dash`）以及收集品（如 `EMBER SHARD 1/4`、可点亮的路灯与巨灯 `GREAT LAMP`）都在这一步被静态固化下来。

### 2. 多模态真值锚定：通过 `fal MCP` 抽卡筛选，锁死 88 份视觉基准与 299 份音频

做 AI 游戏最头疼的问题就是**“资产拼盘感”**——每次单独调文生图接口，出来的像素颗粒粗细、阴影冷暖和角色头身比都不一样。Emberwick 用了一套非常严格的**树状参考图锁定机制（Reference Locking）**来治这个毛病：

1. **单图定调**：人类开发者只提供了一张 `640x360` 分辨率的种子图 `main-ref/PIXELGAME.jpg`（由 fal 平台上的 `Nano Banana 2.1`，即 `google/nano-banana-2.1/edit` 模型生成），确立暖火光与幽暗地穴冷石砖交织的核心质感。
2. **多候选抽卡与淘汰锁定**：Agent 通过接入终端的 **fal MCP**（把 fal.ai 上的图像、视频、音频生成模型暴露为标准 Model Context Protocol 工具，让 Agent 能直接在代码工作流里发请求拿资产），先以种子图为输入，派生出 7 大区域的基准概念图（`r1_mosswake_shaft.png` 到 `r7_core.png`）。每设计一个新角色或新房间，Agent 都会一次生成多张候选图——比如主角设定图一口气生成了 `wick_sheet_a1.png`、`a2`、`b1`、`b2`、`r_b2` 等多个版本，淘汰掉 5 张偏离世界观色调的废稿，只把唯一达标的那张打上 **LOCKED** 标签存入 `refs/locked/` 目录。
3. **只准从锁定池往下派生**：后续生成主角动作集（`wick_poses.png`）、小怪（`enemy_mossback.png`）、Boss（`boss_rootmother.png`）以及具体房间概念图（如 `room_r1_craneyard.png`、`room_r2_heartroot.png`、`room_r3_swimpassage.png`）时，**强制只允许拿 `refs/locked/` 里已经锁定的图片做图生图引导**。最终整个项目一共锁死了 **88 个参考文件**，成为后续所有代码实现和审查智能体比对的“宪法”。
4. **音频响度标准化**：同样通过 `fal MCP` 调用 **ElevenLabs** 系列音频与音乐模型，Agent 批量生成了 **299 个音效与背景音乐文件**（如 `mus_rootway`），并且在脚本里自动跑了响度测量（例如控制在 `-18.1 LUFS`、峰值 `-2.4 dB`），避免切场景时出现背景音乐炸耳或脚步声听不见的低级失误。

### 3. 视频转程序化骨骼：只向视频模型“借运动规律”，绝不打包视频帧

怎么让纯代码画出来的像素小人跑起来自然、斗篷随风摆动，而不是像火柴人一样僵硬平移？提示词里最巧妙的一招就在这里：**用图生视频模型造“动作参考片”，再让代码逆向写出程序化骨骼（Procedural Rig）**。

具体链路分为三步：

* **生成 30fps 参考短片**：Agent 把锁定好的主角静态立绘（`refs/anim/wick/stage.png`）通过 `fal MCP` 喂给阿里的 **Wan 3.0 Prime** 图生视频模型（`alibaba/wan-3.0-prime/image-to-video`），生成裁剪对齐后的 30 帧/秒动作参考视频（如奔跑循环 `refs/anim/wick/run.mp4`）。注意拆解视频里特意标了一句注解：`reference only — never ships`（仅供内部参考，绝不随游戏发布）。
* **逐帧拆解时序与姿态**：Agent 把 `run.mp4` 按帧抽出来逐帧检视，测量躯干前倾角、步幅周期、腾空高度以及提灯摆动的相位差。
* **写成参数化骨骼与实时物理**：接着在 `src/game/player/rig/` 目录下，把这套时序写成纯数学驱动的程序化像素骨骼；同时把主角身上的斗篷、场景里的绳索、摆锤平台和藤蔓全部做成**实时物理模拟（Simulated in code）**，而不是死播预制帧。这样当主角从高处急停、转身冲刺或走过风口时，斗篷和绳索会根据真实速度矢量自然摆动。

### 4. 零雪碧图的 WebGL2 延迟像素引擎：G-Buffer 与 11 道光影渲染管线

为什么原始 Gist 里死活不让用现成固定雪碧图（Fixed Sprites），非逼着 Agent 在 WebGL2 上写一套像素图元引擎？

答案藏在**实时光影交互**里。如果一张石墙或一盏灯笼只是一张把高光画死在上面的 PNG 贴图，那么当主角提着火灯走过去、或者点亮房间里的巨灯（`GREAT LAMP LIT`）时，墙面根本不可能产生正确的受光面变化和投射阴影。

在 Emberwick 的 **55 个模块、22,154 行引擎代码**中，所有物体都是每帧由代码动态拼装出来的像素矩形（例如在 `src/game/props/gameplay.js` 的 `drawFlame` 函数里，直接用 `b.rect(...)` 逐层绘制 `4x7` 的外焰、`2x4` 的焰心和 `2x2` 的高亮内核），并按纵深拆成 **7 个视差图层**：最底层是纯着色器实时计算的动态天空（`sky`），往上依次是远中近三层背景（`bg3`、`bg2`、`bg1`）、主玩法交互层（`play`），以及两层前景遮挡物（`fg`、`fgNear`）。

更硬核的是，这套 2D 像素引擎直接搬来了现代 3D 游戏常用的**延迟渲染（Deferred Rendering）架构**。每一帧画面会先把上述图层提取进一张包含四个通道的 **G-buffer（几何缓冲区，用来把物体的固有颜色、深度和表面朝向先分开存成多张离屏纹理，留给后面的光照阶段统一计算）**：

1. **Colour（Albedo 固有色通道）**：不带任何光影的纯像素本色；
2. **Depth（深度通道）**：区分前后景层级的距离信息；
3. **Surface Direction（Normal 法线通道）**：每个像素块表面朝左、朝右还是朝上，决定侧面火光照过来时哪一边亮；
4. **Occluder（遮光物通道）**：标记哪些实体石块和平台会挡住光线、投下阴影。

拿到这四张缓冲图后，`src/engine/gfx/passes/` 下的 **11 道渲染管线（11 Passes）**按四个阶段依次跑完：

| 管线阶段 | 包含的具体 Render Passes | 实际画面效果 |
| :--- | :--- | :--- |
| **1. Surfaces（表面提取）** | `G-buffer` → `scene extract` | 把全代码绘制的 7 层像素图元写入固有色、深度、法线与遮挡缓冲 |
| **2. Light（实时光影）** | `sun and cast shadows` → `bounce light` → `light shafts` | 实时计算天光与火把投射阴影、环境二次反弹漫射光（Bounce Light）以及洞口丁达尔体积光束 |
| **3. Composition（合成特效）** | `composite` → `effects` → `bloom` | 将光影与固有色合成，叠加水面波纹、灰烬粒子与火光泛光（Bloom） |
| **4. Finish（调色与像素对齐）** | `grade and palette snap` → `interface` → `present` | 做全局色彩分级并**强制吸附回锁定调色板（Palette Snap）**，绘制像素 UI 后输出上屏 |

注意最后一步的 **`palette snap`（调色板吸附）**：很多 WebGL 像素游戏一加柔光和泛光就会变成糊成一团的“伪像素风”（Mixels / 渐变脏色），而这一步在片元着色器末尾把连续渐变的颜色重新量化回受控的色阶里，既保留了实时动态阴影和反弹光，又守住了冷峻利落的像素颗粒感。

与此同时，为了不让写关卡的 Agent 在成千上万个像素坐标里迷路，Agent 真的按提示词要求**自己造了两件趁手的开发工具**：

* **字符网格关卡编译器（ASCII Blockout Compiler）**：房间布局直接用纯文本字符画编写，规定 `1 个字符 = 2×2 瓦片（Tiles）`——`#` 代表实心岩壁，`.` 代表空气，`^` 代表荆棘尖刺，`=` 代表单向跳台，`S`、`O`、`K` 代表机关、灯座与存档点。编译器再结合法线和材质规则，把简陋的字符矩阵自动长成带苔藓边缘、石砖接缝和实时光照的完整房间。
* **自动化可达性验证器（`tools/roomcheck.mjs`）**：这个 Node 脚本直接导入游戏里真实的玩家物理控制器（`import { createPlayer } from "../src/game/player/controller.js"`），在无头环境下按真实重力、跳跃初速度和二段能力模拟推演，算出每个平台能不能跳上去、每个出口能不能走到，从数学上保证 46 个房间绝不会出现“差两像素跳不过去”的死档。

### 5. `ultracode` 多智能体编排：目录所有权隔离、四路专职 Critic 与抗压缩账本

有了设计图和引擎骨架，怎么让一群 AI 同时改两万多行代码而不把仓库改崩？这里用到了近期在 Claude Code 圈子里讨论度极高的 **`ultracode`** 模式。

根据 [Claude Code 官方子智能体文档](https://code.claude.com/docs/en/sub-agents)以及 [AgentsRoom](https://agentsroom.dev/blog/what-is-ultracode-in-claude-code)、[Developers Digest](https://www.developersdigest.tech/blog/claude-code-subagents-vs-agent-teams-vs-workflows) 等技术社区的实测拆解（开源社区也有对标实现 [pi-ultracode](https://pi.dev/packages/pi-ultracode)），`ultracode` 并不是单纯把单个模型的思考预算调高（那是 `ultrathink` 或 `max` 推理档位干的事），而是 Claude Code v2 引入的一套**高并发多智能体动态编排工作流**：它解除了常规子智能体的并发槽位限制（单轮工作流最高可并发拉起 16 个活跃子智能体，单次长任务总调度上限可达上千次），核心机制是**“按文件边界拆分并行构建 + 拉起零上下文偏见的独立审查智能体（Adversarial Critics）做多轮验收”**。

在 Emberwick 的每一轮迭代（Round）中，这套编排被拆成了非常清晰的“六路建造 + 四路挑刺”：

1. **6 类并行 Builder（严格切分目录所有权，互不踩脚）**：
   * `light` 组：只准动 `src/engine/gfx/passes/` 下的着色器与光照管线；
   * `palette` 组：只负责 `src/game/palettes.js` 全局与区域色板；
   * `controller` 组：专攻 `src/game/player/controller.js` 手感与碰撞物理；
   * `rig` 组：专攻 `src/game/player/rig/` 角色程序化骨骼动画；
   * `creatures` 组：负责 `src/game/enemies/` 各类敌人与 Boss 行为树；
   * `levels` 组：负责 `src/game/rooms/mosswake/` 等各区域房间构建。
2. **4 类专职 Critic（独立上下文，只挑刺不写业务代码）**：
   为什么不能让写代码的 Builder 自己顺手检查画面？因为刚写完代码的 Agent 满脑子都是自己的实现逻辑，看截图时极易产生“自我合理化幻觉”。独立拉起的 Critic 没有任何历史包袱，分别死盯四条硬指标：
   * **`STYLE`（视觉风格审查）**：把游戏实时渲染截图和 `refs/locked/` 里的锁定真值图并排比对，打出非常具体的修改单（比如“守住参考图里的铁锈暖调”、“点亮灯笼后整个房间的冷石墙必须明显变暖”）；
   * **`MOTION`（动作审查）**：把引擎跑出来的程序化骨骼帧和 `Wan 3.0 Prime` 的 30fps 视频逐帧核对，揪出滑步或僵硬帧；
   * **`PERFORMANCE`（性能预算审查）**：死卡 **60 fps（单帧预算 16.6ms）** 红线，一旦某道光照 Pass 把帧时间打爆就立刻打回优化；
   * **`PLAY`（可玩性与自动跑图审查）**：调用自动化脚本跑遍每一个房间，检查出生点是否安全（例如揪出“玩家复活点离荆棘丛太近，一复活就掉血”这类关卡硬伤）。
3. **劣化即回滚 + 文件级记忆抗压缩（Compaction）**：
   任何一轮改动如果让某项指标倒退，直接用 Git 回滚掉；同时所有子智能体在每轮结束和触发上下文压缩（Compaction）前后，都必须读写根目录下的 `STATUS.md`、`logs/CHANGELOG.md` 和 `docs/reviews/` 审查归档。哪怕会话跑了十几个小时、上下文窗口洗了好几遍，新拉起的 Agent 读一遍账本就能无缝接上手头的活。

## 三、 这套做法真正做漂亮的地方（Pros）

1. **彻底治好了 AI 游戏的“贴图拼凑感”与光影割裂**：不把 AI 生成的位图直接塞进运行时，而是只拿 AI 图和视频当“设计标尺”，运行时全部走统一的程序化像素图元 + G-buffer 11 道实时光影 + 调色板吸附。这让主角的火光、洞穴的水面反光和 46 个房间的昼夜冷暖完全融在同一个物理规则里。
2. **极致的交付体积与纯静态托管友好度**：因为没有几百兆的 PNG 序列帧动画和纹理解压负担，46 个房间外加 299 段音频压进一个 **11.4 MB 的单文件 `index.html`** 就能直接扔上 GitHub Pages 秒开即玩，非常适合浏览器端分发。
3. **用“自建确定性工具”补上了大模型的空间推理短板**：大模型直接手写几千个平台矩形的 `(x, y, w, h)` 坐标必翻车，但它非常擅长画 `#..===..^` 这样的 ASCII 字符画，也非常擅长写 `roomcheck.mjs` 这种图论可达性校验脚本。让 Agent 先造编译器和校验器、再造内容，成功率直接上了一个台阶。
4. **把主观审美拆成了可回归验证的闭环指标**：`refs/locked/` 管长相，`run.mp4` 管动作，`60fps` 管性能，`roomcheck.mjs` 管通关死锁，四路独立 Critic 配合 `STATUS.md` 账本，让长周期无人值守迭代不会越改越烂。

## 四、 局限性、成本代价与架构边界（Cons & Trade-offs）

把滤镜摘掉看，这套流派也绝非没有代价的银弹，真要搬进自己的项目里，有四个现实门槛必须提前算清楚：

1. **Token 消耗与多模态 API 账单相当可观**：
   开启 `ultracode` 扇出十几个 Builder 与 Critic 多轮拉锯，每一轮还要反复跑多模态视觉截图比对，再加上前期通过 `fal MCP` 抽卡淘汰生成 88 张锁定图、多段 `Wan 3.0 Prime` 动作参考视频和 299 条 ElevenLabs 音频，整套流水线烧掉的大模型推理额度与外部生成 API 费用，远不是普通单会话 Vibe Coding 能比的。
2. **“纯代码画矩形”的美术上限受限于几何复杂度**：
   用 `b.rect(...)` 拼像素块在表现幽暗地穴、石砖遗迹、火苗剪影和小尺寸像素小人（如主角 Wick）时非常讨巧，配合高级光影能四两拨千斤（类似《Rain World》或《Noita》的程序化像素质感）。但如果你的游戏需要**大尺寸高精度角色立绘、繁复的服饰花纹（比如华丽的国风仙侠衣褶或精细面部表情）**，纯靠代码拼矩形就会力不从心，那时依然绕不开骨骼蒙皮（Spine / DragonBones）或受控的精灵图管线（比如统一法线贴图 + 调色板索引映射）。
3. **单文件巨石构建对后续人工精修不够友好**：
   开源出来的 [emberwick-demo](https://github.com/xikhar/emberwick-demo) 部署产物是一个 11.4 MB 的内联单文件 `index.html`，虽然开发态源码分了 55 个模块，但零外部依赖的自研引擎意味着没有现成的可视化关卡编辑器（如 Tiled / LDtk），人类策划想手动进去微调某个 Boss 房的机关节奏，学习成本比通用引擎高得多。
4. **“微操手感（Game Feel）”依然很难靠自动化 Critic 一步到位**：
   `roomcheck.mjs` 能证明“理论上跳得过去”，`PERFORMANCE` Critic 能证明“帧率稳在 60 帧”，但银河恶魔城最吃功夫的**土狼时间（Coyote Time）、输入预缓冲（Input Buffering）、受击顿帧（Hitstop）以及 Boss 战的攻防博弈呼吸感**，自动化脚本很难给出有灵气的审美判断，最终还是得靠人亲自上手试玩调参。

## 五、 横向对比：三种 AI 网页游戏构建路线的工程取舍

为了看清 Emberwick 这套架构所处的位置，可以把它和目前常见的另外两种 AI 做游戏路线放在一起做个直观对照：

| 评估维度 | 路线 A：AI 生图抠图 + 现成引擎拼装 | 路线 B：单 Agent 直出单页脚本（常规 Vibe Coding） | 路线 C：Emberwick 范式（锁真值 + 程序化引擎 + `ultracode` 闭环） |
| :--- | :--- | :--- | :--- |
| **美术与资产管线** | 文生图直出角色/背景 PNG，去背景切雪碧图塞进 Phaser / PixiJS | 直接用 Canvas 2D 画几何图形，或内联少量简单 SVG / Emoji | `fal MCP` 树状抽卡锁死 `refs/locked/` + 视频参考逆向转写程序化像素骨骼 |
| **光影与画面一致性** | **极易割裂**：不同批次贴图边缘、色温和假高光打架，缺乏动态阴影 | **简陋统一**：几何色块干净但缺乏层次感，基本停留在原型玩具水准 | **高度统一**：零固定贴图，靠 G-buffer + 11 道实时光照 + 调色板吸附统管全局 |
| **关卡规模与正确性** | 靠人工在 Tiled 里摆，或让 AI 瞎生成 JSON（容易出现死路） | 通常只有单屏循环或随机无尽生成，很难支撑复杂地图连通 | 先写 `WORLD.md` 锁死 7 区 46 房拓扑，自建字符网格编译器与 `roomcheck.mjs` 验算可达性 |
| **Agent 组织方式** | 人肉充当搬运工，在生图网页、PS 和 IDE 聊天框之间来回复制粘贴 | 单个 Coding Agent 一镜到底，超过两三千行后极易上下文腐化、改东坏西 | `ultracode` 并发分目录 Builder + 四路独立 Critic 对抗验收 + `STATUS.md` 跨压缩持久化 |
| **适用场景与成本** | 适合重立绘/卡牌/视觉小说类 2D 游戏；人力对齐成本高 | 适合 1 小时快速验证玩法原型或迷你街机小游戏；Token 成本极低 | 适合重氛围光影、强物理交互的中大型独立网页游戏；Token 与多模态 API 成本高 |

## 六、 落回我们自己的工程实践：哪些经验最值得直接抄作业？

哪怕我们下一个项目不打算从零手搓原生 WebGL2 引擎（比如继续用 Three.js 做 HD-2D 场景，或者用成熟的轻量渲染层），[@xikhar](https://x.com/xikhar) 在 Emberwick 里趟出来的这几条工程经验也完全可以直接复用：

1. **建一个物理隔离的 `refs/locked/` 目录，没锁定的图不准进下游**：
   不管是做游戏美术还是做复杂前端视觉，只要涉及多模态生成，一定要把“探索抽卡区”和“锁定真值区”拆开。先用小步多候选锁死核心色板与设定图，后续所有生图和 UI 审查一律只认 `refs/locked/` 里的基准文件，这是低成本摁住“AI 随机漂移”最管用的一招。
2. **把 AI 视频模型当成“动作捕捉参考源”，而不是运行时素材**：
   直接把视频模型吐出来的序列帧塞进网页游戏，不仅包体爆炸、抠图边缘脏，而且没法跟游戏物理做实时交互。先用图生视频模型低成本试出满意的运动节奏，再让 Coding Agent 抽帧分析、转写成程序化动画曲线或 Shader 顶点形变（比如衣摆飘动、水面波纹、火焰跳动），既轻巧又能跟帧率和物理完美咬合。
3. **写业务代码前，先逼 Agent 写“DSL 编译器”和“无头校验器”**：
   遇到关卡地图、技能数值表、剧情分支图这类结构化复杂度高的模块，别让大模型直接去搓底层坐标或庞大的配置 JSON。学 Emberwick 的字符网格 + `roomcheck.mjs`，先定一套人眼一眼能看懂的极简文本格式，配一个几秒钟就能跑完确定性校验（连通性、数值死锁、帧率预算）的 CLI 脚本，Agent 自己迭代起来才不会跑偏。
4. **在多 Agent 协作里强制拆分“写代码的人”和“看截图挑刺的人”**：
   无论用 Claude Code 的子智能体/`ultracode`，还是用自建的多 Agent 编排脚本，**千万别让同一个上下文里的 Agent 既当运动员又当裁判员**。按目录切清文件写入边界（防止合并冲突），单独拉起只读不写的专职 Critic 对着截图、帧率和测试脚本挑刺，再把每轮结论沉淀进 `STATUS.md`，这套“对抗验收 + 落盘账本”的组合拳，放到任何中大型软件工程里都同样好使。

## 资料与核验说明

以下是本文所引用的原始素材、代码仓库与技术机制的直接出处，所有链接与数据均以 2026 年 12 月 2 日核对时的公开信息为准：

| 核对项 | 来源依据与边界说明 |
| :--- | :--- |
| **原始构建提示词（Gist）** | [@xikhar 公开的 `metroidvania-prompt.md`](https://gist.github.com/xikhar/4ebdb9a8e5d01f2ada942dedaefcf525)（创建于 2026-12-01）：本文第一节代码块完整收录原文，未做任何字句删改。 |
| **游戏成品与单文件包体** | [Emberwick 在线试玩地址](https://xikhar.github.io/emberwick-demo/) 及公开仓库 [xikhar/emberwick-demo](https://github.com/xikhar/emberwick-demo)（Commit `4bb37e7`，部署产物 `index.html` 体积为 11,440,986 字节，约 11.4 MB）；首发演示见 [@xikhar X 原帖](https://x.com/xikhar/status/2127443467651747840)。 |
| **内部引擎指标与管线细节** | 基于作者 [@xikhar](https://x.com/xikhar) 发布的 3 分 40 秒《How it's made: pixel-metroidvania》制作拆解视频逐帧核对，包括：7 大区域 / 46 个房间（`docs/design/WORLD.md`）、88 个锁定参考文件（`refs/locked/`）、`Nano Banana 2.1` 与 `Alibaba Wan 3.0 Prime` 及 `ElevenLabs`（299 个音频文件）的 `fal MCP` 调用链、55 个模块 / 22,154 行引擎代码、4 通道 G-buffer 与 11 道渲染管线、`tools/roomcheck.mjs` 以及 6 路 Builder + 4 路 Critic 循环。完整开发态源码仓库尚未单独开源，上述内部路径与行数均引自作者官方拆解演示。 |
| **作者前作与模型背景** | 折纸风 3D 浏览器作品 [Papertrails](https://xikhar.github.io/papertrails/)（[X 演示帖](https://x.com/xikhar/status/2122682962647122403)），以及社区案例索引库 [awesome-fable-5.2](https://github.com/fengyiqicoder/awesome-fable-5.2) 与 [awesome-ai-3d-modeling-robotics](https://frank-zy-dou.github.io/awesome-ai-3d-modeling-robotics/)。 |
| **`ultracode` 与子智能体机制** | [Claude Code 官方 Subagents 文档](https://code.claude.com/docs/en/sub-agents)、[AgentsRoom 对 Claude Code ultracode 机制的解析](https://agentsroom.dev/blog/what-is-ultracode-in-claude-code)、[Developers Digest 多智能体工作流对比](https://www.developersdigest.tech/blog/claude-code-subagents-vs-agent-teams-vs-workflows) 及开源社区移植版 [pi-ultracode](https://pi.dev/packages/pi-ultracode)。 |

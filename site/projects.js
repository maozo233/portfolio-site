const MEDIA_BASE = 'https://media.maozo.work';

const sanlitun = {
  id: 'taikoo', number: '01', tags: ['interactive', 'interface'], year: '2023',
  title: '三里屯太古里 · 潮不停流', detailTitle: '三里屯太古里「潮不停流」小程序升级', subtitle: '数字体验重构',
  image: `${MEDIA_BASE}/images/featured-taikoo.jpg`, alt: '太古里超现实数字空间中的建筑与金属材质',
  previewRole: '实时三维体验、界面系统与技术美术',
  description: '围绕「先锋空间感」与「高频商业效率」的平衡，将北京三里屯地标重构为可持续换肤的实时三维资产，并以统一视觉系统贯通微信小程序、100+ 服务界面与线下裸眼 3D 巨幕。',
  role: '视觉主导、移动端界面系统与技术美术 TA；负责实时材质光影、微信 WebGL 包体与性能约束调优、参数化换肤方案及 100+ 小程序组件规范，协同建模与引擎开发团队完成多端落地。',
  scope: '实时数字空间、小程序服务界面、线下裸眼 3D 巨幕视觉',
  workflow: '三维资产导入 → Babylon.js 实时材质与参数化换肤（微信 WebGL 约束） / Unreal Engine 5 巨幕视差校准 → 100+ 小程序组件体系',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/taikoo-scene-hero.jpg`, width: 1972, height: 690, alt: '三里屯银色建筑之间的数字屏幕' },
  sections: [{
    layout: 'scenes', canvas: [986, 595],
    title: '从地标建筑到实时数字空间',
    body: '将地标建筑抽象为银色金属与透明网格结构，在微信 WebGL 包体与性能约束下，通过轻量化资产与环境材质参数化控制，实现日间、灯光节、数字烟火及品牌联名等多主题实时切换。展开菜单时，三维场景退为暗底，由细线列表与高亮状态承接八项核心服务，完成空间体验向工具界面的过渡。',
    caption: '日间、夜间、烟火状态与移动端菜单展开过渡',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/taikoo-scene-day.webp`, box: [43, 250, 181, 320], alt: '日间数字场景与乐高联名主题' },
      { type: 'image', src: `${MEDIA_BASE}/images/taikoo-scene-night.webp`, box: [244, 250, 180, 320], alt: '夜间数字烟火状态' },
      { type: 'image', src: `${MEDIA_BASE}/images/taikoo-scene-show.webp`, box: [444, 250, 181, 320], alt: '灯光节夜间数字场景' },
      {
        type: 'video', loop: true, src: `${MEDIA_BASE}/video/taikoo-menu-loop.mp4`,
        poster: `${MEDIA_BASE}/images/taikoo-scene-phone.webp`, box: [648, 81, 290, 514],
        alt: '三里屯小程序首页与暗色菜单展开循环演示'
      }
    ],
    afterMedia: [{
      type: 'video', src: `${MEDIA_BASE}/video/taikoo-realtime-3d-reel.mp4`,
      poster: `${MEDIA_BASE}/images/taikoo-realtime-3d-poster.jpg`, width: 1920, height: 1080, duration: '00:31',
      caption: '实时三维空间日间、灯光节、数字烟火与品牌联名演示'
    }]
  }, {
    title: '杂志化活动流与报名闭环',
    body: '二级页面不再堆砌三维元素，而是以杂志化大图、大字号日期与黑白黄高对比收束视觉重心，兼顾时尚调性与浏览效率。从活动浏览到选场预约，以黑底选中态与实时余量减少决策成本，形成清晰的报名反馈闭环。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/taikoo-events-flow.jpg`, width: 1268, height: 912,
      caption: '潮不停流活动流、场次选择与提交成功闭环'
    }]
  }, {
    title: '五级会员体系与全场景服务',
    body: '同一套组件与视觉规范贯通 100+ 商业服务界面：头图延续三维空间的碎片斜切语言保持品牌连贯，下方业务区回归克制清晰的网格排版；电子至黑钻五级会员通过独立卡面材质与大字号水印区分层级，同时复用同一套底层结构。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/taikoo-membership-services.jpg`, width: 1268, height: 912,
      caption: '五级会员视觉体系与积分礼遇、停车缴费等高频商业工具'
    }]
  }, {
    layout: 'wide',
    title: '同一套资产延展至线下裸眼 3D 巨幕',
    body: '同一组 Blender 建筑资产分流至双管线落地——轻量端进入 Babylon.js 支撑小程序实时交互，高精度端导入 Unreal Engine 5 适配三里屯户外裸眼 3D 巨幕。依据真实建筑转角与街道视点重新校准镜头透视、视差与尺度，让线上线下形成统一的品牌地标体验。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/taikoo-naked-eye-3d.mp4`,
      poster: `${MEDIA_BASE}/images/taikoo-naked-eye-3d-poster.jpg`, width: 1920, height: 1080, duration: '00:46',
      caption: '三里屯户外裸眼 3D 巨幕实拍'
    }]
  }]
};

const vision = {
  id: 'vision', number: '06', tags: ['motion'], year: '2022',
  title: '青年视觉 VISION - issue 186-187', subtitle: '动态数字封面与生成式三维影像',
  image: `${MEDIA_BASE}/images/featured-vision.jpg`, alt: '青年视觉动态数字封面',
  previewRole: '美术总监与动态艺术视觉',
  description: '围绕《青年视觉》2022 秋合刊「虚实」主题与《太虚之境》数字大片，以《山海经》为意象蓝本，在无固定脚本的实验性共创框架下，统筹动态数字封面与五段递进式视听影像的视觉落地。',
  role: '美术总监与动态视觉合成；负责整体视觉定调、Houdini 外部资产美术指导、Blender 构图打光与材质渲染，以及 AE / TouchDesigner 后期合成。',
  scope: '动态数字封面、五篇章视听推广影像、三维场景渲染与特效合成',
  workflow: 'Houdini（外部 Alembic）→ Blender（构图 / 打光 / 材质渲染）→ TouchDesigner & After Effects（特效与合成）',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/vision-hero.jpg`, width: 1972, height: 690, alt: '青年视觉《太虚之境》素白雾景与悬浮墨块场景' },
  sections: [{
    layout: 'vision-covers', canvas: [1972, 1180],
    title: '从纸媒封面到声音驱动的动态版本',
    body: '将合刊纸媒封面延伸为具备视听反馈的动态数字版本。基于外部 Houdini 导出的程序化三维 Alembic 资产，在 Blender 中重构镜头、光影与金属/流体材质，再通过 TouchDesigner 与 After Effects 结合音频节奏与「虚实」书法笔触，让封面在实拍人物与数字解构之间产生实时张力。',
    caption: '左：红黑人物动态封面（静音循环播放）；右：黑白书法解构版封面',
    media: [{
      type: 'video', loop: true, src: `${MEDIA_BASE}/video/vision-cover-loop.mp4`,
      poster: `${MEDIA_BASE}/images/vision-cover-a.jpg`, box: [266, 134, 684, 912],
      alt: '青年视觉 186-187 红黑人物动态数字封面循环演示'
    }]
  }, {
    layout: 'wide',
    title: '无固定脚本的实验性共创流程',
    body: '《太虚之境》整组影像没有预先写死的分镜脚本——现代舞者的即兴肢体、实拍运镜、递进式电子古乐与三维数字场景，全部在同一个「虚实」概念框架下平行展开、互相激发。后期再依据舞者的真实动势与画面节奏，在 Blender 中重新构图打光，并用 TouchDesigner 与 After Effects 将实拍与程序化三维融为一体。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/vision-showreel.mp4`,
      poster: `${MEDIA_BASE}/images/vision-showreel-poster.jpg`, width: 1920, height: 1080, duration: '00:44',
      caption: '《太虚之境》五篇章精华混剪（点击上方篇章可在当前播放器内切换完整成片）',
      playlist: [
        { label: '精华混剪', src: `${MEDIA_BASE}/video/vision-showreel.mp4`, poster: `${MEDIA_BASE}/images/vision-showreel-poster.jpg`, duration: '00:44' },
        { label: '01 混沌之初', src: `${MEDIA_BASE}/video/vision-ch1-chaos.mp4`, poster: `${MEDIA_BASE}/images/vision-ch1-chaos.jpg`, duration: '01:52' },
        { label: '02 虬结缠绕', src: `${MEDIA_BASE}/video/vision-ch2-tangle.mp4`, poster: `${MEDIA_BASE}/images/vision-ch2-tangle.jpg`, duration: '01:59' },
        { label: '03 巍巍昆仑', src: `${MEDIA_BASE}/video/vision-ch3-kunlun.mp4`, poster: `${MEDIA_BASE}/images/vision-ch3-kunlun-a.jpg`, duration: '01:51' },
        { label: '04 渺渺雾缕', src: `${MEDIA_BASE}/video/vision-ch4-mist.mp4`, poster: `${MEDIA_BASE}/images/vision-ch4-mist-a.jpg`, duration: '02:00' },
        { label: '05 幻花无实', src: `${MEDIA_BASE}/video/vision-ch5-flower.mp4`, poster: `${MEDIA_BASE}/images/vision-ch5-flower-b.jpg`, duration: '02:00' }
      ]
    }]
  }, {
    layout: 'grid',
    title: '混沌之初 · 虬结缠绕 · 巍巍昆仑',
    body: '五段影像以《山海经》为线索控制视觉递增，避免无脚本共创在风格上失控。前三篇以深色与强对比定调：在 Blender 中分别用暗墨流体、暗红分形纤维与多孔山石截面区分篇章材质，同时把控布光与景深，确保三维生长始终围绕实拍舞者的肢体动势展开，而非喧宾夺主。',
    caption: '第一至三篇关键帧：混沌之初、虬结缠绕、巍巍昆仑',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch1-chaos.jpg`, width: 1280, height: 720, alt: '第一篇：混沌之初' },
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch2-tangle.jpg`, width: 1280, height: 720, alt: '第二篇：虬结缠绕' },
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch3-kunlun-a.jpg`, width: 1280, height: 720, alt: '第三篇：巍巍昆仑书法流体' },
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch3-kunlun-b.jpg`, width: 1280, height: 720, alt: '第三篇：巍巍昆仑山石截面' }
    ]
  }, {
    layout: 'grid',
    title: '渺渺雾缕 · 幻花无实',
    body: '后两篇主动收起浓重暗调，转向高调通透的数字化质感：「渺渺雾缕」在 TouchDesigner 与 AE 合成阶段叠加竖向光丝与粒子拖尾，柔化实拍与虚拟空间的边界；「幻花无实」则用半透明蓝紫折射材质承接洋红舞衣，将五段情绪从混沌凝重推向轻盈绽放。',
    caption: '第四至五篇关键帧：渺渺雾缕、幻花无实',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch4-mist-a.jpg`, width: 1280, height: 720, alt: '第四篇：渺渺雾缕光丝' },
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch4-mist-b.jpg`, width: 1280, height: 720, alt: '第四篇：渺渺雾缕消散意象' },
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch5-flower-a.jpg`, width: 1280, height: 720, alt: '第五篇：幻花无实对称幻花' },
      { type: 'image', src: `${MEDIA_BASE}/images/vision-ch5-flower-b.jpg`, width: 1280, height: 720, alt: '第五篇：幻花无实水晶花瓣' }
    ]
  }]
};

const flora = {
  id: 'skps-xian', number: '03', tags: ['motion', 'interactive'], year: '2024',
  title: 'SKP-S 西安 万花灵境 - AI 生成视觉交互实验', subtitle: '生成式影像与商业空间交互装置',
  image: `${MEDIA_BASE}/images/featured-flora.jpg`, alt: '万花灵境多屏影像装置',
  previewRole: 'AI 生成管线与实时交互开发',
  description: '为西安 SKP-S 商业中庭打造多屏 AI 生成式视觉与实时交互装置。以 Midjourney 与 ComfyUI（SVD）构建奢品与花卉的可控生成管线，结合 MediaPipe 距离/手势感应与 TouchDesigner 实时粒子系统，让数字花境与实体植物在零售空间中实时呼应。',
  role: '创意技术与交互技术美术 TA；独立搭建 ComfyUI (SVD) 可控生成管线，负责三屏待机/触发状态机设计、MediaPipe 距离/手势感应与 TouchDesigner 多屏实时粒子系统开发及现场联调。',
  scope: 'AIGC 动态视觉序列、三屏空间交互装置、实时粒子系统与现场影像',
  workflow: 'Midjourney / ComfyUI (SVD) → 超分序列 → MediaPipe（姿态与距离数据）→ TouchDesigner（状态机解耦与多屏实时渲染）',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/flora-hero.jpg`, width: 1972, height: 690, alt: '西安 SKP-S《万花灵境》主视觉与花字穿插横幅' },
  sections: [{
    layout: 'wide',
    title: '三屏空间装置与实景落地',
    body: '在西安 SKP-S 自然采光的花艺中庭内植入三块大尺寸竖屏，让数字花卉与实体植物形成虚实共生的零售展陈。通过区分待机 STANDBY 与触发 ACTIVE 两套动态节奏，兼顾远观时的静谧氛围与观众靠近时的即时视觉爆发。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/flora-main-reel.mp4`,
      poster: `${MEDIA_BASE}/images/flora-reel-poster.jpg`, width: 1920, height: 1080, duration: '00:47',
      caption: '西安 SKP-S《万花灵境》多屏空间实拍与生成/交互管线总览（00:47）'
    }]
  }, {
    layout: 'stage-pair',
    title: 'AIGC 可控生成与待机 / 触发双态设计',
    body: '面对商业零售空间对奢品形态还原度与无缝循环的双重约束，搭建了「Midjourney 风格探索 → ComfyUI + SVD 动态序列生成 → 超分增强」的可控工作流。三块竖屏在无人时维持轻盈呼吸感的待机画面，观众靠近后即时切换至蝴蝶惊起、奢品浮现或暗底发光粒子绽放的激活状态。',
    caption: '左：蝴蝶屏（待机→触发静音循环）；\n右：粒子屏（待机→暗底发光粒子静音循环）',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/flora-screen2-loop.mp4`, poster: `${MEDIA_BASE}/images/flora-screen-active.jpg`, width: 540, height: 960, alt: '万花灵境蝴蝶屏待机到触发静音循环演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/flora-screen-loop.mp4`, poster: `${MEDIA_BASE}/images/flora-screen-particle.jpg`, width: 540, height: 960, alt: '万花灵境粒子屏待机到暗底粒子静音循环演示' }
    ]
  }, {
    layout: 'grid',
    title: 'MediaPipe 距离感应与 TouchDesigner 粒子管线',
    body: '现场通过摄像头与 MediaPipe 实时估算观众距离并追踪身体与手势状态，将空间坐标和动作幅度直接映射至 TouchDesigner 粒子系统的扰动、流速与发散参数。多屏同步输出与交互逻辑在同一套工程中解耦管理，保障商场全天候连续稳定运行。',
    caption: 'ComfyUI SVD 动态生成节点流与 TouchDesigner 多屏实时粒子交互网络',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/flora-pipeline-comfyui.jpg`, width: 1600, height: 900, alt: 'ComfyUI SVD Refiner 动态生成节点流' },
      { type: 'image', src: `${MEDIA_BASE}/images/flora-pipeline-td.jpg`, width: 1600, height: 900, alt: 'TouchDesigner 多屏实时粒子交互网络' }
    ]
  }, {
    layout: 'grid',
    title: '商业中庭三屏现场实拍漫游',
    body: '针对自然采光玻璃中庭的高环境光条件，在现场联调阶段重新校准三块屏幕的对比度与色彩饱和度，将手包、腕表、礼服等奢品视觉自然融入花卉生长序列，使数字画面与实体花境在不同时段的光线下保持协调统一。',
    caption: '上：西安 SKP-S 现场实拍短片（00:13）；下：中庭三屏全景与奢品腕表屏实拍',
    media: [
      { type: 'video', src: `${MEDIA_BASE}/video/flora-onsite-reel.mp4`, poster: `${MEDIA_BASE}/images/flora-onsite-reel-poster.jpg`, width: 1280, height: 720, duration: '00:13', alt: '西安 SKP-S 万花灵境现场实拍短片' },
      { type: 'image', src: `${MEDIA_BASE}/images/flora-photo-atrium.jpg`, width: 1280, height: 853, alt: '西安 SKP-S 中庭花境与三屏装置实拍全景' },
      { type: 'image', src: `${MEDIA_BASE}/images/flora-photo-watch.jpg`, width: 1280, height: 853, alt: '实体紫色花境与腕表 AI 屏幕近景实拍' }
    ]
  }]
};

const harbor = {
  id: 'harbor', number: '04', tags: ['interface', 'motion'], year: '2024',
  title: '独立游戏《港口》：游戏视觉', subtitle: '游戏视觉与界面系统',
  image: `${MEDIA_BASE}/images/featured-harbor.jpg`, alt: '独立游戏《港口》ASCII 故障主视觉与像素标识',
  previewRole: '实时动态视觉与游戏 UI 系统',
  description: '以 1980 年代苏联旧式工业终端与电子元件机器视觉为灵感，为独立恐怖生存游戏《港口 The Harbour》构建统一的视觉语言与「Harbour OS」操作系统界面。结合 TouchDesigner Pixel Sorting 与 ASCII 故障美学完成宣传片与动态主菜单，并将像素字形、模块化窗口与状态反馈贯通至游戏全局 HUD。',
  role: '视觉指导、动态视觉与界面系统设计；负责游戏主视觉、TouchDesigner Pixel Sorting 与 ASCII 故障艺术与官方宣传片、动态主菜单视觉方案及 Harbour OS 模块化 HUD 界面体系，协同游戏开发完成 Unity 实机落地。',
  scope: '游戏宣传片 PV、动态主菜单、复古工业终端 UI 与 HUD 组件系统',
  workflow: 'TouchDesigner（Pixel Sorting & ASCII Art）→ 动态主菜单视觉与宣传片 → Harbour OS 模块化 HUD 与状态机规范（协同 Unity 落地）',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/harbor-hero.jpg`, width: 1972, height: 690, alt: '独立游戏《港口 The Harbour》ASCII 字符故障主视觉横幅' },
  sections: [{
    layout: 'wide',
    title: '《港口》宣传片与故障视觉基调',
    body: '围绕暗调工业与克制压迫的心理恐怖氛围，在 TouchDesigner 中通过像素排序与 ASCII 字符矩阵重构角色剪影，并结合 After Effects 节奏剪辑完成 35 秒宣传片，确立贯穿主视觉与实机画面的 Tech-Noir 基调。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/harbor-pv.mp4`,
      poster: `${MEDIA_BASE}/images/harbor-pv-poster.jpg`, width: 1920, height: 1080, duration: '00:35',
      caption: '独立游戏《港口 The Harbour》官方宣传片（00:35）'
    }]
  }, {
    layout: 'wide-trio',
    title: 'TouchDesigner 动态主菜单与系统启动序列',
    body: '将 TouchDesigner 实时输出的红黑像素排序人影与全屏 ASCII 字符矩阵接入 Unity 主菜单，叠加高对比度像素标识、选中反白条与键位提示，使玩家在进入游戏的瞬间即置身于旧式主机终端；下方并排呈现 CRT 开场片头、动态故障底景与俯视角实机 HUD 运行循环。',
    caption: '上：Unity 实机动态主菜单循环；下左至右：CRT 开场片头、TouchDesigner 动态底景循环、俯视角实机 HUD 循环',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-menu-live.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-1.jpg`, width: 1280, height: 720, alt: '《港口》Unity 实机动态主菜单循环' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-intro-loop.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-2.jpg`, width: 960, height: 540, alt: '《港口》CRT 开场片头循环' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-bg-loop.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-3.jpg`, width: 960, height: 540, alt: 'TouchDesigner 主菜单故障剪影底景循环' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-gameplay-loop.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-4.jpg`, width: 960, height: 540, alt: '俯视角实机 HUD 运行循环' }
    ]
  }, {
    layout: 'grid',
    title: 'Harbour OS 全局 UI 与复古工业终端框架',
    body: '模拟 1980 年代旧式显示器与老旧主机的微观硬件质感，将游戏界面重塑为「GANGKOU OS」操作系统。局内默认维持极简暗色视野与顶部噪音条，按 TAB 即时展开全量遥测说明；暂停菜单与退出确认弹窗采用双层像素线框叠影强化窗口层级。',
    caption: 'GANGKOU OS 核心界面：制作团队终端、局内精简 HUD、TAB 展开全量遥测、键位与 ERROR 确认弹窗',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-credits.jpg`, width: 1600, height: 900, alt: '制作团队终端界面' },
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-hud-clean.jpg`, width: 1600, height: 900, alt: '俯视角实机精简 HUD 界面' },
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-hud-full.jpg`, width: 1600, height: 900, alt: '按 TAB 展开的全量遥测与道具栏说明' },
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-dialog.jpg`, width: 1600, height: 900, alt: '键位控制面板与双层线框 ERROR 确认弹窗' }
    ]
  }, {
    layout: 'wide',
    title: '模块化 HUD 组件矩阵与状态机反馈',
    body: '将生命值 HEALTH、理智 SANITY、噪音 NOISE、资源负重 RESOURCES、黑夜倒计时 THE DARK 与左右手道具栏拆解为独立可复用的状态模块，通过红白高对比警示色与等宽像素字形，在暗黑高压环境中保证关键信息的瞬时可读性。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/harbor-hud-matrix.jpg`, width: 1972, height: 1120,
      caption: 'Harbour OS 模块化 HUD 组件拆解与状态反馈矩阵'
    }]
  }]
};

const skp = {
  id: 'skp', number: '02', category: 'digital', year: '2020',
  title: 'SKP-S 数字互动型录', subtitle: '界面视觉 / 实时数字体验',
  image: `${MEDIA_BASE}/images/skp.jpg`, alt: 'SKP-S 数字型录中的抽象三维雕塑和流动金属形态',
  previewRole: '实时数字体验、界面视觉与技术美术',
  description: '从线下装置与零售空间出发，将服装、流行趋势和现代舞组织成可浏览的数字型录。',
  role: '视觉主导、界面设计与技术美术 TA；负责实时材质光影、交互状态与移动端界面系统，协同建模与引擎开发团队推进多季实时场景落地。',
  scope: '型录界面、导航与切换、三维场景与材质',
  workflow: '线下空间转译 → 实时材质光影与性能调优 TA → 界面系统与型录交互',
  liveUrl: '',
  lead: { type: 'video', src: '' },
  sections: [{
    title: '在场景间浏览型录',
    body: '服装、流行趋势和现代舞分别进入型录的场景叙事。导航与切换让观众在浏览内容时看到不同的材质与空间。',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/skp.jpg`, width: 1800, height: 630, caption: '型录场景' },
      { type: 'image', src: `${MEDIA_BASE}/images/skp-ui.jpg`, width: 1314, height: 855, caption: '界面与导航' }
    ]
  }]
};

const linkcard = {
  id: 'linkcard', number: '02', tags: ['interface'], year: '2023–2024',
  title: '联卡 · AI 数字名片', subtitle: '产品界面 / 模块化视觉系统',
  image: `${MEDIA_BASE}/images/archive-linkcard.jpg`, imagePosition: 'left center', alt: '联卡的模块化数字名片、AI 对话与 PC 端配置台界面',
  previewRole: '移动端 H5 名片与 PC 端配置台界面、前端交互流程梳理与组件规范',
  description: '将品牌信息、社媒入口与 AI 智能体对话整合进免下载模块化数字名片，通过 linkard.me 专属短链替代传统官网、名片与资料的碎片化分发。自 2023.08 至 2024.06 持续演进，围绕移动端 H5 展示/对话与桌面端实时配置台，完成前端交互流程梳理与黑白黄高对比度组件规范体系，服务个人 IP、教育角色及企业品牌认证等多类场景。',
  role: '主导移动端 H5 名片与 PC 端配置台界面设计、前端交互流程梳理及黑白黄模块化组件规范，伴随多轮版本迭代协同研发推进多端落地。',
  scope: '移动端 H5 名片与 AI 对话、PC 端模块化配置台、卡柜主题模板、微动效与组件规范',
  workflow: '2023.08–2024.06 多轮版本迭代 → 信息架构与前端流程梳理 ver2 → Figma 双端界面与组件体系 ver4 → AE 微动效交付与研发验收',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/linkcard-hero.jpg`, width: 1972, height: 690, alt: '联卡 AI 数字名片与智能体配置平台双端总览' },
  sections: [{
    layout: 'stage-pair',
    title: '移动端 H5 名片与多模态 AI 对话',
    body: '围绕访客扫码免下载直达与深度交流两条主线，通过专属短链聚合主客态名片展示、文字/语音 AI 自由对话、唇形驱动智能体互动、社媒聚合页与我的卡包，统一收束进黑/白/亮黄视觉层级；对话区支持快捷触发词、语音播报中断与对话记录回溯，在紧凑竖屏内保持清晰的操作焦点。',
    caption: '左：品牌联卡 3D 互动与社媒聚合页流转\n右：个人数字人名片切入 AI 自由对话与流式回复',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-popmart-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-popmart-poster.jpg`, width: 540, height: 1020, alt: '泡泡玛特品牌联卡 3D 互动与社媒聚合页静音循环演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-chat-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-chat-poster.jpg`, width: 540, height: 1020, alt: '睡了么个人数字人名片与 AI 自由对话流式回复静音循环演示' }
    ]
  }, {
    layout: 'wide',
    title: 'PC 端模块化配置台与实时预览联动',
    body: '桌面端采用「左手机实时预览 + 中间一级模块导航 + 右侧卡片化配置面板」三段式结构；任何修改即时反馈至左侧预览，降低多字段配置的理解和操作成本。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/linkcard-pc-suite.jpg`, width: 1972, height: 1220,
      caption: 'PC 端四大线上工作流：基础资料与实时预览、智能体形象与声音人格、大模型库与触发词、官网品牌展墙'
    }]
  }, {
    layout: 'wide',
    title: '卡柜主题模板、分享卡片与组件体系',
    body: '面向个人 IP、教育角色与企业品牌认证等多卡收藏及展陈场景，拆解出可换肤的 MyShelve 卡柜模板（默认 / 书架 / 电商），并配套竖版黑黄实体感分享海报；同时在 Figma 中沉淀了涵盖顶栏导航、行业标签矩阵、主题开关与提交反馈的黑白黄模块化组件规范。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/linkcard-shelves-system.jpg`, width: 1972, height: 936,
      caption: '左：MyShelve 默认/书架/电商三套主题模板；右：竖版分享卡片海报与黑白黄组件状态规范'
    }]
  }, {
    layout: 'micro-trio',
    title: '品牌微动效与加载反馈',
    body: '从 Linkard 几何图形标提取呼吸与旋转韵律，通过 AE 输出轻量序列交付研发，覆盖页面加载、AI 对话入口脉冲提示与 3D 空间预加载三类高频等待反馈。同时强化品牌形象。',
    caption: '左：页面加载动效；中：AI 自由对话按钮微脉冲；右：3D 空间预加载过渡',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-loading-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-loading-poster.jpg`, width: 640, height: 360, alt: '联卡品牌图形加载微动效' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-chatbtn-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-chatbtn-poster.jpg`, width: 640, height: 360, alt: 'AI 自由对话按钮微动效' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-preload-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-preload-poster.jpg`, width: 640, height: 360, alt: '3D 空间预加载过渡动效' }
    ]
  }]
};

const daqin = {
  id: 'daqin', number: '03', tags: ['visual'], year: '2019',
  title: '大秦小墨 - 国潮文化 IP 视觉系统', subtitle: '品牌识别 / 动态几何 / IP 视觉',
  image: `${MEDIA_BASE}/images/archive-daqin.jpg?v=20261218`, alt: '大秦小墨浅灰白底与 30°/60° 等轴测榫卯线框品牌标识',
  previewRole: '篆书榫卯品牌识别、等轴测动态标识、IP 角色精修与动态传播海报',
  description: '围绕国潮文化 IP「大秦小墨」构建的视觉识别与传播体系。从秦代小篆、古建榫卯与等轴测几何中提炼字形规则，完成涵盖动态标识、字体色彩规范、暗纹应用及《硬核骨汤》泡面番角色与动态海报的跨媒介设计。',
  role: '主导品牌视觉识别系统 VI、等轴测动态标识、IP 角色矢量精修与《硬核骨汤》动态传播海报设计。',
  scope: '品牌标识与制图规范、等轴测动态字形、字体色彩体系、IP 角色定稿与动态海报',
  workflow: '篆书与榫卯灵感推导 → 30°/60° 等轴测网格制图 → 3D 动态字形循环 → 矢量角色精修与 AE 动态海报',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/daqin-hero.jpg`, width: 1972, height: 690, alt: '大秦小墨炭黑与秦红双色品牌主视觉与立体榫卯标识' },
  sections: [{
    layout: 'wide',
    title: '等轴测榫卯动态标识',
    body: '以单根立体几何柱体为起点，通过等轴测投影与榫卯咬合的生长韵律，依次延展出「大、秦、小、墨」四个小篆立体字形并收拢回归循环，赋予传统汉字现代建筑感与动态识别力。',
    media: [{
      type: 'video', loop: true, src: `${MEDIA_BASE}/video/daqin-logo-loop.mp4`,
      poster: `${MEDIA_BASE}/images/daqin-logo-poster.jpg`, width: 1280, height: 720,
      caption: '等轴测榫卯动态标识循环演示：从单柱体依次生长并展开「大、秦、小、墨」立体字形'
    }]
  }, {
    layout: 'wide',
    title: '从篆书榫卯到品牌识别系统 VI',
    body: '将小篆笔势、建筑榫卯结构与 30°/60° 等轴测网格结合，建立严谨的品牌字形制图规范；配套造字工房刻宋与衬线英文字体组合，以及由陶土粉、暖赭、秦红、墨黑与冷灰组成的 6 色 Pantone 品牌色板。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/daqin-vi-system.jpg`, width: 1972, height: 1140,
      caption: '品牌识别基础规范：篆书榫卯灵感推导、等轴测辅助线网格、字体排版与 Pantone 色彩体系'
    }]
  }, {
    layout: 'wide',
    title: '多尺寸徽标、暗纹与印章版式延展',
    body: '面向不同媒介与印刷工艺，衍生出竖排单列线框/实色小尺寸标识、斜向立体字形暗纹，以及结合做旧质感与六边形印章框架的深红/浅灰双色版式，兼顾数字屏幕清晰度与纸质印刷肌理。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/daqin-applications.jpg`, width: 1972, height: 620,
      caption: '左：秦红与炭黑底小尺寸标识及暗纹应用；右：做旧印章与竖排六边形海报版式'
    }]
  }, {
    layout: 'stage-pair',
    title: 'IP 角色定稿与《硬核骨汤》动态海报',
    body: '围绕秦俑 IP 角色「小墨」进行矢量线稿精修与纸质色彩定调，将秦红头巾、墨黑衣甲与赭褐配饰收束进统一品牌色系；并在《硬核骨汤》3 分钟泡面番传播中延展为复古漫画网点风格动态海报，以升腾蒸汽与角色微动强化画面张力。',
    caption: '左：小墨秦俑 IP 角色矢量定稿与色板规范\n右：《大秦小墨 · 硬核骨汤》泡面番静音循环动态海报',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/daqin-character.jpg`, width: 720, height: 1154, alt: '小墨秦俑 IP 角色矢量定稿与色彩规范' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/daqin-poster-loop.mp4`, poster: `${MEDIA_BASE}/images/daqin-poster-poster.jpg`, width: 720, height: 1154, alt: '大秦小墨硬核骨汤泡面番复古网点动态海报静音循环' }
    ]
  }]
};

const ifs = {
  id: 'ifs', number: '05', tags: ['interface'], year: '2022',
  title: '长沙 IFS 国金中心 - 小程序视觉升级', subtitle: '潮流零售全场景交互系统',
  image: `${MEDIA_BASE}/images/featured-ifs.jpg`, alt: '长沙 IFS 国金中心小程序电光紫编辑感界面与公共艺术专题',
  previewRole: '小程序设计系统与 60fps 交互原型',
  description: '为长沙 IFS 国金中心打造的全新微信小程序交互系统。以高对比度电光紫、暖金与深炭黑确立鲜明品牌识别，结合扩展英文字形、非对称大圆角版面切换与滚动联动微交互，将潮流零售、黑卡会员、活动报名、智能停车与公共艺术专题整合为兼具时尚编辑感与高效服务的全场景数字体验。',
  role: '产品界面与交互规范主导；负责 9 大核心业务模块 UI、Style Book 及 ProtoPie 交互原型，以可验证的动效基准协同开发落地。',
  scope: '小程序全局界面（首页、最新活动、优享好物、积分享礼、会员中心、停车缴费等）、设计规范与公共艺术专题页',
  workflow: '信息架构与色彩语义 → 9 大模块组件规范 Style Book → ProtoPie 滚动联动原型交付',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/ifs-hero.jpg?v=20261211`, width: 1972, height: 690, alt: '长沙 IFS 国金中心小程序电光紫主视觉与核心界面一览' },
  sections: [{
    layout: 'stage-pair',
    title: '滚动联动交互与 ProtoPie 原型验证',
    body: '针对高频浏览的活动与卡券场景，使用 ProtoPie 构建真实交互原型向开发交付动效基准：活动页 What\'s On 在滚动时平滑触发大字标题位移、横向卡片轮播与紫色筛选条吸顶；我的券包 MY COUPONS 则通过深色顶栏折叠与白色圆角抽屉上滑，在紧凑屏幕内兼顾品牌张力与列表效率。',
    caption: '左：What\'s On 最新活动大字版式与筛选联动\n右：MY COUPONS 我的券包深色顶栏折叠与抽屉交互',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/ifs-whatson-loop.mp4`, poster: `${MEDIA_BASE}/images/ifs-whatson-poster.jpg`, width: 540, height: 1170, alt: '长沙 IFS What\'s On 最新活动 60fps 滚动联动原型' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/ifs-coupon-loop.mp4`, poster: `${MEDIA_BASE}/images/ifs-coupon-poster.jpg`, width: 540, height: 1170, alt: '长沙 IFS 我的券包 60fps 顶栏折叠与筛选原型' }
    ]
  }, {
    layout: 'wide',
    title: '编辑感首页与全场景服务矩阵',
    body: '打破传统商业地产小程序的宫格堆砌，首页以全屏潮流插画、大字英文标题与电光紫圆角区块串联「优享好物、自助积分与智能停车」等高频商业服务；拍照/扫码自助积分与紫色车牌卡片则通过清晰的信息层级与表单反馈，兼顾品牌辨识度与场内操作效率。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/ifs-services-flow.jpg`, width: 1972, height: 1180,
      caption: '核心服务界面：编辑感首页首屏、PROMOTIONS 优享好物、自助积分与智能停车缴费'
    }]
  }, {
    layout: 'wide',
    title: '「METALOOP」公共艺术计划专题与潮流零售',
    body: '面向 2022 长沙公共艺术计划「METALOOP」，在小程序内延展高饱和荧光绿与三维金属流体主视觉的独立专题页，并以杂志画报式的非对称栏栅串联奢品新品 NEW ARRIVALS；日常商业流则通过品牌商户详情与积分享礼商品页承接深度种草与核销转化。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/ifs-metaloop-retail.jpg`, width: 1972, height: 1180,
      caption: 'METALOOP 公共艺术计划专题主屏、奢品新品画报、品牌商户详情与积分享礼商品页'
    }]
  }, {
    layout: 'wide',
    title: '品牌色彩与组件设计规范 Style Book',
    body: '沉淀覆盖 9 大业务模块的设计系统 Style Book ：以电光紫（#5000FF）、暖金（#C8A546）、90% 炭黑（#1A1A1A）及五级中性灰建立清晰语义层级，统一主次圆角胶囊按钮、多状态筛选选择器与首页竖排标签规范，保障多团队并行开发下的视觉一致性。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/ifs-stylebook.jpg`, width: 1972, height: 1000,
      caption: 'IFS Mini Program Style Book：色彩体系、主次按钮、选择器与标签组件规范'
    }]
  }]
};

const enex = {
  id: 'efeo', number: '02', tags: ['product', 'interface'], year: '2026',
  title: 'ENEX - 《明日方舟：终末地》基质整理规划工具', subtitle: '独立桌面产品与交互系统',
  image: `${MEDIA_BASE}/images/featured-enex.jpg`, alt: 'ENEX 桌面端武器基质整理主界面与酸黄工业视觉系统',
  previewRole: '独立产品架构、UI 系统与 AI 辅助工程（可运行原型）',
  description: '面向《明日方舟：终末地》打造的 Windows 本地优先武器基质盘点、规则整理与刷取规划桌面工具。基于 Python 3.13 与 PySide6 / QML 构建，将金色基质识别、策略实时预览、可控非金色回收与能量淤积点刷取推荐整合进双窗协作体系；当前为可运行原型阶段（持续迭代与实机长流程验收中，代码仓库暂为私有）。',
  role: '独立主导产品架构、信息层级、安全边界定义、Figma 组件系统与交互规范，并通过 AI 辅助工程推进桌面端实现、识别调优与 201 项离线回归测试。',
  scope: '桌面端主窗与右下角悬浮小窗 UI 系统、策略规则与安全分层设计、本地优先客户端原型',
  workflow: 'Figma → Python 3.13 & PySide6 / QML → MaaFramework & OpenCV → SQLite 多账号快照与离线回归测试',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/enex-hero.jpg`, width: 1972, height: 690, alt: 'ENEX 桌面端主窗与右下角悬浮运行小窗双表面总览' },
  sections: [{
    layout: 'wide',
    title: '规则与反馈同屏的实时策略预览',
    body: '主窗将库存比例条与统计数字紧贴在整理规则上方：在「合法基质」与「武器适配」策略之间切换时，「保留与分配」「建议弃用」与「已弃用」数值实时联动预览，先确认影响范围再决定是否对游戏执行标记。全流程硬性约束「永不分解金色基质」与「永不自动卸下已装备基质」，低置信度识别一律保持原状并收入「待复核库」人工定位。',
    media: [{
      type: 'video', loop: true, src: `${MEDIA_BASE}/video/enex-policy-loop.mp4`,
      poster: `${MEDIA_BASE}/images/enex-policy-poster.jpg`, width: 1600, height: 1200,
      caption: '策略切换实时联动演示：切换整理规则后，上方库存比例条与保留 / 建议弃用计数即时更新'
    }]
  }, {
    layout: 'grid-4x3',
    title: '从武器档案到淤积点刷取规划的完整闭环',
    body: '主窗以四段工业导航串联高频作业流：扫描整理页集中管理全量扫描、快速扫描与库存优化；武器与基质页内置 87 把武器档案、词条检索与分页大库存增量渲染；刷取建议页按目标武器缺口与覆盖度自动排序 14 个能量淤积点；偏好设置页通过本地 SQLite 隔离多账号快照与 24 小时页级断点。',
    caption: '桌面主窗四大核心模块：01 扫描整理、02 武器与基质、03 刷取建议、04 偏好设置',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/enex-ops.jpg`, width: 2440, height: 1830, alt: '01 扫描整理主界面与统计比例条' },
      { type: 'image', src: `${MEDIA_BASE}/images/enex-arsenal.jpg`, width: 2440, height: 1830, alt: '02 武器与基质档案及培养目标勾选' },
      { type: 'image', src: `${MEDIA_BASE}/images/enex-farming.jpg`, width: 2440, height: 1830, alt: '03 刷取建议与能量淤积点覆盖排序' },
      { type: 'image', src: `${MEDIA_BASE}/images/enex-prefs.jpg`, width: 2440, height: 1830, alt: '04 偏好设置与多账号档案管理' }
    ]
  }, {
    layout: 'wide',
    title: '右下角悬浮运行小窗三态与本地优先架构',
    body: '实际扫描时贴附于游戏右下角的独立悬浮小窗覆盖「运行中 LIVE HUD」「已暂停」与「3 秒倒计时启动」三态，实时反馈读取进度、三条词条识别置信度与异常提示，并支持 F7 启动与 F8 全局紧急停止。底层由 MaaFramework、OpenCV / NumPy、规则引擎、SQLite 多账号快照与 PySide6 / QML 组成五层本地优先链路，当前 201 项离线回归测试全部通过，多分辨率与长流程实机样本仍在持续扩充中。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/enex-hud-states.jpg`, width: 1972, height: 980,
      caption: '上：游戏右下角悬浮小窗完整三态（运行中 / 已暂停 / 倒计时启动）；下：ENEX 五层本地优先桌面端架构'
    }]
  }, {
    layout: 'wide',
    title: '品牌识别 VI 与 Figma–QML 共享设计令牌系统',
    body: '为 ENEX 独立构建从几何主徽章、App 图标到界面的完整工业视觉识别系统：以纸白 #F2F2EE、黑曜石 #141517 与警示酸黄 #F5FA00 建立极高辨识度的工程工具气质，搭配 Space Grotesk 英文标签、Megrim 几何数字与 Noto Sans SC 中文排版；所有颜色、间距、字号、控件尺寸与 7 档毫秒级动效令牌均在 Figma 变量集 ENEX / Tokens 与主应用 assets/Main.qml 之间保持单一事实来源共享。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/enex-brand-vi.jpg`, width: 1972, height: 1220,
      caption: 'ENEX 主徽章（深/浅双版）、App 图标、Motion Tokens 与 Spec V2.1 共享设计令牌规范'
    }],
    afterMedia: [{
      type: 'image', src: `${MEDIA_BASE}/images/enex-component-matrix.jpg`, width: 2720, height: 2176,
      caption: 'V2 控件状态与交互矩阵：按钮、架构顶栏、规则模式卡、机械开关、词条识别卡与武器索引行'
    }]
  }]
};

export const projects = [
  sanlitun,
  enex,
  flora,
  harbor,
  ifs,
  vision
];

const agypulse = {
  id: 'agypulse', number: '01', tags: ['product', 'interface'], year: '2026',
  title: 'Agy Pulse — Agy Powertools 透明悬浮桌面看板与局域网伴侣', subtitle: '独立开源桌面产品与设计工程',
  image: `${MEDIA_BASE}/images/archive-agypulse.jpg?v=20261222f`, imagePosition: 'left center', alt: 'Agy Pulse 透明悬浮桌面看板与局域网实时监控界面',
  previewRole: 'WebView2 透明悬浮窗、3D 状态球与零依赖局域网扫码伴侣（MIT 开源 v1.0.7）',
  description: '为 Agy Powertools 打造的独立、严格只读桌面悬浮看板与局域网实时伴侣。通过 Windows 10/11 原生透明 WebView2 悬浮窗与零依赖 Node.js 局域网服务，将长任务进度、模型额度与多项目状态抽离至桌面角落与手机/iPad 扫码端，已发布 v1.0.7 便携版并 MIT 开源。',
  role: '独立主导产品定义、信息架构、悬浮交互规则与 Figma 组件库，并通过 AI 辅助工程协作落地 .NET 10 / WebView2 透明宿主与零依赖 Node.js 服务端。',
  scope: '桌面透明悬浮主窗、极简小窗状态、局域网多端 Web 看板与推送提醒',
  workflow: 'Figma 组件库与 Motion 动效验证 → 原生 HTML/CSS/JS（无构建）→ Node.js ESM（只读 SQLite + SSE）& .NET 10 / WebView2',
  liveUrl: 'https://github.com/maozo233/powertools-lan',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/agypulse-hero.jpg`, width: 1972, height: 690, alt: 'Agy Pulse 局域网桌面看板与透明悬浮窗总览' },
  sections: [{
    layout: 'trio-4x3',
    title: '四边磁吸、极简小窗与统一扫过动效',
    body: '针对桌面悬浮窗高频贴边与免打扰需求，设计三套克制的物理与状态过渡：拖近屏幕四边自动磁吸并反向推挤展开，展开前一次性预扩透明画布避免原生宿主掉帧；一键缩入极简置顶小窗后，失焦 2 秒自动收起面板、5 秒柔和置灰同时保持文字清晰；深浅色与中英文切换统一采用 520ms View Transitions 圆形扫过过渡。',
    caption: '左：四边磁吸与透明画布预扩展开；中：极简小窗失焦 2 秒收起与 5 秒磨砂置灰；右：520ms View Transitions 圆形扫过主题切换',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/agypulse-snap-loop.mp4`, poster: `${MEDIA_BASE}/images/agypulse-snap-poster.jpg`, width: 960, height: 720, alt: '四边磁吸贴靠与反向推挤展开演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/agypulse-mini-loop.mp4`, poster: `${MEDIA_BASE}/images/agypulse-mini-poster.jpg`, width: 960, height: 720, alt: '极简小窗自动收起与 5 秒磨砂置灰演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/agypulse-sweep-loop.mp4?v=20261212`, poster: `${MEDIA_BASE}/images/agypulse-sweep-poster.jpg?v=20261212`, width: 960, height: 720, alt: '520ms 圆形扫过明暗主题平滑切换演示' }
    ]
  }, {
    layout: 'wide',
    title: '四大桌面透明悬浮表面与交互状态',
    body: '将高频监控信息收束进四组轻量悬浮表面：主窗集成 128 粒子 3D 状态球、实时步骤进度与顶栏下方全宽推挤 Toast，并把置顶、静音等轻量反馈拆为按钮原位替换提示；项目列表 1:1 同步置顶会话与运行流光；总览页提供 7 天/30 天额度统计与免密扫码接入。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/agypulse-surfaces.jpg`, width: 1972, height: 884,
      caption: '四大核心表面：主悬浮窗与 3D 状态球、极简小窗置灰态、悬浮项目列表与局域网总览页'
    }]
  }, {
    layout: 'wide',
    title: '零依赖局域网多端看板与只读安全边界',
    body: '服务端采用零第三方依赖的 Node.js ESM，以只读模式读取本地状态并通过 SSE 增量推送，绝不修改任何第三方插件数据。桌面浏览器、iPad 横屏与手机竖屏扫码即可免密查看任务进度，并支持 Bark、ntfy 与自定义 Webhook 任务完成推送。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/agypulse-lan.jpg`, width: 1972, height: 1080,
      caption: '局域网多端只读看板：左侧桌面/iPad 横屏视图，右侧手机扫码竖屏伴侣端'
    }]
  }, {
    layout: 'wide',
    title: '三级复用组件库与双通道反馈规范',
    body: '在 Figma 中建立从原子件（Float Button / Task Progress / Quota）、模块变体（Topbar / Push-Down Toast / Active Tasks）到组合卡片的三级复用组件库，并直接映射至原生无构建前端。将高优任务告警（全宽推挤 Toast）与轻量操作反馈（按钮原位替换轻提示）拆为双通道，按顶栏真实内容动态锁定最小宽度，同时覆盖系统托盘菜单、局域网配对弹窗与浅/暗双模更新提示。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/agypulse-components.jpg`, width: 1972, height: 1320,
      caption: 'Agy Pulse 三级组件规范：顶栏与悬浮动作、双通道推挤反馈、任务进度与额度多态原子件、系统托盘与明暗弹窗'
    }]
  }]
};

export const archiveProjects = [
  { ...agypulse, number: '01' },
  { ...linkcard, number: '02' },
  { ...daqin, number: '03' },
  {
    id: 'graphic-selection', number: '04', title: '平面与视觉 - 存档', tags: ['visual'],
    collectionLayout: 'gallery',
    image: `${MEDIA_BASE}/images/archive-graphic.jpg?v=20261222f`,
    detailTitle: '平面与视觉 - 存档 · 5 项', scope: '品牌标识、播客专题视觉与角色插画',
    description: '收录汽水儿播客专题 Banner、罗素《前往幸福之路》与《金瓶梅》播客视觉系统、白日梦行 daydreamwalk 品牌 VI 及 Lazyholder 角色插画共 5 组平面视觉。',
    previewRole: '汽水儿播客专题视觉、白日梦行 VI 与 Lazyholder 角色插画', countUnit: '项',
    works: [
      {
        title: '汽水儿播客 · 专题 Banner', meta: '播客专题横幅与实验字体排版 · 7 组（可横滑）', plateLayout: 'rail', plateRailCols: 2.5, plateRailColsMobile: 1.45, ratio: '1 / 1',
        description: '面向汽水儿播客首页推荐位打造的专题横幅视觉系列，结合不同节目气质实验汉字重构、故障纹理与版式节奏，收录 7 组共 14 条精选横幅。',
        plates: [
          { src: `${MEDIA_BASE}/images/graphic-banner-01.jpg`, caption: '01 ·《下个路口》与《溺在时间海》' },
          { src: `${MEDIA_BASE}/images/graphic-banner-02.jpg`, caption: '02 ·《内娱底线塌陷考》与《左小祖咒》' },
          { src: `${MEDIA_BASE}/images/graphic-banner-03.jpg`, caption: '03 ·《赛博亲密关系》与《MPB 无夜城》' },
          { src: `${MEDIA_BASE}/images/graphic-banner-04.jpg`, caption: '04 ·《打鱼晒网》与《设计人生》' },
          { src: `${MEDIA_BASE}/images/graphic-banner-05.jpg`, caption: '05 ·《差点儿 FM》与《打工人通勤》' },
          { src: `${MEDIA_BASE}/images/graphic-banner-06.jpg`, caption: '06 ·《KITSUNÉ Musique》与《次元魂》' },
          { src: `${MEDIA_BASE}/images/graphic-banner-07.jpg`, caption: '07 ·《三五环 NO.41》与《LOVE DEATH + ROBOTS》' }
        ]
      },
      {
        title: '罗素《前往幸福之路》', meta: '汽水儿播客专题 Banner 与全系列封面 · 16 幅（可横滑）', plateLayout: 'rail', plateRailCols: 3.45, ratio: '1 / 1',
        description: '为汽水儿独家播客有声书系列《前往幸福之路》构建的高饱和橙黑几何视觉体系，以一条贯穿全系列的动态黑色弧线串联站内横幅、原文篇、深度解读与完结篇。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/graphic-russell-banner.jpg`, width: 1920, height: 840, ratio: '16 / 7', caption: '站内横版专题 Banner — 蓝天橙弧宽幅视觉' },
        plates: [
          { src: `${MEDIA_BASE}/images/graphic-russell-01.jpg`, caption: '01 · 专辑主视觉' },
          { src: `${MEDIA_BASE}/images/graphic-russell-02.jpg`, caption: '02 · 第一章 原文' },
          { src: `${MEDIA_BASE}/images/graphic-russell-03.jpg`, caption: '03 · 专题解读' },
          { src: `${MEDIA_BASE}/images/graphic-russell-04.jpg`, caption: '04 · 第二三章 原文' },
          { src: `${MEDIA_BASE}/images/graphic-russell-05.jpg`, caption: '05 · 第二章 解读' },
          { src: `${MEDIA_BASE}/images/graphic-russell-06.jpg`, caption: '06 · 第四五章 原文' },
          { src: `${MEDIA_BASE}/images/graphic-russell-07.jpg`, caption: '07 · 第四五章 解读' },
          { src: `${MEDIA_BASE}/images/graphic-russell-08.jpg`, caption: '08 · 专题原文延展' },
          { src: `${MEDIA_BASE}/images/graphic-russell-09.jpg`, caption: '09 · 专题解读延展' },
          { src: `${MEDIA_BASE}/images/graphic-russell-10.jpg`, caption: '10 · 第十章 原文' },
          { src: `${MEDIA_BASE}/images/graphic-russell-11.jpg`, caption: '11 · 第十章 解读' },
          { src: `${MEDIA_BASE}/images/graphic-russell-12.jpg`, caption: '12 · 第十一二章 原文' },
          { src: `${MEDIA_BASE}/images/graphic-russell-13.jpg`, caption: '13 · 第十一二章 解读' },
          { src: `${MEDIA_BASE}/images/graphic-russell-14.jpg`, caption: '14 · 第十三四章 原文' },
          { src: `${MEDIA_BASE}/images/graphic-russell-15.jpg`, caption: '15 · 第十三四章 解读' },
          { src: `${MEDIA_BASE}/images/graphic-russell-16.jpg`, caption: '16 · 完结篇封面' }
        ]
      },
      {
        title: '《金瓶梅 · 没有神明的地方》', meta: '文艺负薪 × Cheer Studio 播客视觉 · 全 32 幅（可横滑）', plateLayout: 'rail', plateRailCols: 3.45, ratio: '1 / 1',
        description: '以宣纸暖底、手写笔触书名、枯枝红梅与暗黑剪影建立的系列播客视觉，完整延展至站内专题横幅、专辑主视觉及第一季全部 31 期单集封面。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/graphic-jpm-banner.jpg`, width: 1920, height: 840, ratio: '16 / 7', caption: '站内横版专题 Banner — 枯枝红梅与手写书名' },
        plates: [
          { src: `${MEDIA_BASE}/images/graphic-jpm-00.jpg`, caption: '专辑主视觉' },
          ...Array.from({ length: 31 }, (_, i) => {
            const ep = i + 1;
            const num = String(ep).padStart(2, '0');
            return { src: `${MEDIA_BASE}/images/graphic-jpm-${num}.jpg`, caption: `S1E${ep} 单集封面` };
          })
        ]
      },
      {
        title: '白日梦行 daydreamwalk', meta: '品牌标识与 VI 延展 · 2 幅', cols: 2, ratio: '3 / 2',
        description: '提炼「落日浮波」极简意象与定制宋体字形打造的品牌标识，并延展至黑白反色规范、单色图形应用、双面名片与手账腰封等纸品触点。',
        plates: [
          { src: `${MEDIA_BASE}/images/graphic-ddw-identity.jpg`, label: '图 01 · 标志制图规范与黑白反色', caption: '图 01 · 标志标准制图网格、黑白反色与单色图形规范' },
          { src: `${MEDIA_BASE}/images/graphic-ddw-applications.jpg`, label: '图 02 · 纸品名片与手账延展应用', caption: '图 02 · 双面黑白名片、信纸条与布面手账腰封应用' }
        ]
      },
      {
        title: 'Lazyholder 角色插画', meta: '角色设定与造型变体 · 全 9 幅（可横滑）', plateLayout: 'rail', plateRailCols: 3.45, ratio: '1 / 1',
        description: '围绕 Tanuki 狸猫、Fox 狐狸与 Cat 猫咪三组动物角色展开的波普头像插画系列，通过明快平涂色块与差异化服饰道具建立统一的角色辨识度。',
        plates: [
          { src: `${MEDIA_BASE}/images/graphic-lh-07.jpg`, caption: '01 · Tanuki 狸猫' },
          { src: `${MEDIA_BASE}/images/graphic-lh-05.jpg`, caption: '02 · Fox 耳机狐' },
          { src: `${MEDIA_BASE}/images/graphic-lh-06.jpg`, caption: '03 · Fox 造型变体' },
          { src: `${MEDIA_BASE}/images/graphic-lh-08.jpg`, caption: '04 · Fox 暗黑卫衣版' },
          { src: `${MEDIA_BASE}/images/graphic-lh-09.jpg`, caption: '05 · Fox 粉卫衣变体' },
          { src: `${MEDIA_BASE}/images/graphic-lh-01.jpg`, caption: '06 · Cat 橘猫' },
          { src: `${MEDIA_BASE}/images/graphic-lh-02.jpg`, caption: '07 · Cat 水手服灰猫' },
          { src: `${MEDIA_BASE}/images/graphic-lh-03.jpg`, caption: '08 · Cat 蓝底灰猫' },
          { src: `${MEDIA_BASE}/images/graphic-lh-04.jpg`, caption: '09 · Cat 红底黑猫' }
        ]
      }
    ]
  },
  {
    id: 'ui-selection', number: '05', title: '界面设计 - 存档', tags: ['interface'],
    collectionLayout: 'flow',
    image: `${MEDIA_BASE}/images/archive-ui.jpg?v=20261222f`,
    detailTitle: '界面设计 - 存档 · 3 项', scope: '移动端小程序 UI、交互动效与视觉规范',
    description: '收录东安市场 Luxemporium 球鞋抽签、水木百问 AI 伴学机与 ARTPARK 大融城共 3 组移动端界面设计，涵盖限量发售核销、智能硬件伴学与商业空间会员体系。',
    previewRole: '东安市场球鞋抽签、AI 伴学机与 ARTPARK 大融城移动端界面设计', countUnit: '项',
    works: [
      {
        title: '东安市场 · Luxemporium 球鞋抽签', meta: '2022 · 潮流零售 · 限量抽签小程序界面提案',
        description: '面向东安市场 Luxemporium 限量单品发售场景的极简编辑风抽签小程序设计提案，以高对比黑白字形与细线分隔强化稀缺氛围，完整规划尺码选择、签码生成、中签核销与门店后台验证闭环。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/ui-dongan-flow.jpg`, width: 1972, height: 1180, ratio: '5 / 3', caption: '东安市场 Luxemporium — 限量发售页、尺码抽屉、# Signed Up 登记成功与 # Got Em 核销码' },
        extraMedia: {
          cols: 2, ratio: '4 / 3', caption: '补充展示：限时支付确认订单与个人中心订单流，以及消息通知筛选与门店线下核销平台',
          items: [
            { type: 'image', src: `${MEDIA_BASE}/images/ui-dongan-orders.jpg`, width: 1280, height: 960, alt: '东安市场 Luxemporium 限时支付确认订单与个人中心订单列表' },
            { type: 'image', src: `${MEDIA_BASE}/images/ui-dongan-verify.jpg`, width: 1280, height: 960, alt: '东安市场 Luxemporium 消息通知流与门店线下核销平台界面' }
          ]
        }
      },
      {
        title: '水木百问 AI 伴学机', meta: '2024–2025 · 智能硬件 · 伴学移动端小程序 UI',
        description: '为智能学习硬件配套打造的家长端与学伴小程序界面，围绕学龄内容聚合、同步教材分类、课程播放与每日打卡学习计划建立柔和清晰的移动端交互体验。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/ui-banxueji-flow.jpg`, width: 1972, height: 1180, ratio: '5 / 3', caption: '水木百问 AI 伴学机 — 首页内容聚合、同步教材分类、课程详情与每日学习计划核心界面' },
        extraMedia: {
          cols: 2, ratio: '4 / 3', caption: '补充展示：热门搜索与课表排序管理，以及学习计划空态引导与已添加计划态对照',
          items: [
            { type: 'image', src: `${MEDIA_BASE}/images/ui-banxueji-plan.jpg`, width: 1280, height: 960, alt: '水木百问 AI 伴学机热门搜索推荐与课表排序编辑界面' },
            { type: 'image', src: `${MEDIA_BASE}/images/ui-banxueji-family.jpg`, width: 1280, height: 960, alt: '水木百问 AI 伴学机学习计划空态引导与已添加课程计划对照' }
          ]
        }
      },
      {
        title: 'ARTPARK 大融城小程序', meta: '2025 · 北京中关村 · 商业空间小程序 UI 与动效',
        description: '围绕北京中关村 ARTPARK 大融城商业综合体打造的会员小程序界面，提炼四瓣品牌花瓣图形融入香槟金入口卡片、悬浮异形底栏与三档金属虹彩会员卡面，并统筹开屏与页面切换动效。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/ui-artpark-screens.jpg`, width: 1972, height: 1180, ratio: '5 / 3', caption: 'ARTPARK 大融城 — 首页导览、活动内容流与金卡 / 白金卡会员中心核心界面' },
        extraMedia: {
          cols: 2, ratio: '4 / 3', caption: '补充展示：品牌四瓣开屏与页面切换静音循环动效，以及银卡 / 金卡 / 白金卡三档会员卡面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/ui-artpark-motion.mp4`, poster: `${MEDIA_BASE}/images/ui-artpark-motion.jpg`, width: 1280, height: 960, alt: 'ARTPARK 大融城四瓣开屏动画与首页交互跳转双屏循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/ui-artpark-cards.jpg`, width: 1280, height: 960, alt: 'ARTPARK 大融城银卡、金卡与白金卡三档金属虹彩会员卡面特写' }
          ]
        }
      }
    ]
  },
  {
    id: 'app-selection', number: '06', title: 'App 作品 - 存档', tags: ['product', 'interface'],
    collectionLayout: 'flow',
    detailTitle: 'App 作品 - 存档 · 2 项', scope: '独立桌面应用规范、UI 系统与 AI 辅助工程实现',
    description: '收录 AutoTaTa 与 holodori-AutoFish 两个个人独立桌面端工具项目，涵盖从产品定义、Figma 视觉与组件系统、状态机动效到 Python / Qt Quick AI 辅助工程落地的完整闭环。',
    previewRole: 'AutoTaTa 与 holodori-AutoFish：从产品规范、UI 组件系统到 Qt Quick / PySide6 工程实现', countUnit: '项',
    image: `${MEDIA_BASE}/images/archive-app.jpg?v=20261222f`,
    works: [
      {
        title: 'AutoTaTa — 塔塔冒险队桌面自动化伴侣', meta: '2026 · Windows / PySide6 · 产品规范 / 组件系统 / AI 辅助工程 · 0.2.36',
        description: '面向《塔塔冒险队》与 Windows 安卓模拟器设计的独立桌面自动化工具，整合一键上阵、自动钓鱼、寻宝概率求解与漂流大赛四大任务模块。将不确定态与失败态做成正式交互，遇到未知格或异常页面时主动停机交还控制权，并围绕精确枚举与采样回退清晰标注估算边界。',
        lead: {
          type: 'image', src: `${MEDIA_BASE}/images/app-autotata-overview.jpg`, ratio: '16 / 10', width: 1920, height: 1200,
          alt: 'AutoTaTa 主页、一键上阵、寻宝辅助、自动钓鱼与漂流大赛全模块界面错落总览',
          caption: 'AutoTaTa — 任务主页、一键上阵、寻宝辅助、自动钓鱼与漂流大赛全模块界面总览'
        },
        extraMedia: [
          {
            cols: 2, ratio: '4 / 3', caption: '实机交互演示：寻宝辅助 5×5 棋盘标为空地后概率实时重算（左），与漂流大赛奖励优先级横向拖拽排序（右）',
            items: [
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/app-autotata-treasure-demo.mp4`, poster: `${MEDIA_BASE}/images/app-autotata-treasure-demo.jpg`, width: 1200, height: 900, alt: 'AutoTaTa 寻宝 5×5 概率棋盘实时重算实机演示' },
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/app-autotata-rewards-demo.mp4`, poster: `${MEDIA_BASE}/images/app-autotata-rewards-demo.jpg`, width: 1200, height: 900, alt: 'AutoTaTa 漂流大赛奖励优先级拖拽排序实机演示' }
            ]
          },
          {
            cols: 1, ratio: '4 / 3', caption: '设计系统规范：品牌多尺寸文字图标、业务渔具与线性图标集、Chiron GoRound TC 字体层级、12 项绑定色彩变量与核心业务控件',
            items: [
              { type: 'image', src: `${MEDIA_BASE}/images/app-autotata-system.jpg`, width: 1600, height: 1200, alt: 'AutoTaTa 完整设计系统：图标、字体层级、色彩变量与核心业务控件' }
            ]
          }
        ]
      },
      {
        title: 'holodori-AutoFish — hololive Dreams 轻量自动钓鱼助手', meta: '2026 · Windows / Qt Quick · 状态机交互 / 动效规范 · v0.1.0 原型',
        description: '基于 Qt Quick 构建的轻量级桌面自动化伴侣原型，围绕「待机 / 等待咬饵 / 控鱼 / 缺饵暂停」四态流程建立高识别度蓝白卡片视觉语言与呼吸感微动效。运行中自动弱化锁定设备与设置项，通过清晰的状态机反馈降低桌面挂机时的认知负担。',
        lead: {
          type: 'video', loop: true, src: `${MEDIA_BASE}/video/app-holo-flow.mp4?v=20261223h`, poster: `${MEDIA_BASE}/images/app-holo-flow-poster.jpg`, ratio: '16 / 10', width: 1440, height: 900,
          alt: 'holodori-AutoFish 主界面完整四态交互周期循环演示',
          caption: 'holodori-AutoFish — 主界面待机、等待咬饵、控鱼与缺饵暂停四态完整交互周期动态演示'
        },
        extraMedia: {
          cols: 1, ratio: '4 / 3', caption: '补充展示：holodori-AutoFish 共享组件矩阵与核心色彩 Token 规范（操作胶囊 / 开关工具栏 / 品牌标题栏 / 色板）',
          items: [
            { type: 'image', src: `${MEDIA_BASE}/images/app-holo-system.jpg`, width: 1600, height: 1200, alt: 'holodori-AutoFish 共享组件矩阵与核心色彩 Token 规范' }
          ]
        }
      }
    ]
  },
  {
    id: 'skps-series', number: '07', title: '数字体验 - 存档', tags: ['interactive', 'interface'],
    collectionLayout: 'flow',
    detailTitle: '数字体验 - 存档 · 5 项', scope: '实时体验视觉、界面系统、技术美术 TA',
    previewRole: 'SKP-S 多季实时数字体验与 Nike AF1 Hotel（视觉、界面与技术美术，基于 Babylon.js / WebGL 协同落地）', countUnit: '项',
    image: `${MEDIA_BASE}/images/archive-digital.jpg`,
    works: [
      {
        title: 'Chaos On Mars', meta: '2020 · SKP-S 秋冬 · Maya / Babylon.js / WebGL / GLSL',
        description: '以 SKP-S 线下装置与商业空间为视觉基底，携手陶身体剧场完成三维人物扫描与现代舞动捕，在 WebGL 实时空间中呈现 5 幕流行趋势雕塑场景，并以杂志化移动端界面串联单品导览。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-chaos-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-chaos-poster.jpg`, duration: '01:09', caption: 'Chaos On Mars — 5 幕流行趋势雕塑空间、陶身体剧场动捕与移动端杂志化 Lookbook 演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '补充展示：5 幕流行趋势实时材质轮流动态循环，与实机场景、Credits 及商品浮层三屏手机界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-chaos-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-chaos-scene.jpg`, width: 960, height: 540, alt: 'Chaos On Mars 5 幕流行趋势实时材质动态循环场景' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-chaos-ui.jpg`, width: 1920, height: 1080, alt: 'Chaos On Mars 实机场景、Credits 与商品浮层移动端三屏界面' }
          ]
        }
      },
      {
        title: 'Voices on Mars', meta: '2021 · SKP-S 春夏 · Babylon.js / Draco glTF / Howler.js',
        description: '以音乐节奏作为视觉内容的时间轴，融合数字拼贴、三维人物扫描与动态材质构建多段落交互 MV，并在后台换装界面中实现服饰切换与 MV 角色状态无缝延续。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-voices-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-voices-poster.jpg`, duration: '02:43', caption: 'Voices on Mars — 声画同步实时交互 MV 与全部 6 幕空间转场演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '补充展示：实时 WebGL 交互 MV 动态循环，与 Backstage 2 女 2 男实机四屏换装界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-voices-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-voices-scene.jpg`, width: 960, height: 540, alt: 'Voices on Mars 实时 WebGL 交互 MV 动态循环场景' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-voices-ui.jpg`, width: 1920, height: 1080, alt: 'Voices on Mars Backstage 2 女 2 男实机换装四屏界面' }
          ]
        }
      },
      {
        title: '2022 SKP-S 秋上新', meta: '2022 · 无界之界 · Blender / Babylon.js / MoveNet AR',
        description: '围绕“无界之界 / Welcome to Post Reality”主题构建深色有机数字植物雕塑空间，基于 Babylon.js KTX2/Draco 与 TensorFlow.js MoveNet 实现移动端三维虚拟服装 360° 浏览、新品导览与人体姿态 AR 试穿。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-2022-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-2022-lead.jpg`, duration: '00:15', caption: '2022 SKP-S 秋上新 — 无界之界有机数字植物雕塑与虚拟服装动态主视觉' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '补充展示：Babylon.js 横屏三维植物雕塑实时动态循环，与入口、Lookbook 及单品三屏实机界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-2022-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-2022-scene.jpg`, width: 960, height: 540, alt: '2022 SKP-S 秋上新 Babylon.js 横屏三维植物雕塑实时动态循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-2022-ui.jpg`, width: 1920, height: 1080, alt: '2022 SKP-S 秋上新入口、Lookbook 与品牌单品三屏实机界面' }
          ]
        }
      },
      {
        title: '2023 SKP-S 秋冬上新', meta: '2023 · 银裳梦之境 · Babylon.js / CLO 3D / WebGL',
        description: '以极简清水混凝土曲面穹顶与银色极地氛围构建线上漫游空间，结合 CLO 3D 数字服装模拟与 Babylon.js 实时多镜头切换，串联自由漫游、动态走秀型录与单品导览。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-2023-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-2023-poster.jpg`, duration: '00:25', caption: '2023 SKP-S 秋冬上新 — 清水混凝土穹顶漫游、走秀模特与 3D 型录 Credit 浮层及双舞者实机演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '补充展示：实时舞者动态循环，与首页、自由漫游及模特型录三屏实机界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-2023-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-2023-scene.jpg`, width: 960, height: 540, alt: '2023 SKP-S 秋冬上新实时舞者动态循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-2023-ui.jpg`, width: 1920, height: 1080, alt: '2023 SKP-S 秋冬上新首页、自由漫游与模特型录三屏实机界面' }
          ]
        }
      },
      {
        title: 'Nike AF1 Hotel', meta: '2022 · Air Force 1 40 周年 · Babylon.js / Draco / KTX2',
        description: '围绕 Air Force 1 四十周年打造的线上多房间实时交互空间，串联解构球鞋前厅、3 组全球联名（Drake NOCTA / Billie Eilish / AMBUSH）与 6 组大中华区创意单元共 9 座主题空间，统一移动端 WebGL 性能预算与多元交互机制。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-nike-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-nike-poster.jpg`, duration: '01:50', caption: 'Nike AF1 Hotel — 解构球鞋前厅与 9 座全球联名及创意单元主题空间完整体验演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '补充展示：实机运行中的 PRONOUNCE 珀琅汐与 Her Room 交互空间实时运镜循环',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-nike-pronounce-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-nike-room1.jpg`, width: 960, height: 540, alt: 'Nike AF1 Hotel PRONOUNCE 珀琅汐交互空间实机动态循环' },
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-nike-herroom-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-nike-room2.jpg`, width: 960, height: 540, alt: 'Nike AF1 Hotel Her Room 交互空间实机动态循环' }
          ]
        }
      }
    ]
  },
  {
    id: 'live-selection', number: '08', title: '现场视觉 - 存档', tags: ['motion'],
    collectionLayout: 'flow',
    detailTitle: '现场视觉 - 存档 · 5 组', scope: '舞台动态视觉、实时生成影像、超宽主屏母版',
    description: '收录 751 国际设计节开幕大秀、北服 SeeYou 与 YDY 联合展演、濮院时装周（2024 / 2025）共 5 场大型舞台现场视觉，涵盖超宽异形 LED 主屏母版、TouchDesigner 实时生成影像与空间落地实拍。',
    previewRole: '751 开幕大秀、北服 SeeYou / YDY 与濮院时装周（2024 / 2025）舞台视觉', countUnit: '组',
    image: `${MEDIA_BASE}/images/archive-live.jpg`,
    works: [
      {
        title: '751 国际设计节开幕大秀', meta: '2021 · 751 设计之夜 · TouchDesigner / 3072×896 主屏',
        description: '在 751 工业园区户外夜场空间构建三联巨型竖屏视觉系统，围绕 6 组设计师品牌定制高饱和抽象生成式大屏内容，联动现场乐队与现代舞演出完成开幕大秀视觉呈现。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-751-reel.mp4`, poster: `${MEDIA_BASE}/images/live-751-poster.jpg`, duration: '01:15', caption: '751 国际设计节开幕大秀 — 户外工业空间三联竖屏与设计之夜现场实拍' },
        extraMedia: [
          {
            cols: 1, ratio: '24 / 7', caption: '主屏原始视觉母版：3072×896 超宽 TouchDesigner 实时大屏 6 品牌篇章循环（UooYaa / BronzeLucia / ParticleFever / Donsee10 / Shadowvoxel / Damowang）',
            items: [
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-751-td-wide.mp4`, poster: `${MEDIA_BASE}/images/live-751-td-wide.jpg`, width: 1200, height: 350, alt: '751 国际设计节 3072×896 超宽 TouchDesigner 主屏原始视觉母版循环' }
            ]
          },
          {
            cols: 2, ratio: '16 / 9', caption: '补充展示：TouchDesigner 实时节点工程结构，与开幕大秀现场舞台摄影',
            items: [
              { type: 'image', src: `${MEDIA_BASE}/images/live-751-td.jpg`, width: 1280, height: 720, alt: '751 国际设计节 TouchDesigner 实时节点工程结构图' },
              { type: 'image', src: `${MEDIA_BASE}/images/live-751-stage.jpg`, width: 1280, height: 720, alt: '751 国际设计节开幕大秀现场舞台摄影' }
            ]
          }
        ]
      },
      {
        title: '北服联合展演 · See You In Another Galaxy', meta: '2021 · 北京服装学院 · TouchDesigner / 2096×1048 主屏',
        description: '为北京服装学院优秀设计师联合展演打造全流程秀场动态视觉，结合实时机位投影、高对比光束矩阵与 6 幕 TouchDesigner 2:1 宽幅生成式大屏，统筹现场乐队与走秀节奏。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-bift-reel.mp4`, poster: `${MEDIA_BASE}/images/live-bift-poster.jpg`, duration: '02:13', caption: 'See You In Another Galaxy — 秀场灯光矩阵、实时大屏与乐队联合展演实拍' },
        extraMedia: [
          {
            cols: 1, ratio: '2 / 1', caption: '主屏原始视觉母版：2096×1048 宽幅 TouchDesigner 实时大屏 6 幕循环（GALAXY sc01–06）',
            items: [
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-seeyou-td-wide.mp4`, poster: `${MEDIA_BASE}/images/live-seeyou-td-wide.jpg`, width: 1200, height: 600, alt: 'See You In Another Galaxy 2096×1048 宽幅 TouchDesigner 主屏原始视觉母版循环' }
            ]
          },
          {
            cols: 2, ratio: '16 / 9', caption: '补充展示：TouchDesigner 实时节点工程结构，与秀场高光舞台摄影',
            items: [
              { type: 'image', src: `${MEDIA_BASE}/images/live-bift-td.jpg`, width: 1280, height: 720, alt: 'See You In Another Galaxy TouchDesigner 实时节点工程结构图' },
              { type: 'image', src: `${MEDIA_BASE}/images/live-bift-stage.jpg`, width: 1280, height: 720, alt: 'See You In Another Galaxy 高光舞台摄影' }
            ]
          }
        ]
      },
      {
        title: '北服联合展演 · YDY', meta: '2021 · 北京服装学院 · TouchDesigner / 3072×854 主屏',
        description: '面向北服 YDY 设计师联合展演构建 3.6:1 超宽幅 LED 视觉母版，为 LALABOBO、URAMON、Luckycarp、Cicho、Maison、MackZheng 等多组品牌定制差异化动态视觉与纯白 T 台光影对照。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-ydy-reel.mp4`, poster: `${MEDIA_BASE}/images/live-ydy-poster.jpg`, duration: '01:15', caption: '北服联合展演 YDY — 超宽幅主屏视觉与纯白 T 台现场实拍' },
        extraMedia: [
          {
            cols: 1, ratio: '36 / 10', caption: '主屏原始视觉母版：3072×854 超宽 TouchDesigner 实时大屏 6 品牌篇章循环（LALABOBO / URAMON / Luckycarp / Cicho / Maison / MackZheng）',
            items: [
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-ydy-td-wide.mp4`, poster: `${MEDIA_BASE}/images/live-ydy-td-wide.jpg`, width: 1260, height: 350, alt: '北服 YDY 3072×854 超宽 TouchDesigner 主屏原始视觉母版循环' }
            ]
          },
          {
            cols: 2, ratio: '16 / 9', caption: '补充展示：TouchDesigner 实时节点工程结构，与现场高光舞台摄影',
            items: [
              { type: 'image', src: `${MEDIA_BASE}/images/live-ydy-stage-loop.jpg`, width: 1280, height: 720, alt: '北服 YDY TouchDesigner 实时节点工程结构图' },
              { type: 'image', src: `${MEDIA_BASE}/images/live-ydy-stage.jpg`, width: 1280, height: 720, alt: '北服 YDY 现场高光舞台摄影' }
            ]
          }
        ]
      },
      {
        title: '濮院时装周 2024《新生》开幕秀', meta: '2024 · 濮院时尚古镇 · 虚实双相开幕秀',
        description: '以古镇木构廊柱与夜间水域空间为舞台基底，打造多竖屏数字人影与实时生成视觉，结合现场电子音乐与现代舞演出，在传统建筑尺度中建立虚实交织的先锋视听场域。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-puyuan-reel.mp4`, poster: `${MEDIA_BASE}/images/live-puyuan-poster.jpg`, duration: '01:55', caption: '濮院时装周 2024 — 《新生》虚实双相开幕秀现场实拍' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '补充展示：古建廊柱多竖屏实时动态循环，与 2024 开幕秀现场摄影',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-puyuan2024-loop.mp4`, poster: `${MEDIA_BASE}/images/live-puyuan2024-loop.jpg`, width: 960, height: 540, alt: '濮院时装周 2024 古建廊柱多竖屏动态高光循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/live-puyuan-stage1.jpg`, width: 1280, height: 720, alt: '濮院时装周 2024 古建廊柱与开幕秀现场摄影' }
          ]
        }
      },
      {
        title: '濮院时装周 2025 秀场视觉', meta: '2025 · 濮院时尚古镇 · 爵士身体音乐剧场 / 户外环幕',
        description: '延续濮院古镇夜间秀场视觉体系，面向 2025 Mr.Miss × 密扇 × 北京现代舞团爵士身体音乐剧场及户外环幕大秀设计多层次超宽视觉内容，联动舞台灯光与多视角秀场调度。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-puyuan2025-reel.mp4`, poster: `${MEDIA_BASE}/images/live-puyuan2025-poster.jpg`, duration: '01:37', caption: '濮院时装周 2025 — Mr.Miss × 密扇 × 北京现代舞团爵士身体音乐剧场现场实拍' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '补充展示：TouchDesigner 实时音频分析与多屏分控节点录屏，与 2025 舞台全景摄影',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-puyuan2025-loop.mp4`, poster: `${MEDIA_BASE}/images/live-puyuan2025-loop.jpg`, width: 960, height: 540, alt: '濮院时装周 2025 TouchDesigner 多屏分控节点工程录屏循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/live-puyuan-stage2.jpg`, width: 1280, height: 720, alt: '濮院时装周 2025 户外冷蓝环幕与舞台全景摄影' }
          ]
        }
      }
    ]
  },
  {
    id: 'generative-experiments', number: '09', title: '生成式与动态实验 - 存档', tags: ['motion', 'experiment'],
    hidden: true,
    collectionLayout: 'flow',
    detailTitle: '生成式与动态实验 - 存档 · 3 项', scope: '实时生成视觉、AI 工作流与动态实验',
    description: '收录 TouchDesigner 实时图形、AI 生成影像与独立动态实验片段，持续整理中。',
    previewRole: 'TouchDesigner 实时图形、AI 生成影像与独立动态实验片段', countUnit: '项',
    works: [
      {
        title: 'TouchDesigner 实时图形实验', meta: '实时视觉 · 生成式节点与交互原型',
        description: '围绕音频响应、粒子场与实时光影着色器展开的 TouchDesigner 实验片段。',
        lead: { type: 'video', src: '', poster: '', label: '16:9 实时生成实验视频（待补充）', caption: 'TouchDesigner — 实时生成图形与参数响应片段' }
      },
      {
        title: 'AI 生成影像与工作流实验', meta: '生成式视觉 · ComfyUI / 风格迁移实验',
        description: '探索可控生成管线与材质动态演化的 AI 视觉实验记录。',
        lead: { type: 'video', src: '', poster: '', label: '16:9 AI 生成影像实验（待补充）', caption: 'AI 工作流 — 可控生成影像与动态演化片段' }
      },
      {
        title: '动态图形与字体实验', meta: '动态设计 · 节奏与形态探索',
        description: '独立动态海报、字形动效与短片转场测试片段。',
        lead: { type: 'video', src: '', poster: '', label: '16:9 动态图形实验（待补充）', caption: '动态图形 — 字体动态与节奏实验片段' }
      }
    ]
  }
];

// Draft content only. These entries demonstrate the archive layout, not completed client work.
const draftProjects = [
  {
    id: 'placeholder-brand', number: '05', title: '品牌视觉项目', category: 'visual', kind: 'brand',
    previewRole: '建立品牌识别规范，延展海报与传播物料',
    scope: '标识与规范 / 主视觉 / 应用延展',
    idea: '先展示完整品牌画面，再用结构、色彩与版式规则解释视觉体系，最后呈现不同触点中的应用。'
  },
  {
    id: 'placeholder-ui', number: '06', title: '界面设计项目', category: 'digital', kind: 'ui',
    previewRole: '梳理关键界面，补全组件与交互状态',
    scope: '页面结构 / 核心界面 / 组件与状态',
    idea: '以核心任务串联页面，用少量关键界面说明信息层级和视觉规则，再展示组件、响应适配与开发落地细节。'
  },
  {
    id: 'placeholder-motion', number: '07', title: '动态视觉项目', category: 'motion', kind: 'motion',
    previewRole: '设计动态视觉，制作短片段并调整关键帧',
    works: [{
      title: '动态短片示例',
      description: '以短片和关键帧展示画面节奏与转场。',
      scope: '动态片段 / 关键帧 / 视觉规则',
      idea: '首屏播放一段短片，下面放关键帧与节奏拆解；用简短说明交代你的职责及制作协作方式。'
    }]
  },
  {
    id: 'placeholder-digital', number: '08', title: '数字体验项目', category: 'digital', kind: 'digital',
    previewRole: '设计数字场景与交互视觉，整理跨媒介呈现',
    scope: '体验场景 / 交互路径 / 跨媒介效果',
    idea: '先让访客看见最终体验，再用场景关系和交互片段补充设计逻辑，呈现界面、动态与空间如何配合。'
  },
  {
    id: 'placeholder-experiment', number: '09', title: '个人实验', category: null, kind: 'experiment',
    previewRole: '搭建生成式视觉原型，测试参数和交互反馈',
    scope: '可运行小样 / 参数与结果 / 简短记录',
    idea: '以可操作小样或演示视频为主，说明探索目标、可调参数和观察；作为视觉与UI主线的补充。'
  },
  {
    id: 'placeholder-archive', number: '10', title: '其他作品选集', category: null, kind: 'archive',
    previewRole: '制作海报与视觉片段，整理独立设计练习',
    works: [{
      title: '海报示例',
      description: '从完整海报到局部细节，展示构图与字形。',
      scope: '精选图像 / 单图说明 / 分类索引',
      idea: '用简洁画廊收纳不需要完整案例叙事的作品，每件保留名称、类型和个人职责，避免拉长首页。'
    }]
  }
].map(project => {
  function draftDetail(work) {
    return {
      description: '版式示例 · ' + work.scope,
      role: '待补充',
      lead: { type: ['motion', 'digital', 'experiment'].includes(project.kind) ? 'video' : 'image', src: '' },
      sections: [{
        title: '设计与呈现', body: work.idea,
        media: [{ type: 'image', src: '' }, { type: 'image', src: '' }]
      }],
      ...work
    };
  }
  return project.works
    ? { ...project, placeholder: true, works: project.works.map(draftDetail) }
    : { ...draftDetail(project), placeholder: true };
});

// Keep previously shared detail URLs accessible.
export const previousProjects = [skp, ...draftProjects];

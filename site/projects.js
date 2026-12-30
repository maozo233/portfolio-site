const MEDIA_BASE = 'https://media.maozo.work';

const sanlitun = {
  id: 'taikoo', number: '01', tags: ['interactive', 'interface'], year: '2023',
  title: '三里屯太古里 · 潮不停流', detailTitle: '三里屯太古里 · 潮不停流', subtitle: '数字品牌重塑与实时三维体验',
  image: `${MEDIA_BASE}/images/featured-taikoo.jpg`, alt: '太古里超现实数字空间中的建筑与金属材质',
  previewRole: '视觉主导 · 移动端界面设计 · 技术美术 TA',
  description: '将三里屯太古里的地标建筑转译为可随活动主题变化的实时三维场景。同一套建筑模型延展到微信小程序和户外裸眼 3D 巨幕，建筑的斜切轮廓也成为移动端界面的识别元素。',
  role: '视觉主导 · 移动端界面设计 · 技术美术 TA',
  scope: '实时三维场景 · 小程序服务页面 · 户外裸眼 3D 影像',
  workflow: 'Blender · Babylon.js · Unreal Engine 5 · Sketch',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/taikoo-scene-hero.jpg`, width: 1972, height: 690, alt: '三里屯银色建筑之间的数字屏幕' },
  sections: [{
    layout: 'scenes', canvas: [986, 595],
    title: '从建筑轮廓到实时场景',
    body: '以银色金属和透明网格重构建筑轮廓。为适应微信端 WebGL 的性能限制，精简模型并将材质参数化，让日间、灯光节、数字烟火和品牌联名场景共用一套建筑模型。',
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
    title: '五级会员卡与日常服务',
    body: '五个会员等级共用同一卡面结构，以材质和水印区分。积分、礼遇与停车缴费等页面在顶部保留建筑的斜切轮廓，下方用统一网格组织信息和操作。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/taikoo-membership-services.jpg`, width: 1268, height: 912,
      caption: '五级会员视觉体系与积分礼遇、停车缴费等高频商业工具'
    }]
  }, {
    title: '从活动浏览到场次预约',
    body: '活动列表以大幅图片和醒目的日期编排内容。进入预约页后，黑底突出当前选中的场次，剩余名额与场次并列展示，方便用户在提交前核对。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/taikoo-events-flow.jpg`, width: 1268, height: 912,
      caption: '活动列表、场次选择与报名成功页'
    }]
  }, {
    layout: 'wide',
    title: '同一组模型，两种观看距离',
    body: '小程序使用轻量模型，在 Babylon.js 中实时渲染。户外巨幕保留高精度模型，在 Unreal Engine 5 中以街道上的实际观看位置为基准，校准透视与视差。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/taikoo-naked-eye-3d.mp4`,
      poster: `${MEDIA_BASE}/images/taikoo-naked-eye-3d-poster.jpg`, width: 1920, height: 1080, duration: '00:46',
      caption: '三里屯户外裸眼 3D 巨幕实拍'
    }]
  }]
};

const vision = {
  id: 'vision', number: '04', tags: ['motion'], year: '2022',
  title: '青年视觉 VISION · 186–187', subtitle: '动态数字封面与生成式三维影像',
  image: `${MEDIA_BASE}/images/featured-vision.jpg`, alt: '青年视觉动态数字封面',
  previewRole: '美术总监 · 三维构图与渲染 · 动态合成',
  description: '为《青年视觉》2022 秋季合刊「虚实」担任美术总监，统筹动态封面与五段影像《太虚之境》。以《山海经》中的意象为线索，让舞者的即兴动作决定三维场景的构图与节奏。',
  role: '美术总监 · 三维构图与渲染 · 动态合成',
  scope: '动态数字封面 · 五段视听影像 · 实拍与三维合成',
  workflow: 'Houdini · Blender · TouchDesigner · After Effects',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/vision-hero.jpg`, width: 1972, height: 690, alt: '青年视觉《太虚之境》素白雾景与悬浮墨块场景' },
  sections: [{
    layout: 'vision-covers', canvas: [1972, 1180],
    title: '让封面随声音变化',
    body: '以协作方提供的 Houdini 动画资产为基础，在 Blender 中重新设置镜头和材质。书法笔触与人物轮廓随声音节奏聚合、错开，形成红黑人像与黑白书法两个动态版本。',
    caption: '红黑人像动态封面（静音循环）与黑白书法解构版封面',
    media: [{
      type: 'video', loop: true, src: `${MEDIA_BASE}/video/vision-cover-loop.mp4`,
      poster: `${MEDIA_BASE}/images/vision-cover-a.jpg`, box: [266, 134, 684, 912],
      alt: '青年视觉 186-187 红黑人物动态数字封面循环演示'
    }]
  }, {
    layout: 'wide',
    title: '从舞者的动作确定分镜',
    body: '拍摄前没有固定分镜。舞者即兴表演，摄影机跟随身体移动。后期依据实拍中的动作走向重新安排三维场景的构图、光位与景深。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/vision-showreel.mp4`,
      poster: `${MEDIA_BASE}/images/vision-showreel-poster.jpg`, width: 1920, height: 1080, duration: '00:44',
      caption: '《太虚之境》五篇混剪，点击上方篇名可切换完整影像',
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
    body: '前三篇从暗墨流体、暗红纤维过渡到多孔山石。深色背景和强烈明暗对比保留舞者的轮廓，三维形体的生长节奏随舞者动作变化。',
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
    body: '《渺渺雾缕》用竖向光丝和粒子拖尾逐渐淡化身体边界。《幻花无实》以半透明的蓝紫色折射映衬洋红舞衣，让画面从浓重的暗色转向轻盈、通透。',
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
  id: 'skps-xian', number: '05', tags: ['motion', 'interactive'], year: '2024',
  title: 'SKP-S 西安 · 万花灵境', subtitle: '生成式影像与商业空间交互装置',
  image: `${MEDIA_BASE}/images/featured-flora.jpg`, alt: '万花灵境多屏影像装置',
  previewRole: '生成式影像制作 · 实时交互 · 现场调试',
  description: '在西安 SKP-S 中庭的实体花境中布置三块竖屏。远看时，屏幕里的花卉缓慢生长；观众靠近时蝴蝶惊起，手势则改变粒子的流向和速度。',
  role: '生成式影像制作 · 实时交互 · 现场调试',
  scope: '三屏互动装置 · 花卉与商品影像 · 实时粒子系统',
  workflow: 'Midjourney · ComfyUI - SVD · MediaPipe · TouchDesigner',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/flora-hero.jpg`, width: 1972, height: 690, alt: '西安 SKP-S《万花灵境》主视觉与花字穿插横幅' },
  sections: [{
    layout: 'wide',
    title: '花境中的三块竖屏',
    body: '三块竖屏分布在实体植物之间。屏幕中的数字花卉与周围的实体花境相接，蝴蝶、腕表和发光粒子分别成为三块屏幕的视觉焦点。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/flora-main-reel.mp4`,
      poster: `${MEDIA_BASE}/images/flora-reel-poster.jpg`, width: 1920, height: 1080, duration: '00:47',
      caption: '西安 SKP-S《万花灵境》多屏空间实拍与生成/交互管线总览（00:47）'
    }]
  }, {
    layout: 'grid',
    title: '从影像生成到现场感应',
    body: '先用 Midjourney 探索花卉形态，再通过 ComfyUI 与 SVD 制作可循环播放的影像，重点校对商品外观和首尾衔接。\n\n现场由摄像头采集观众动作，MediaPipe 识别距离与手势，TouchDesigner 据此调整粒子的流速、扰动和扩散范围。',
    caption: 'ComfyUI SVD 动态生成节点流与 TouchDesigner 多屏实时粒子交互网络',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/flora-pipeline-comfyui.jpg`, width: 1600, height: 900, alt: 'ComfyUI SVD Refiner 动态生成节点流' },
      { type: 'image', src: `${MEDIA_BASE}/images/flora-pipeline-td.jpg`, width: 1600, height: 900, alt: 'TouchDesigner 多屏实时粒子交互网络' }
    ]
  }, {
    layout: 'stage-pair',
    title: '观众靠近时',
    body: '无人靠近时，画面保持缓慢起伏。有人走近后，蝴蝶从花丛惊起飞舞，另一块屏幕则转为暗底，让发光粒子的运动更加清晰。',
    caption: '蝴蝶屏的待机与触发画面，以及粒子屏的明暗变化',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/flora-screen2-loop.mp4`, poster: `${MEDIA_BASE}/images/flora-screen-active.jpg`, width: 540, height: 960, alt: '万花灵境蝴蝶屏待机到触发静音循环演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/flora-screen-loop.mp4`, poster: `${MEDIA_BASE}/images/flora-screen-particle.jpg`, width: 540, height: 960, alt: '万花灵境粒子屏待机到暗底粒子静音循环演示' }
    ]
  }, {
    layout: 'grid',
    title: '玻璃中庭里的色彩校准',
    body: '玻璃中庭的自然光较强。现场分别调整三块屏幕的对比度和饱和度，使腕表细节在明亮环境中仍可辨认，花卉色彩也能与周围植物衔接。',
    caption: '西安 SKP-S 现场实拍短片（00:13），以及中庭三屏全景与腕表屏实拍',
    media: [
      { type: 'video', src: `${MEDIA_BASE}/video/flora-onsite-reel.mp4`, poster: `${MEDIA_BASE}/images/flora-onsite-reel-poster.jpg`, width: 1280, height: 720, duration: '00:13', alt: '西安 SKP-S 万花灵境现场实拍短片' },
      { type: 'image', src: `${MEDIA_BASE}/images/flora-photo-atrium.jpg`, width: 1280, height: 853, alt: '西安 SKP-S 中庭花境与三屏装置实拍全景' },
      { type: 'image', src: `${MEDIA_BASE}/images/flora-photo-watch.jpg`, width: 1280, height: 853, alt: '实体紫色花境与腕表 AI 屏幕近景实拍' }
    ]
  }]
};

const harbor = {
  id: 'harbor', number: '06', tags: ['interface', 'motion'], year: '2024',
  title: '独立游戏《港口》', subtitle: '游戏视觉与界面系统',
  image: `${MEDIA_BASE}/images/featured-harbor.jpg`, alt: '独立游戏《港口》ASCII 故障主视觉与像素标识',
  previewRole: '视觉指导 · 动态视觉设计 · 游戏界面设计',
  description: '以 20 世纪 80 年代的苏联工业终端和机器视觉为参考，为恐怖生存游戏《港口》设计宣传片、动态主菜单与游戏界面。红黑人影、字符矩阵和像素线框从开场影像延续到玩家操作的终端。',
  role: '视觉指导 · 动态视觉设计 · 游戏界面设计',
  scope: '35 秒宣传片 · 动态主菜单 · 终端界面与 HUD',
  workflow: 'TouchDesigner · After Effects · Figma · Unity',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/harbor-hero.jpg`, width: 1972, height: 690, alt: '独立游戏《港口 The Harbour》ASCII 字符故障主视觉横幅' },
  sections: [{
    layout: 'wide',
    title: '用字符重构人物剪影',
    body: '在 TouchDesigner 中对人物轮廓进行像素排序，再以 ASCII 字符重新组织明暗。人物在可辨认的剪影和断裂的字符之间切换，构成 35 秒宣传片的主要视觉节奏。',
    media: [{
      type: 'video', src: `${MEDIA_BASE}/video/harbor-pv.mp4`,
      poster: `${MEDIA_BASE}/images/harbor-pv-poster.jpg`, width: 1920, height: 1080, duration: '00:35',
      caption: '独立游戏《港口 The Harbour》官方宣传片（00:35）'
    }]
  }, {
    layout: 'wide-trio',
    title: '从启动画面进入主菜单',
    body: '片头模拟旧式显示器启动。进入 Unity 主菜单后，红黑人影与字符矩阵继续在背景中变化，前景保留像素标识和键位提示。',
    caption: 'Unity 实机动态主菜单循环，以及 CRT 片头、TouchDesigner 动态底景与实机 HUD 循环',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-menu-live.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-1.jpg`, width: 1280, height: 720, alt: '《港口》Unity 实机动态主菜单循环' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-intro-loop.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-2.jpg`, width: 960, height: 540, alt: '《港口》CRT 开场片头循环' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-bg-loop.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-3.jpg`, width: 960, height: 540, alt: 'TouchDesigner 主菜单故障剪影底景循环' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/harbor-gameplay-loop.mp4`, poster: `${MEDIA_BASE}/images/harbor-s2-4.jpg`, width: 960, height: 540, alt: '俯视角实机 HUD 运行循环' }
    ]
  }, {
    layout: 'grid',
    title: '默认视野与完整读数',
    body: '游戏中默认只在顶部保留噪音条，给暗处的环境细节留出空间。按下 Tab 后，GANGKOU OS 展开详细读数。暂停与确认弹窗沿用双层像素线框，模拟旧显示器的叠影。',
    caption: 'GANGKOU OS 精简 HUD 与按下 Tab 后的完整读数及弹窗界面',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-credits.jpg`, width: 1600, height: 900, alt: '制作团队终端界面' },
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-hud-clean.jpg`, width: 1600, height: 900, alt: '俯视角实机精简 HUD 界面' },
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-hud-full.jpg`, width: 1600, height: 900, alt: '按 TAB 展开的全量遥测与道具栏说明' },
      { type: 'image', src: `${MEDIA_BASE}/images/harbor-ui-dialog.jpg`, width: 1600, height: 900, alt: '键位控制面板与双层线框 ERROR 确认弹窗' }
    ]
  }, {
    layout: 'wide',
    title: '黑暗中的状态提示',
    body: '生命值、理智、噪音、负重、黑夜倒计时和双手道具分别显示。等宽像素字让变化中的数值保持对齐，红白对比突出需要立即留意的状态。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/harbor-hud-matrix.jpg`, width: 1972, height: 1120,
      caption: 'GANGKOU OS 模块化 HUD 组件拆解与状态反馈矩阵'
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
  id: 'linkcard', number: '03', tags: ['interface'], year: '2023–2024',
  title: '联卡 · AI 数字名片', subtitle: '产品界面与模块化视觉系统',
  image: `${MEDIA_BASE}/images/archive-linkcard.jpg`, imagePosition: 'left center', alt: '联卡的模块化数字名片、AI 对话与 PC 端配置台界面',
  previewRole: '产品界面主导 · 多端交互设计 · 组件与动效规范',
  description: '访客扫码或打开短链，即可浏览品牌内容、访问社交主页，或与名片中的 AI 对话。名片维护者在桌面端编辑各个模块，随时预览访客在手机上看到的页面。',
  role: '产品界面主导 · 多端交互设计 · 组件与动效规范',
  scope: '移动端 H5 与 AI 对话 · 桌面配置台 · 主题模板',
  workflow: 'Figma · After Effects',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/linkcard-hero.jpg`, width: 1972, height: 690, alt: '联卡 AI 数字名片与智能体配置平台双端总览' },
  sections: [{
    layout: 'stage-pair',
    title: '从一张名片进入对话',
    body: '名片以黑白为底，亮黄标记主要交互入口。访客可以从品牌展示或个人名片进入对话，选择文字或语音输入，也可以直接访问社交主页。',
    caption: '品牌名片与社交入口，以及从个人名片进入 AI 对话的过程',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-popmart-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-popmart-poster.jpg`, width: 540, height: 1020, alt: '泡泡玛特品牌联卡 3D 互动与社媒聚合页静音循环演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-chat-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-chat-poster.jpg`, width: 540, height: 1020, alt: '睡了么个人数字人名片与 AI 自由对话流式回复静音循环演示' }
    ]
  }, {
    layout: 'wide',
    title: '编辑时看见手机端效果',
    body: '配置台左侧固定手机预览，中间切换内容模块，右侧编辑当前卡片。编辑卡片内容时，左侧同步显示修改结果，无需在编辑页和预览页之间来回切换。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/linkcard-pc-suite.jpg`, width: 1972, height: 1220,
      caption: 'PC 端四大线上工作流：基础资料与实时预览、智能体形象与声音人格、大模型库与触发词、官网品牌展墙'
    }]
  }, {
    layout: 'wide',
    title: '三种展示模板',
    body: 'MyShelve 提供默认、书架和电商三种布局，分别组织不同密度的内容。分享海报沿用名片的黑黄配色，模板中的卡片、按钮及其状态统一整理为 Figma 组件。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/linkcard-shelves-system.jpg`, width: 1972, height: 936,
      caption: 'MyShelve 默认、书架与电商三套模板，以及分享海报与黑白黄组件规范'
    }]
  }, {
    layout: 'micro-trio',
    title: '加载、等待与对话提示',
    body: '从 Linkard 的几何标识中提取旋转和呼吸两种动作。页面加载与三维空间预加载采用连续过渡，对话入口仅保留轻微的脉冲提示。',
    caption: '页面加载、AI 对话入口脉冲与三维空间预加载三组微动效',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-loading-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-loading-poster.jpg`, width: 640, height: 360, alt: '联卡品牌图形加载微动效' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-chatbtn-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-chatbtn-poster.jpg`, width: 640, height: 360, alt: 'AI 自由对话按钮微动效' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/linkcard-preload-loop.mp4`, poster: `${MEDIA_BASE}/images/linkcard-preload-poster.jpg`, width: 640, height: 360, alt: '3D 空间预加载过渡动效' }
    ]
  }]
};

const daqin = {
  id: 'daqin', number: '03', tags: ['visual'], year: '2019',
  title: '大秦小墨 · 品牌与角色视觉', subtitle: '品牌识别与动态角色视觉',
  image: `${MEDIA_BASE}/images/archive-daqin.jpg?v=20261218`, alt: '大秦小墨浅灰白底与 30°/60° 等轴测榫卯线框品牌标识',
  previewRole: '篆书榫卯品牌识别、等轴测动态标识、IP 角色精修与动态传播海报',
  description: '将秦代小篆的笔画拆成立体构件，以榫卯咬合的方式组合成「大秦小墨」四个字。标识中的几何结构延伸到暗纹、印章与动态海报。',
  role: '品牌视觉主导 · 动态标识设计 · 角色精修与海报设计',
  scope: '品牌识别规范 · 动态字形 · 角色定稿 · 传播海报',
  workflow: 'Illustrator · Cinema 4D · After Effects',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/daqin-hero.jpg`, width: 1972, height: 690, alt: '大秦小墨炭黑与秦红双色品牌主视觉与立体榫卯标识' },
  sections: [{
    layout: 'wide',
    title: '从一根柱体到四个篆字',
    body: '动画从一根立体柱体开始。构件沿等轴测网格依次伸展、咬合，拼出「大、秦、小、墨」，再回到起始形态。',
    media: [{
      type: 'video', loop: true, src: `${MEDIA_BASE}/video/daqin-logo-loop.mp4`,
      poster: `${MEDIA_BASE}/images/daqin-logo-poster.jpg`, width: 1280, height: 720,
      caption: '等轴测榫卯动态标识循环演示：从单柱体依次生长并展开「大、秦、小、墨」立体字形'
    }]
  }, {
    layout: 'wide',
    title: '让笔画共用一套网格',
    body: '以 30° 和 60° 辅助线确定笔画方向和连接位置。中文刻宋与英文衬线字体搭配使用，品牌色由六种 Pantone 色彩组成。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/daqin-vi-system.jpg`, width: 1972, height: 1140,
      caption: '品牌识别基础规范：篆书榫卯灵感推导、等轴测辅助线网格、字体排版与 Pantone 色彩体系'
    }]
  }, {
    layout: 'wide',
    title: '小尺寸标识与纸面暗纹',
    body: '缩小显示时，标识采用竖排线框版本。印刷应用中，立体字形沿斜向重复形成暗纹，六边形印章则保留做旧质感。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/daqin-applications.jpg`, width: 1972, height: 620,
      caption: '秦红与炭黑底小尺寸标识及暗纹应用，以及做旧印章与竖排六边形海报版式'
    }]
  }, {
    layout: 'stage-pair',
    title: '「小墨」与《硬核骨汤》',
    body: '精修秦俑角色「小墨」的矢量线稿，按品牌色板统一配色。《硬核骨汤》的动态海报保留复古网点，用蒸汽上升和角色的细微动作带动画面。',
    caption: '秦俑角色线稿、定稿配色与《硬核骨汤》动态海报',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/daqin-character.jpg`, width: 720, height: 1154, alt: '小墨秦俑 IP 角色矢量定稿与色彩规范' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/daqin-poster-loop.mp4`, poster: `${MEDIA_BASE}/images/daqin-poster-poster.jpg`, width: 720, height: 1154, alt: '大秦小墨硬核骨汤泡面番复古网点动态海报静音循环' }
    ]
  }]
};

const ifs = {
  id: 'ifs', number: '01', tags: ['interface'], year: '2022',
  title: '长沙 IFS 国金中心 · 小程序视觉升级', subtitle: '潮流零售全场景交互系统',
  image: `${MEDIA_BASE}/images/featured-ifs.jpg`, alt: '长沙 IFS 国金中心小程序电光紫编辑感界面与公共艺术专题',
  previewRole: '小程序设计系统与 ProtoPie 交互原型',
  description: '为长沙 IFS 小程序设计活动、会员和到店服务界面。首页以电光紫、大字号英文和非对称布局呈现零售内容，卡券、积分与停车页面则把操作入口和状态提示放在优先位置。',
  role: '产品界面主导 · 设计规范 · 交互原型验证',
  scope: '小程序界面 · 活动与专题模板 · 9 个业务模块的设计规范',
  workflow: 'Figma · ProtoPie · After Effects',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/ifs-hero.jpg?v=20261211`, width: 1972, height: 690, alt: '长沙 IFS 国金中心小程序电光紫主视觉与核心界面一览' },
  sections: [{
    layout: 'stage-pair',
    title: '用原型说明滚动行为',
    body: '在 ProtoPie 中演示两种滚动方式。活动页的大标题随页面移动，紫色筛选栏到达顶部后固定。进入「我的券包」，深色顶栏逐渐收起，卡券列表从下方展开。',
    caption: '活动页筛选栏吸顶与券包顶栏折叠',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/ifs-whatson-loop.mp4`, poster: `${MEDIA_BASE}/images/ifs-whatson-poster.jpg`, width: 540, height: 1170, alt: '长沙 IFS What\'s On 最新活动 60fps 滚动联动原型' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/ifs-coupon-loop.mp4`, poster: `${MEDIA_BASE}/images/ifs-coupon-poster.jpg`, width: 540, height: 1170, alt: '长沙 IFS 我的券包 60fps 顶栏折叠与筛选原型' }
    ]
  }, {
    layout: 'wide',
    title: '首页内容与到店服务',
    body: '插画、英文标题与紫色色块划分首页内容。进入自助积分或停车缴费后，版面转向表单与状态反馈，让用户逐项核对信息。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/ifs-services-flow.jpg`, width: 1972, height: 1180,
      caption: '核心服务界面：编辑感首页首屏、PROMOTIONS 优享好物、自助积分与智能停车缴费'
    }]
  }, {
    layout: 'wide',
    title: 'METALOOP 的专题视觉',
    body: '2022 公共艺术计划 METALOOP 以荧光绿和三维金属流体建立独立的专题视觉。新品画报采用非对称网格，品牌详情与积分礼品页延续小程序的基础布局。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/ifs-metaloop-retail.jpg`, width: 1972, height: 1180,
      caption: 'METALOOP 公共艺术计划专题主屏、奢品新品画报、品牌商户详情与积分享礼商品页'
    }]
  }, {
    layout: 'wide',
    title: '九个业务模块共用的规范',
    body: '用电光紫、暖金、炭黑和五级中性灰区分功能层级。在 Style Book 中统一主次按钮、选择器与竖排标签的样式和状态，供不同模块的设计与落地共用。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/ifs-stylebook.jpg`, width: 1972, height: 1000,
      caption: 'IFS Mini Program Style Book：色彩体系、主次按钮、选择器与标签组件规范'
    }]
  }]
};

const enex = {
  id: 'enex', number: '02', tags: ['product', 'interface'], year: '2026',
  title: 'ENEX · 基质筛选与规划工具', subtitle: '《明日方舟：终末地》桌面实用工具',
  image: `${MEDIA_BASE}/images/featured-enex.jpg`, alt: 'ENEX 桌面端武器基质整理主界面与酸黄工业视觉系统',
  previewRole: '独立产品设计 · 界面与交互设计 · AI 辅助工程',
  description: '为《明日方舟：终末地》玩家设计的桌面实用工具。玩家可以先预览不同规则会保留哪些武器基质，再决定如何整理库存，并根据目标武器缺少的词条规划下一次刷取。',
  role: '独立产品设计 · 界面与交互设计 · AI 辅助工程',
  scope: '桌面主窗口 · 游戏悬浮窗 · 筛选规则与状态反馈',
  workflow: 'Figma · QML · AI-Assisted Dev',
  liveUrl: '',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/enex-hero.jpg`, width: 1972, height: 690, alt: 'ENEX 桌面端主窗与右下角悬浮运行小窗双表面总览' },
  sections: [{
    layout: 'wide',
    title: '先预览，再整理',
    body: '库存比例条紧邻规则选项。切换「合法基质」与「武器适配」时，保留和建议弃用的数量随即更新。工具不会分解金色基质，也不会卸下已装备的基质。识别把握不足的条目单独列出，留给玩家复核。',
    media: [{
      type: 'video', loop: true, src: `${MEDIA_BASE}/video/enex-policy-loop.mp4`,
      poster: `${MEDIA_BASE}/images/enex-policy-poster.jpg`, width: 1600, height: 1200,
      caption: '策略切换实时联动演示：切换整理规则后，上方库存比例条与保留 / 建议弃用计数即时更新'
    }]
  }, {
    layout: 'grid-4x3',
    title: '从目标武器反查刷取地点',
    body: '玩家可以在武器档案中检索词条，对照扫描结果查看缺口。「刷取建议」据此排列可前往的能量淤积点。不同账号分别保存库存快照和扫描进度。',
    caption: '桌面主窗四大核心模块：01 扫描整理、02 武器与基质、03 刷取建议、04 偏好设置',
    media: [
      { type: 'image', src: `${MEDIA_BASE}/images/enex-ops.jpg`, width: 2440, height: 1830, alt: '01 扫描整理主界面与统计比例条' },
      { type: 'image', src: `${MEDIA_BASE}/images/enex-arsenal.jpg`, width: 2440, height: 1830, alt: '02 武器与基质档案及培养目标勾选' },
      { type: 'image', src: `${MEDIA_BASE}/images/enex-farming.jpg`, width: 2440, height: 1830, alt: '03 刷取建议与能量淤积点覆盖排序' },
      { type: 'image', src: `${MEDIA_BASE}/images/enex-prefs.jpg`, width: 2440, height: 1830, alt: '04 偏好设置与多账号档案管理' }
    ]
  }, {
    layout: 'wide',
    title: '游戏画面里的悬浮窗',
    body: '扫描期间，游戏右下角的小窗显示启动倒计时、运行进度和暂停状态。遇到识别异常时，玩家可以查看提示，用快捷键暂停或继续。图像识别、规则判断与记录存储均在本地完成。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/enex-hud-states.jpg`, width: 1972, height: 980,
      caption: '悬浮窗的运行、暂停与启动倒计时状态，以及本地识别、规则判断与界面显示的关系'
    }]
  }, {
    layout: 'wide',
    title: '从徽章到控件状态',
    body: '将几何徽章的轮廓延伸至应用图标和界面控件。纸白与黑色构成主色调，酸黄突出关键状态。规则卡片、开关和词条识别卡共用一套色彩与动效规范。',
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
  linkcard,
  vision,
  flora,
  harbor
];

const agypulse = {
  id: 'agypulse', number: '02', tags: ['product', 'interface'], year: '2026',
  title: 'Agy Pulse · 桌面任务看板', subtitle: '独立开源桌面产品与设计工程',
  image: `${MEDIA_BASE}/images/archive-agypulse.jpg?v=20261222f`, imagePosition: 'left center', alt: 'Agy Pulse 透明悬浮桌面看板与局域网实时监控界面',
  previewRole: '透明悬浮桌面看板、极简小窗与局域网只读伴侣',
  description: '为 Agy Powertools 设计的只读桌面看板。任务在后台运行时，用户可以从屏幕边缘查看进度和模型额度，也可以在同一局域网内用手机或平板扫码查看。',
  role: '独立产品设计 · 悬浮窗交互 · AI 辅助工程',
  scope: '桌面悬浮窗 · 极简小窗 · 项目列表 · 多端只读看板',
  workflow: 'Figma · HTML / CSS / JS · AI-Assisted Dev',
  liveUrl: 'https://github.com/maozo233/powertools-lan',
  lead: { type: 'image', src: `${MEDIA_BASE}/images/agypulse-hero.jpg`, width: 1972, height: 690, alt: 'Agy Pulse 局域网桌面看板与透明悬浮窗总览' },
  sections: [{
    layout: 'trio-4x3',
    title: '贴近边缘，向内展开',
    body: '悬浮窗拖到屏幕任一边缘时自动吸附，内容朝屏幕内侧展开。小窗失去焦点后逐步收起、淡化。切换明暗主题或语言时，圆形过渡扫过整个窗口。',
    caption: '四边磁吸展开、极简小窗自动收起置灰与圆形扫过主题切换',
    media: [
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/agypulse-snap-loop.mp4`, poster: `${MEDIA_BASE}/images/agypulse-snap-poster.jpg`, width: 960, height: 720, alt: '四边磁吸贴靠与反向推挤展开演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/agypulse-mini-loop.mp4`, poster: `${MEDIA_BASE}/images/agypulse-mini-poster.jpg`, width: 960, height: 720, alt: '极简小窗自动收起与 5 秒磨砂置灰演示' },
      { type: 'video', loop: true, src: `${MEDIA_BASE}/video/agypulse-sweep-loop.mp4?v=20261212`, poster: `${MEDIA_BASE}/images/agypulse-sweep-poster.jpg?v=20261212`, width: 960, height: 720, alt: '520ms 圆形扫过明暗主题平滑切换演示' }
    ]
  }, {
    layout: 'wide',
    title: '同一任务的四种视图',
    body: '主窗用三维状态球和步骤进度展示当前任务，小窗只保留必要信息。项目列表集中呈现置顶会话，总览页提供额度统计和扫码入口。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/agypulse-surfaces.jpg`, width: 1972, height: 884,
      caption: '四大核心界面：主悬浮窗与 3D 状态球、极简小窗、悬浮项目列表与局域网总览页'
    }]
  }, {
    layout: 'wide',
    title: '离开桌面后查看进度',
    body: '本地服务只读取任务状态，不写入原软件数据。同一局域网内的手机、平板和桌面浏览器均可查看进度，任务结束后可通过已配置的渠道接收通知。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/agypulse-lan.jpg`, width: 1972, height: 1080,
      caption: '桌面与平板的横屏看板，以及手机扫码后的竖屏视图'
    }]
  }, {
    layout: 'wide',
    title: '区分任务告警与操作反馈',
    body: '将基础控件、模块变体和组合卡片整理为三级组件。高优先级任务告警与普通操作提示分别显示，避免短暂的操作反馈遮住重要状态。',
    media: [{
      type: 'image', src: `${MEDIA_BASE}/images/agypulse-components.jpg`, width: 1972, height: 1320,
      caption: 'Agy Pulse 组件规范：顶栏动作、双通道提示、任务进度与额度原子件及明暗弹窗'
    }]
  }]
};

export const archiveProjects = [
  { ...ifs, number: '01' },
  { ...agypulse, number: '02' },
  { ...daqin, number: '03' },
  {
    id: 'graphic-selection', number: '04', title: '平面与视觉 - 存档', tags: ['visual'],
    collectionLayout: 'gallery',
    image: `${MEDIA_BASE}/images/archive-graphic.jpg?v=20261222f`,
    detailTitle: '平面与视觉 - 存档 · 5 项', scope: '品牌标识 · 播客专题视觉 · 角色插画',
    description: '从播客横幅到系列封面、品牌纸品和角色插画，选取五组作品，展示字形、色彩与图形在不同尺寸中的变化。',
    previewRole: '汽水儿播客专题视觉、白日梦行 VI 与 Lazyholder 角色插画', countUnit: '项',
    works: [
      {
        title: '汽水儿播客 · 专题横幅', meta: '播客专题横幅与实验字体排版 · 7 组（可横滑）', plateLayout: 'rail', plateRailCols: 2.5, plateRailColsMobile: 1.45, ratio: '1 / 1',
        description: '为首页推荐位设计的 7 组、共 14 幅横幅。根据每档节目的语气，调整汉字结构、纹理密度和标题节奏。',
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
        description: '一条黑色弧线穿过高饱和橙色画面，在专题横幅、原文篇与解读篇封面中不断改变位置和尺度。',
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
        description: '以暖色宣纸为底，手写书名、枯枝红梅和深色剪影贯穿专辑主视觉与第一季 31 期节目封面。',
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
        description: '从落日与水面浮波中提炼标识，搭配定制宋体字形。为标识制定黑白反色规范，并将它应用于双面名片和手账腰封。',
        plates: [
          { src: `${MEDIA_BASE}/images/graphic-ddw-identity.jpg`, label: '图 01 · 标志制图规范与黑白反色', caption: '图 01 · 标志标准制图网格、黑白反色与单色图形规范' },
          { src: `${MEDIA_BASE}/images/graphic-ddw-applications.jpg`, label: '图 02 · 纸品名片与手账延展应用', caption: '图 02 · 双面黑白名片、信纸条与布面手账腰封应用' }
        ]
      },
      {
        title: 'Lazyholder 角色插画', meta: '角色设定与造型变体 · 全 9 幅（可横滑）', plateLayout: 'rail', plateRailCols: 3.45, ratio: '1 / 1',
        description: '为 Tanuki、Fox 和 Cat 设计九幅头像。以明快的平涂色块统一画面，借服饰和道具变化区分角色。',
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
    detailTitle: '界面设计 - 存档 · 3 项', scope: '移动端小程序 UI · 交互动效 · 视觉规范',
    description: '三组移动端小程序设计，分别处理限量发售中的资格核验、伴学设备的内容浏览，以及商业会员的身份识别。',
    previewRole: '东安市场球鞋抽签、AI 伴学机与 ARTPARK 大融城移动端界面设计', countUnit: '项',
    works: [
      {
        title: '东安市场 · Luxemporium 球鞋抽签', meta: '2022 · 潮流零售 · 限量抽签小程序界面提案',
        description: '限量球鞋发售小程序提案。黑白字形与细线划分商品、尺码和抽签信息，展示从选码登记到中签核销、门店验证的流程。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/ui-dongan-flow.jpg`, width: 1972, height: 1180, ratio: '5 / 3', caption: '东安市场 Luxemporium — 限量发售页、尺码抽屉、# Signed Up 登记成功与 # Got Em 核销码' },
        extraMedia: {
          cols: 2, ratio: '4 / 3', caption: '限时支付确认订单与个人中心订单流，以及消息通知筛选与门店线下核销平台',
          items: [
            { type: 'image', src: `${MEDIA_BASE}/images/ui-dongan-orders.jpg`, width: 1280, height: 960, alt: '东安市场 Luxemporium 限时支付确认订单与个人中心订单列表' },
            { type: 'image', src: `${MEDIA_BASE}/images/ui-dongan-verify.jpg`, width: 1280, height: 960, alt: '东安市场 Luxemporium 消息通知流与门店线下核销平台界面' }
          ]
        }
      },
      {
        title: '水木百问 AI 伴学机', meta: '2024–2025 · 智能硬件 · 伴学移动端小程序 UI',
        description: '为家长与学伴设计配套小程序。学习内容按学龄和教材分类，课程播放与每日打卡衔接，方便回到日常学习任务。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/ui-banxueji-flow.jpg`, width: 1972, height: 1180, ratio: '5 / 3', caption: '水木百问 AI 伴学机 — 首页内容聚合、同步教材分类、课程详情与每日学习计划核心界面' },
        extraMedia: {
          cols: 2, ratio: '4 / 3', caption: '热门搜索与课表排序管理，以及学习计划空态引导与已添加计划态对照',
          items: [
            { type: 'image', src: `${MEDIA_BASE}/images/ui-banxueji-plan.jpg`, width: 1280, height: 960, alt: '水木百问 AI 伴学机热门搜索推荐与课表排序编辑界面' },
            { type: 'image', src: `${MEDIA_BASE}/images/ui-banxueji-family.jpg`, width: 1280, height: 960, alt: '水木百问 AI 伴学机学习计划空态引导与已添加课程计划对照' }
          ]
        }
      },
      {
        title: 'ARTPARK 大融城小程序', meta: '2025 · 北京中关村 · 商业空间小程序 UI 与动效',
        description: '将品牌的四瓣花形延展至入口卡片、异形底栏与开屏动效。三档会员卡通过不同的金属虹彩效果区分等级。',
        lead: { type: 'image', src: `${MEDIA_BASE}/images/ui-artpark-screens.jpg`, width: 1972, height: 1180, ratio: '5 / 3', caption: 'ARTPARK 大融城 — 首页导览、活动内容流与金卡 / 白金卡会员中心核心界面' },
        extraMedia: {
          cols: 2, ratio: '4 / 3', caption: '品牌四瓣开屏与页面切换静音循环动效，以及银卡 / 金卡 / 白金卡三档会员卡面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/ui-artpark-motion.mp4`, poster: `${MEDIA_BASE}/images/ui-artpark-motion.jpg`, width: 1280, height: 960, alt: 'ARTPARK 大融城四瓣开屏动画与首页交互跳转双屏循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/ui-artpark-cards.jpg`, width: 1280, height: 960, alt: 'ARTPARK 大融城银卡、金卡与白金卡三档金属虹彩会员卡面特写' }
          ]
        }
      }
    ]
  },
  {
    id: 'app-selection', number: '06', title: '独立桌面应用 - 存档', tags: ['product', 'interface'],
    collectionLayout: 'flow',
    detailTitle: '独立桌面应用 - 存档 · 2 项', scope: '独立桌面应用规范 · UI 系统 · AI 辅助工程',
    description: '两款 Windows 桌面工具，分别探索自动化任务遇到异常时如何交还控制权，以及小窗如何显示持续变化的运行状态。',
    previewRole: 'AutoTaTa 与 holodori-AutoFish：产品规范、组件系统与 AI 辅助工程', countUnit: '项',
    image: `${MEDIA_BASE}/images/archive-app.jpg?v=20261230a`,
    works: [
      {
        title: 'AutoTaTa · 塔塔冒险队桌面工具', meta: '2026 · Windows / PySide6 · 产品规范 / 组件系统 / AI 辅助工程',
        description: '集中管理上阵、钓鱼、寻宝与漂流大赛。寻宝界面标明概率估算的适用范围，遇到未知格或异常状态时暂停运行，交由用户处理。',
        lead: {
          type: 'image', src: `${MEDIA_BASE}/images/app-autotata-overview.jpg`, ratio: '16 / 10', width: 1920, height: 1200,
          alt: 'AutoTaTa 主页、一键上阵、寻宝辅助、自动钓鱼与漂流大赛全模块界面错落总览',
          caption: 'AutoTaTa — 任务主页、一键上阵、寻宝辅助、自动钓鱼与漂流大赛全模块界面总览'
        },
        extraMedia: [
          {
            cols: 2, ratio: '4 / 3', caption: '寻宝辅助 5×5 棋盘标为空地后概率实时重算，与漂流大赛奖励优先级横向拖拽排序',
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
        title: 'holodori-AutoFish · 钓鱼助手原型', meta: '2026 · Windows / Qt Quick · 状态机交互 / 动效规范 · 原型',
        description: '以蓝白卡片和细微动效区分待机、等待咬饵、控鱼和缺饵暂停四种状态。运行时淡化并锁定暂时无法调整的设置。',
        lead: {
          type: 'video', loop: true, src: `${MEDIA_BASE}/video/app-holo-flow.mp4?v=20261223h`, poster: `${MEDIA_BASE}/images/app-holo-flow-poster.jpg`, ratio: '16 / 10', width: 1440, height: 900,
          alt: 'holodori-AutoFish 主界面完整四态交互周期循环演示',
          caption: 'holodori-AutoFish — 主界面待机、等待咬饵、控鱼与缺饵暂停四态完整交互周期动态演示'
        },
        extraMedia: {
          cols: 1, ratio: '4 / 3', caption: 'holodori-AutoFish 共享组件矩阵与核心色彩 Token 规范（操作胶囊 / 开关工具栏 / 品牌标题栏 / 色板）',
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
    detailTitle: '数字体验 - 存档 · 5 项', scope: '实时体验视觉 · 界面系统 · 技术美术',
    description: '四季 SKP-S 型录分别以雕塑、音乐、虚拟试穿与走秀组织商品浏览。Nike AF1 Hotel 则将不同联名系列分布在九个主题空间中。',
    previewRole: 'SKP-S 四季互动型录与 Nike AF1 Hotel · 实时三维、界面与技术美术', countUnit: '项',
    image: `${MEDIA_BASE}/images/archive-digital.jpg?v=20261230a`,
    works: [
      {
        title: 'Chaos On Mars', meta: '2020 · SKP-S 秋冬 · Maya / Babylon.js / WebGL / GLSL',
        description: '将 SKP-S 的线下装置、陶身体剧场的三维扫描和现代舞动作捕捉结合，形成五幕动态雕塑。观众在手机上切换场景，打开浮层查看对应单品。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-chaos-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-chaos-poster.jpg`, duration: '01:09', caption: 'Chaos On Mars — 5 幕流行趋势雕塑空间、陶身体剧场动捕与移动端杂志化 Lookbook 演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '五幕材质变化与移动端场景、Credits 及商品浮层界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-chaos-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-chaos-scene.jpg`, width: 960, height: 540, alt: 'Chaos On Mars 5 幕流行趋势实时材质动态循环场景' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-chaos-ui.jpg`, width: 1920, height: 1080, alt: 'Chaos On Mars 实机场景、Credits 与商品浮层移动端三屏界面' }
          ]
        }
      },
      {
        title: 'Voices on Mars', meta: '2021 · SKP-S 春夏 · Babylon.js / Draco glTF / Howler.js',
        description: '音乐节奏控制六幕影像的转场。观众在后台为角色换装，新的造型随即出现在交互 MV 中。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-voices-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-voices-poster.jpg`, duration: '02:43', caption: 'Voices on Mars — 声画同步实时交互 MV 与全部 6 幕空间转场演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '交互 MV 场景与 Backstage 角色换装同步界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-voices-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-voices-scene.jpg`, width: 960, height: 540, alt: 'Voices on Mars 实时 WebGL 交互 MV 动态循环场景' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-voices-ui.jpg`, width: 1920, height: 1080, alt: 'Voices on Mars Backstage 2 女 2 男实机换装四屏界面' }
          ]
        }
      },
      {
        title: '2022 SKP-S 秋上新 · 无界之界', meta: 'Blender / Babylon.js / MoveNet AR',
        description: '在深色数字植物之间展示虚拟服装。观众可以旋转查看服装细节，也可以借助人体姿态识别进入 AR 试穿。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-2022-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-2022-lead.jpg`, duration: '00:15', caption: '2022 SKP-S 秋上新 — 无界之界有机数字植物雕塑与虚拟服装动态主视觉' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '三维植物雕塑场景，与入口、Lookbook 及单品移动端界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-2022-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-2022-scene.jpg`, width: 960, height: 540, alt: '2022 SKP-S 秋上新 Babylon.js 横屏三维植物雕塑实时动态循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-2022-ui.jpg`, width: 1920, height: 1080, alt: '2022 SKP-S 秋上新入口、Lookbook 与品牌单品三屏实机界面' }
          ]
        }
      },
      {
        title: '2023 SKP-S 秋冬上新 · 银裳梦之境', meta: 'Babylon.js / CLO 3D / WebGL',
        description: '清水混凝土穹顶围合出银色秀场。观众可以自由漫游、切换走秀镜头，或打开模特型录查看服装信息。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-2023-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-2023-poster.jpg`, duration: '00:25', caption: '2023 SKP-S 秋冬上新 — 清水混凝土穹顶漫游、走秀模特与 3D 型录 Credit 浮层及双舞者实机演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '舞者动态场景，与首页、自由漫游及模特型录移动端界面',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/digital-2023-scene-loop.mp4`, poster: `${MEDIA_BASE}/images/digital-2023-scene.jpg`, width: 960, height: 540, alt: '2023 SKP-S 秋冬上新实时舞者动态循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/digital-2023-ui.jpg`, width: 1920, height: 1080, alt: '2023 SKP-S 秋冬上新首页、自由漫游与模特型录三屏实机界面' }
          ]
        }
      },
      {
        title: 'Nike AF1 Hotel', meta: '2022 · Air Force 1 40 周年 · Babylon.js / Draco / KTX2',
        description: '以解构的 Air Force 1 鞋体作为前厅的视觉中心。观众从这里进入不同主题空间，浏览全球联名作品和大中华区创意单元。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/digital-nike-reel.mp4`, poster: `${MEDIA_BASE}/images/digital-nike-poster.jpg`, duration: '01:50', caption: 'Nike AF1 Hotel — 解构球鞋前厅与 9 座全球联名及创意单元主题空间完整体验演示' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: 'PRONOUNCE 珀琅汐与 Her Room 主题空间运镜片段',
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
    detailTitle: '现场视觉 - 存档 · 5 组', scope: '舞台动态视觉 · 实时生成影像 · 超宽主屏母版',
    description: '从户外三联竖屏到秀场环幕，五场演出分别以舞台尺度、演员动线与现场光线确定影像的构图和节奏。',
    previewRole: '751 开幕大秀、北服 SeeYou / YDY 与濮院时装周（2024 / 2025）舞台视觉', countUnit: '组',
    image: `${MEDIA_BASE}/images/archive-live.jpg?v=20261230a`,
    works: [
      {
        title: '751 国际设计节开幕大秀', meta: '2021 · 751 设计之夜 · TouchDesigner / 3072×896 主屏',
        description: '在户外工业空间的三联竖屏上，为六组设计师品牌分别设计高饱和度的生成影像，配合乐队演奏和现代舞表演。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-751-reel.mp4`, poster: `${MEDIA_BASE}/images/live-751-poster.jpg`, duration: '01:15', caption: '751 国际设计节开幕大秀 — 户外工业空间三联竖屏与设计之夜现场实拍' },
        extraMedia: [
          {
            cols: 1, ratio: '24 / 7', caption: '主屏原始视觉母版：3072×896 超宽 TouchDesigner 实时大屏 6 品牌篇章循环（UooYaa / BronzeLucia / ParticleFever / Donsee10 / Shadowvoxel / Damowang）',
            items: [
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-751-td-wide.mp4`, poster: `${MEDIA_BASE}/images/live-751-td-wide.jpg`, width: 1200, height: 350, alt: '751 国际设计节 3072×896 超宽 TouchDesigner 主屏原始视觉母版循环' }
            ]
          },
          {
            cols: 2, ratio: '16 / 9', caption: 'TouchDesigner 实时节点工程结构，与开幕大秀现场舞台摄影',
            items: [
              { type: 'image', src: `${MEDIA_BASE}/images/live-751-td.jpg`, width: 1280, height: 720, alt: '751 国际设计节 TouchDesigner 实时节点工程结构图' },
              { type: 'image', src: `${MEDIA_BASE}/images/live-751-stage.jpg`, width: 1280, height: 720, alt: '751 国际设计节开幕大秀现场舞台摄影' }
            ]
          }
        ]
      },
      {
        title: '北服联合展演 · See You In Another Galaxy', meta: '2021 · 北京服装学院 · TouchDesigner / 2096×1048 主屏',
        description: '六幕宽幅影像将现场机位画面与高对比光束矩阵结合，跟随乐队演出和模特走秀切换节奏。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-bift-reel.mp4`, poster: `${MEDIA_BASE}/images/live-bift-poster.jpg`, duration: '02:13', caption: 'See You In Another Galaxy — 秀场灯光矩阵、实时大屏与乐队联合展演实拍' },
        extraMedia: [
          {
            cols: 1, ratio: '2 / 1', caption: '主屏原始视觉母版：2096×1048 宽幅 TouchDesigner 实时大屏 6 幕循环（GALAXY sc01–06）',
            items: [
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-seeyou-td-wide.mp4`, poster: `${MEDIA_BASE}/images/live-seeyou-td-wide.jpg`, width: 1200, height: 600, alt: 'See You In Another Galaxy 2096×1048 宽幅 TouchDesigner 主屏原始视觉母版循环' }
            ]
          },
          {
            cols: 2, ratio: '16 / 9', caption: 'TouchDesigner 实时节点工程结构，与秀场高光舞台摄影',
            items: [
              { type: 'image', src: `${MEDIA_BASE}/images/live-bift-td.jpg`, width: 1280, height: 720, alt: 'See You In Another Galaxy TouchDesigner 实时节点工程结构图' },
              { type: 'image', src: `${MEDIA_BASE}/images/live-bift-stage.jpg`, width: 1280, height: 720, alt: 'See You In Another Galaxy 高光舞台摄影' }
            ]
          }
        ]
      },
      {
        title: '北服联合展演 · YDY', meta: '2021 · 北京服装学院 · TouchDesigner / 3072×854 主屏',
        description: '以超宽 LED 屏为各品牌建立共用画幅，分别设计动态背景。屏幕中的色彩与运动衬出纯白 T 台上的人物轮廓。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-ydy-reel.mp4`, poster: `${MEDIA_BASE}/images/live-ydy-poster.jpg`, duration: '01:15', caption: '北服联合展演 YDY — 超宽幅主屏视觉与纯白 T 台现场实拍' },
        extraMedia: [
          {
            cols: 1, ratio: '36 / 10', caption: '主屏原始视觉母版：3072×854 超宽 TouchDesigner 实时大屏 6 品牌篇章循环（LALABOBO / URAMON / Luckycarp / Cicho / Maison / MackZheng）',
            items: [
              { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-ydy-td-wide.mp4`, poster: `${MEDIA_BASE}/images/live-ydy-td-wide.jpg`, width: 1260, height: 350, alt: '北服 YDY 3072×854 超宽 TouchDesigner 主屏原始视觉母版循环' }
            ]
          },
          {
            cols: 2, ratio: '16 / 9', caption: 'TouchDesigner 实时节点工程结构，与现场高光舞台摄影',
            items: [
              { type: 'image', src: `${MEDIA_BASE}/images/live-ydy-stage-loop.jpg`, width: 1280, height: 720, alt: '北服 YDY TouchDesigner 实时节点工程结构图' },
              { type: 'image', src: `${MEDIA_BASE}/images/live-ydy-stage.jpg`, width: 1280, height: 720, alt: '北服 YDY 现场高光舞台摄影' }
            ]
          }
        ]
      },
      {
        title: '濮院时装周 2024 ·《新生》开幕秀', meta: '濮院时尚古镇 · 虚实双相开幕秀',
        description: '以古镇木构廊柱和夜间水域为背景，多块竖屏上的数字人影与实时生成图形交替出现。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-puyuan-reel.mp4`, poster: `${MEDIA_BASE}/images/live-puyuan-poster.jpg`, duration: '01:55', caption: '濮院时装周 2024 — 《新生》虚实双相开幕秀现场实拍' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: '古建廊柱多竖屏动态高光，与 2024 开幕秀现场摄影',
          items: [
            { type: 'video', loop: true, src: `${MEDIA_BASE}/video/live-puyuan2024-loop.mp4`, poster: `${MEDIA_BASE}/images/live-puyuan2024-loop.jpg`, width: 960, height: 540, alt: '濮院时装周 2024 古建廊柱多竖屏动态高光循环' },
            { type: 'image', src: `${MEDIA_BASE}/images/live-puyuan-stage1.jpg`, width: 1280, height: 720, alt: '濮院时装周 2024 古建廊柱与开幕秀现场摄影' }
          ]
        }
      },
      {
        title: '濮院时装周 2025 · 秀场视觉', meta: '濮院时尚古镇 · 爵士身体音乐剧场 / 户外环幕',
        description: '为爵士身体音乐剧场和户外环幕大秀分别设计超宽幅影像，根据现场灯光与不同观看角度调整画面层次。',
        lead: { type: 'video', src: `${MEDIA_BASE}/video/live-puyuan2025-reel.mp4`, poster: `${MEDIA_BASE}/images/live-puyuan2025-poster.jpg`, duration: '01:37', caption: '濮院时装周 2025 — Mr.Miss × 密扇 × 北京现代舞团爵士身体音乐剧场现场实拍' },
        extraMedia: {
          cols: 2, ratio: '16 / 9', caption: 'TouchDesigner 实时音频分析与多屏分控节点录屏，与 2025 舞台全景摄影',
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

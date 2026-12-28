'use strict';
const $ = selector => document.querySelector(selector);
const page = $('#page'), viewer = $('#viewer');
const profile = 'https://github.com/xxwtiancai';
const scholar = 'https://scholar.google.com/citations?user=DkE_w7wAAAAJ';
const email = 'xiongweixiao@foxmail.com';
const lab = profile + '/nanoRSI/tree/main/examples/results/';
const pulls = 'https://github.com/search?q=is%3Apr+is%3Amerged+is%3Apublic+author%3Axxwtiancai+-user%3Axxwtiancai&type=pullrequests';
let chinese = new URLSearchParams(location.search).get('lang') === 'zh';
const L = (en, zh) => chinese ? zh : en;
const paths = {
  northeast:'M5 19 19 5M5 5h14v14', down:'M12 4v16m-7-7 7 7 7-7', up:'M12 20V4m-7 7 7-7 7 7', right:'M4 12h16m-7-7 7 7-7 7', close:'M5 5l14 14M5 19 19 5',menu:'M3 7h18M3 17h18',
  globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5.5 5.5-5.5 14.5 0 20 5.5-5.5 5.5-14.5 0-20Z',
  expand:'M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6',
  mail:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 7l9 6 9-6',
  scholar:'M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5m3-2v7',
  copy:'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16q-1 0-1-2V5a2 2 0 0 1 2-2h9q2 0 2 1',
  plus:'M4 12h16M12 4v16',


  branch:'M8 5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM8 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM5.5 8v8M21 19a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM18.5 16V9q0-4-4-4h-3m3 3-3-3 3-3',
  location:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  award:'M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM7 14 6 22l6-3 6 3-1-8',

};
function icon(key) {
  const git = '<path fill="currentColor" stroke="none" d="M12 .5a11.8 11.8 0 0 0-3.73 23c.6.1.81-.26.81-.57v-2.2c-3.3.72-3.99-1.4-3.99-1.4-.54-1.38-1.32-1.74-1.32-1.74-1.08-.74.08-.73.08-.73 1.19.08 1.82 1.22 1.82 1.22 1.06 1.82 2.78 1.29 3.46.99.11-.77.42-1.29.76-1.59-2.63-.3-5.4-1.32-5.4-5.86 0-1.29.46-2.35 1.22-3.18-.12-.3-.53-1.51.12-3.14 0 0 1-.32 3.27 1.21a11.4 11.4 0 0 1 5.96 0c2.26-1.53 3.26-1.21 3.26-1.21.65 1.63.24 2.84.12 3.14.76.83 1.22 1.89 1.22 3.18 0 4.56-2.77 5.56-5.41 5.86.43.37.81 1.09.81 2.2v3.25c0 .32.22.68.82.57A11.8 11.8 0 0 0 12 .5Z"/>';
  return '<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+(key==='github'?git:'<path d="'+paths[key]+'"/>')+'</svg>';
}
const ext = (url,label,cls='') => '<a class="'+cls+'" href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
const social = () => '<div class="social">'+[[profile,'github','GitHub'],[scholar,'scholar','Google Scholar'],['mailto:'+email,'mail',L('Email me','联系我')]].map(([url,k,label])=>'<a href="'+url+'" aria-label="'+label+'" title="'+label+'" '+(k==='mail'?'':'target="_blank" rel="noopener noreferrer"')+'>'+icon(k)+'</a>').join('')+'</div>';
const repos = [
 ['starixs/StarDive','StarDive','logos/stardive.webp','Voice control & UI grounding','语音控制与界面定位',['Collaborator','协作者']],
 ['QwenLM/qwen-code','Qwen Code','logos/qwen.svg','Memory, context & MCP','记忆、上下文与 MCP'],
 ['opensandbox-group/OpenSandbox','OpenSandbox','logos/sandbox.svg','Sandbox SDKs & MCP','沙箱 SDK 与 MCP'],
 ['momozi1996/momo-code','MOMO CODE','logos/momo.webp','Multi-agent scheduling & skills','多智能体调度与技能评估'],
 ['MiG-NJU/MiniSkydive','MiniSkydive','profile/mini-346396d8f9.webp','Visual memory & reflection','视觉记忆与反思'],
 ['OpenHands/software-agent-sdk','OpenHands SDK','logos/openhands.svg','Agent reliability','智能体可靠性'],
 ['strands-agents/harness-sdk','Strands Agents','logos/strands.svg','Context & state recovery','上下文管理与状态恢复']
];
const navItems=()=>[['home',L('Home','首页')],['projects',L('Projects','项目')],['open-source',L('Open source','开源')],['experience',L('Experience','经历')],['publications',L('Publications','论文')],['notes',L('Notes','笔记')]];
const head = (title,extra='') => '<div class="section-head"><h2>'+title+'</h2>'+extra+'</div>';
function header(){
  return `<header><div class="wrap top">
    <a href="#home" class="brand"><img alt="" src="assets/xx.svg">xxwtiancai</a>
    <nav id="nav" aria-label="${L('Section navigation','站点导航')}">${navItems().map(([id,label])=>'<a href="#'+id+'">'+label+'</a>').join('')}</nav>
    <div class="actions"><button id="lang" aria-label="${L('切换为中文','Switch to English')}">${icon('globe')}${L('中文','EN')}</button>
    <button id="menu" aria-controls="nav" aria-expanded="false" aria-label="${L('Menu','菜单')}">${icon('menu')}</button></div>
  </div></header>`;
}
function hero(){
  return `<section id="home" class="hero">
    <div class="scene"><picture>
      <source media="(max-width: 700px)" srcset="assets/harbour-960.webp">
      <img fetchpriority="high" src="assets/harbour-1920.webp" alt="">
    </picture><div class="water"></div><i class="signal"></i></div>
    <div class="wrap hero-inner">
      <div class="intro">
        <div class="role">AI ENGINEER <span>@</span> ${L('A MAJOR INTERNET COMPANY','某互联网大厂')}</div>
        <h1>${L('Xiongwei Xiao','肖雄威')}<span>.</span></h1>
        <p>${L('I build agent harnesses for coding and computer use. As a StarDive collaborator, I work on voice commands and how agents identify controls on screen.','我在某互联网大厂开发编程和桌面操作智能体。作为 StarDive 协作者，我参与改进语音指令识别和界面控件定位。')}</p>
        <div class="hero-links"><a href="#projects" class="primary">${L('View projects','查看项目')}${icon('down')}</a>${social()}</div>
      </div>
      <div class="art-info"><span>${icon('location')} ${L('Hong Kong','香港')} <b>·</b> <time id="time"></time></span><button data-modal="scene" aria-label="${L('View illustration','查看完整插画')}" title="${L('View illustration','查看完整插画')}">${icon('expand')}</button></div>
    </div>
  </section>`;
}
function projects(){
  const items=[
    ['nanoRSI','nanorsi',L('Recursive self-improvement','递归自改进'),L('I test how agents revise prompts, memory and tool instructions while the model stays fixed.','固定模型，让智能体改进提示词、记忆和工具使用说明，再用实验验证效果。'),L('Explore the study','查看实验'),'profile/nanorsi-c46398f6c7.webp'],
    ['DeepDive','deepdive',L('Computer use · macOS','桌面智能体 · macOS'),L('A macOS agent that works across apps, verifies each step and resumes from checkpoints.','跨应用操作的 macOS 智能体，逐步验证操作结果，任务中断后可从检查点恢复。'),L('Watch demo · 21s','观看实录 · 21 秒'),'logos/deepdive.webp'],
    ['AgentKernel','agentkernel',L('Local scheduling · Go','本地任务调度 · Go'),L('A shared queue for local builds and tests. Coding agents share CPU time and take turns writing to the same files.','让多个编程智能体共用本地构建和测试队列，分配 CPU 时间，并用互斥锁协调对同一文件的读写。'),L('Try the lock demo','体验锁调度演示'),'logos/agentkernel.svg']
  ];
  return `<section id="projects" class="wrap block">${head(L('Selected projects','精选项目'),ext(profile+'?tab=repositories',L('All repositories','全部仓库')+icon('northeast'),'more'))}
    <div class="cards">${items.map(([name,id,area,desc,label,logo])=>`<article class="card">
      <button class="cover" data-modal="${id}" aria-label="${name} · ${label}"><img loading="lazy" decoding="async" fetchpriority="low" width="1000" height="400" src="assets/${id}.webp" alt=""></button>
      <div class="card-body">
        <div class="title-row"><h3><button data-modal="${id}"><img width="26" height="26" src="assets/${logo}" alt="">${name}</button></h3>${ext(profile+'/'+name,icon('github')+'<span class="sr">'+name+' GitHub</span>','source')}</div>
        <div class="meta">${area}</div>
        <p>${desc}</p>
        <button class="more" data-modal="${id}">${label} ${icon('right')}</button>
      </div></article>`).join('')}</div>
    <p class="credit">${L('OpenAI provided six months of ChatGPT Pro through ','OpenAI 通过 ')}${ext('https://openai.com/form/codex-for-oss/','Codex for Open Source')}${L(' to support my work on nanoRSI and DeepDive.',' 提供了六个月的 ChatGPT Pro 会员，用于开发 nanoRSI 和 DeepDive。')}</p>
  </section>`;
}
function openSource(){
  const groups=repos.map(([repo,name,logo,en,zh,role])=>{
    const prs=window.merges.filter(m=>m.repo===repo);
    return `<details class="repo"><summary><img loading="lazy" decoding="async" width="32" height="32" src="assets/${logo}" alt=""><strong>${name}${role?`<small class="collab">${L(...role)}</small>`:""}</strong><span class="topic">${L(en,zh)}</span><span class="count">${icon('branch')}${prs.length} ${L('merged','已合入')}</span>${icon('plus')}</summary>
    <ul>${prs.map(m=>'<li>'+ext('https://github.com/'+repo+'/pull/'+m.number,'<time>'+m.date+'</time><span>'+L(m.title,m.zh)+'</span><b>#'+m.number+'</b>'+icon('northeast'))+'</li>').join('')}</ul></details>`;
  });
  return `<section class="wrap block" id="open-source">${head(L('Open source','开源贡献'),ext(pulls,L('View on GitHub','前往 GitHub')+icon('northeast'),'more'))}
    <p class="sub">${L(window.merges.length+' merged pull requests across '+repos.length+' repositories','在 '+repos.length+' 个仓库合入 '+window.merges.length+' 个 PR')} <span>·</span> <time datetime="2026-12-28">${L('As of Dec 28, 2026 (UTC+8)','截至 2026 年 12 月 28 日（北京时间）')}</time></p>
    <div class="repos">${groups.join('')}</div>
  </section>`;
}
function experience(){
  const roles=[
    ['2026 — '+L('Present','至今'),L('A major internet company','某互联网大厂'),L('AI Software Engineer','AI 软件工程师'),L('Building agent runtimes, project memory and tool integrations for game studios.','为游戏工作室开发智能体运行框架、项目记忆和工具集成。')],
    ['2025',L('Baidu','百度'),L('Algorithm R&D Intern','算法研发实习生'),L('Trained object detectors to locate visual content that needs review.','训练目标检测模型，定位图像中需要审核的内容。')],
    ['2025',L('SenseTime','商汤科技'),L('Algorithm Research Intern','算法研究实习生'),L('Used reinforcement learning to improve visual reasoning in urban scenes.','用强化学习提升视觉语言模型在城市场景中的推理能力。')],
    ['2023 — 2025',L('Huawei','华为'),L('Software Development Engineer · OD','软件开发工程师 · OD'),L('Developed code generation and multimodal retrieval tools for hardware engineers.','为硬件工程师开发代码生成和多模态检索工具。')]
  ];
  const highlights=[
    ['scholar',L('Education','教育经历'),['2026',L('MSc in Information Technology, with Distinction','信息技术硕士，优异成绩'),L('The Hong Kong Polytechnic University','香港理工大学')],['2021',L('BEng in Electronic Information Engineering','电子信息工程学士'),L('Wuhan University of Science and Technology','武汉科技大学')]],
    ['award',L('Highlights','竞赛奖项'),['2026',L('Kaggle ARC Prize · ARC-AGI-3','Kaggle ARC Prize · ARC-AGI-3'),L('Silver medal · 56th of 4,923 teams','银牌 · 4,923 支队伍中排名第 56')],['2026',L('Pazhou Algorithm Competition','琶洲算法大赛'),L('Second prize · Embodied intelligence world models','具身智能世界模型赛道 · 二等奖')],['2025',L('ICCV Workshop · Face Image Quality','ICCV Workshop · 人脸图像质量评估'),L('2nd place','第二名')]]
  ];
  return `<section id="experience" class="wrap block">${head(L('Experience','个人经历'))}
  <div class="bio"><div>${roles.map(([date,company,role,desc])=>`<div class="job"><time>${date}</time><div><h3>${company}</h3><div class="job-role">${role}</div><p>${desc}</p></div></div>`).join('')}</div>
  <aside>${highlights.map(([glyph,group,...rows])=>`<div><h3>${icon(glyph)}${group}</h3>${rows.map(([year,title,detail])=>`<p><b>${title}</b><br>${detail} · ${year}</p>`).join('')}</div>`).join('')}</aside></div></section>`;
}
function publications(){
  const papers=[
    {
      venue:'ICCV Workshops 2025', role:L('Co-author','共同作者'),
      title:'VQualA 2025 Challenge on Face Image Quality Assessment: Methods and Results',
      authors:'Sizhuo Ma, Wei-Ting Chen, Qiang Gao, …, <strong>Xiongwei Xiao</strong>, et al.',
      summary:L('The challenge report compares how different teams predict face image quality on a shared benchmark.','这篇挑战赛报告汇总了各参赛团队的人脸图像质量评估方法，并在统一的基准上比较结果。'),
      url:'https://doi.org/10.1109/ICCVW69036.2025.00365'
    },
    {
      venue:'arXiv · 2025', role:L('First author · Preprint','第一作者 · 预印本'),
      title:'MSPT: A Lightweight Face Image Quality Assessment Method with Multi-stage Progressive Training',
      authors:'<strong>Xiongwei Xiao</strong>, Baoying Chen, Jishen Zeng, Jianquan Yang',
      summary:L('We trained a small model in three stages, increasing the diversity and resolution of face images as training progressed.','我们分三个阶段训练轻量模型，逐步增加人脸样本的多样性与图像分辨率，减少模型对早期知识的遗忘。'),
      url:'https://arxiv.org/abs/2508.07590'
    },
    {
      venue:'PRCV 2024', role:L('Sole author','独立作者'),
      title:'FPSNet: Focus-Perceptual-Semantic Full Flow Visual Redundancy Predicting for Camera Image',
      authors:'<strong>Xiongwei Xiao</strong>',
      summary:L('I combined camera focus, visual perception and scene semantics to predict which image details can be compressed without a visible loss in quality.','我结合相机对焦信息、视觉感知和场景语义，预测图像中哪些细节可以压缩而不影响观感。'),
      url:'https://link.springer.com/chapter/10.1007/978-981-97-8692-3_2', code:profile+'/FPSNet'
    }
  ];
  return `<section id="publications" class="wrap block">
    ${head(L('Publications','学术论文'),ext(scholar,'Google Scholar'+icon('northeast'),'more'))}
    ${papers.map(p=>`<article class="paper">
      <div class="byline"><span class="meta">${p.venue}</span><span>${p.role}</span></div>
      <div><h3 lang="en">${ext(p.url,p.title)}</h3><p class="authors">${p.authors}</p>
      <p>${p.summary}</p>
      <div class="references">${ext(p.url,L('Read paper','阅读论文')+icon('northeast'),'more')}${p.code?ext(p.code,icon('github')+L('Code','查看代码'),'more'):''}</div></div>
    </article>`).join('')}
  </section>`;
}
function articles(){
  return [
    [L('Computer use','桌面智能体'),L('What should “open the folder” actually do?','“打开文件夹”到底该打开哪个？'),L('A fast voice command can be useful right up to the point where the target is missing. In StarDive, the local parser could treat “folder” as a literal name. That sent an incomplete command straight to the desktop.','本地语音指令的优势是快，但如果目标缺失，速度反而会放大错误。StarDive 的解析器一度把“文件夹”这类表示类型的词当成实际名称，直接交给桌面执行。'),L('I changed the shortcut to check what remains after removing the object type. If there’s no name left, the planner gets the request. A separate change lets the local decider prefer clarification when two choices tie and asking is an option.','我在移除类型词后加了一步检查。如果没有剩下具体名称，就把请求交给规划器。另一个改动处理候选动作得分相同的情况，如果有询问选项，优先让用户澄清。'),L('A useful test for a shortcut is to remove one piece of information from a valid command. Does it still execute?','验证快捷指令时，我喜欢试着从有效指令里删掉一个关键信息，看看系统会不会继续执行。'),['StarDive #274','https://github.com/starixs/StarDive/pull/274'],['StarDive #276','https://github.com/starixs/StarDive/pull/276']],
    [L('Agent memory','智能体记忆'),L('When memory writes delay a finished answer','为什么答案已经生成，用户却还在等？'),L('A coding agent can finish a task while a memory update is still running. In a headless workflow, waiting for that update before printing the result makes the next program in the pipeline wait too.','编程智能体完成任务时，后台可能还在更新记忆。如果命令行等更新结束才输出结果，下游程序也只能一直等。'),L('In Qwen Code I separated the point where the CLI emits its result from the point where it finishes waiting for memory work. A downstream reader can consume the result immediately, even if the process still has work to finish.','我在 Qwen Code 中把输出结果与等待记忆任务收尾分开。下游可以先读取结果，进程仍然有机会处理后台工作。'),L('For this kind of change, I check the time of the first usable result separately from the time the process exits.','验证这类改动时，我会分别记录首次可用结果出现的时间和进程退出的时间。'),['Qwen Code #13885','https://github.com/QwenLM/qwen-code/pull/13885']],
    ['RSI',L('Two failed runs explained a 5.6-point gain','5.6 个百分点的提升来自哪两次失败？'),L('The mean partial score in one nanoRSI experiment went from 0.852 to 0.908. I looked at each task to see how broadly the new harness helped.','一次 nanoRSI 实验中，平均部分得分从 0.852 上升到 0.908。我逐项检查了任务，想知道新方案究竟改善了多少案例。'),L('Two baseline runs produced broken deliverables. After the edits, the energy task rose from 0.036 to 0.873 and the tax task from 0 to 0.804. The other 27 graded tasks averaged 0.913 before and after. One of the 30 tasks could not be graded in either run.','两个基线任务没能交付合格文件。修改后，能源任务从 0.036 升到 0.873，税务任务从 0 升到 0.804。其余 27 个可评分任务的平均分前后都是 0.913。总计 30 个任务中，有一个两次都无法评分。'),L('That result makes failure recovery a promising target for the next experiment. I’d need more evidence to claim a general improvement.','这个结果让我把失败恢复作为下一轮实验的重点。要判断改进是否具有普遍性，还需要更多证据。'),[L('Read the study','阅读实验报告'),lab+'harness2-lab-nanorsi']]
  ];
}
function notes(){
  return `<section class="wrap block" id="notes">${head(L('Field notes','技术笔记'))}
  ${articles().map(([tag,title],i)=>`<button class="note" data-modal="note${i}"><span class="meta">${tag}</span><strong>${title}</strong>${icon('right')}</button>`).join('')}</section>`;
}
function footer(){
  return `<footer><div class="wrap"><div class="footrow"><div><h2>${L('Get in touch','联系我')}<span>.</span></h2>
     <div class="contact"><a href="mailto:${email}">${email}</a><button id="copy" aria-label="${L('Copy email','复制邮箱')}">${icon('copy')}</button><span id="message" role="status"></span></div></div>${social()}</div>
     <div class="bottom"><span>© 2026 Xiongwei Xiao</span><a href="#home">${L('Back to top','回到顶部')}${icon('up')}</a></div></div></footer>`;
}
function study(){
  const rows=[[L('All graded tasks','全部可评分任务'),29,.852,.908],[L('Energy','能源任务'),1,.036,.873],[L('Tax','税务任务'),1,0,.804],[L('Other tasks','其他任务'),27,.913,.913]];
  return `<span class="meta">nanoRSI · LAB</span><h2 id="dialog-title">${L('Where did the gain come from?','提升来自哪里？')}</h2>
  <p>${L('Compare the original harness with the revised one. Scores come from the published LAB experiment, with the model held fixed.','对比修改前后的运行框架。下方分数来自已公开的 LAB 实验，两次都使用相同模型。')}</p>
  <div class="toggle"><button data-stage="0" aria-pressed="true">${L('Baseline','基线')}</button><button data-stage="1" aria-pressed="false">${L('Revised','修改后')}</button></div>
  <div class="bars" aria-live="polite">${rows.map(([label,n,x,y])=>`<div class="bar" data-scores="${x},${y}"><div>${label} (${n})<b>${x.toFixed(3)}</b></div><div class="track"><i style="width:${x*100}%"></i></div></div>`).join('')}</div>
  <p>${L('Two recovered runs explain the 5.6 percentage point increase. The other 27 tasks had the same mean. One ungraded task was excluded.','提升的 5.6 个百分点来自两次失败恢复。其余 27 项平均分持平，另有一项无法评分，未计入平均值。')}</p>
  ${ext(lab+'harness2-lab-nanorsi',L('Full experiment','完整实验记录')+icon('northeast'),'more')}`;
}
function deepDiveDemo(){
  const demoUrl='https://xxwtiancai.github.io/DeepDive/';
  return `<span class="meta">DeepDive · macOS</span>
    <h2 id="dialog-title">${L('From Calculator to TextEdit','从计算器到文本编辑')}</h2>
    <video controls muted autoplay playsinline aria-labelledby="dialog-title" poster="${demoUrl}assets/desktop.jpg?v=3" src="${demoUrl}assets/deepdive.mp4?v=3"></video>
    <p>${L('With one approval, DeepDive calculates six meals at ¥128 each plus ¥45 for delivery, writes the breakdown in TextEdit and checks the ¥813 total.','一次授权后，DeepDive 用计算器算出 6 份餐费（每份 128 元）加 45 元运费，在文本编辑中写入明细，再核对 813 元的总价。')}</p>
    <div class="references">${ext(demoUrl,L('Open demo page','打开实录页')+icon('northeast'),'more')}${ext(profile+'/DeepDive',icon('github')+' GitHub','more')}</div>`;
}
function lockDemo(){
  return `<span class="meta">AgentKernel · ${L('Simulation','模拟演示')}</span>
    <h2 id="dialog-title">${L('Two jobs, one output file','两个任务，一份构建产物')}</h2>
    <p>${L('A build writes to target. A check needs to read it. Both jobs request the same lock, so the check waits until the build releases it.','构建任务写入 target 文件，检查任务需要读取它。两个任务请求同一把锁，检查任务会等构建释放锁后再读取。')}</p>
    <pre class="queue-log" aria-live="polite"></pre>
    <button class="primary" id="step"></button>
    <div class="references">${ext(profile+'/AgentKernel/blob/main/examples/lock-demo',L('Demo source','演示源码')+icon('northeast'),'more')}${ext(profile+'/AgentKernel/blob/main/docs/usage'+L('','.zh-CN')+'.md',L('Usage guide','使用指南')+icon('northeast'),'more')}</div>`;
}
function lockStep(step){
  const states=[
    ['build   acquired  target\ncheck   waiting   target',L('Finish build','完成构建')],
    ['build   released  target\ncheck   acquired  target',L('Read the file','读取文件')],
    ['check   output    ready',L('Run again','重新演示')]
  ];
  $('.queue-log').textContent=states.slice(0,step+1).map(s=>s[0]).join('\n');
  $('#step').textContent=states[step][1];
  $('#step').dataset.next=(step+1)%states.length;
}
viewer.addEventListener('close',()=>viewer.replaceChildren());
function showModal(id){
  const note=articles()[Number(id.slice(4))];
  let content;
  if(id==='scene')content='<h2 class="sr" id="dialog-title">'+L('Victoria Harbour','维多利亚港')+'</h2><img src="assets/harbour.webp" alt="Hong Kong skyline at sunset">';
  else if(id==='nanorsi')content=study();
  else if(id==='deepdive')content=deepDiveDemo();
  else if(id==='agentkernel')content=lockDemo();
  else content='<span class="meta">'+note[0]+'</span><h2 id="dialog-title">'+note[1]+'</h2>'+note.slice(2,5).map(t=>'<p>'+t+'</p>').join('')+'<div class="references">'+note.slice(5).map(([label,url])=>ext(url,label+icon('northeast'),'more')).join('')+'</div>';
  viewer.className=id==='scene'?'art':id==='deepdive'?'recording':'';
  viewer.innerHTML='<button id="close" aria-label="'+L('Close','关闭')+'">'+icon('close')+'</button>'+content;
  if(id==='agentkernel')lockStep(0);
  viewer.showModal();
}
const timeFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Hong_Kong',hour:'2-digit',minute:'2-digit',hour12:false});
function clock(){ $('#time').textContent=timeFormat.format(new Date())+' HKT' }
function syncNav(){
  const active=navItems().filter(([id])=>document.getElementById(id).getBoundingClientRect().top<=110).pop()||['home'];
  const atEnd=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+(atEnd?'notes':active[0])));
  $('header').classList.toggle('scrolled',scrollY>12);
}
function menu(open){
  $('nav').classList.toggle('visible',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=icon(open?'close':'menu');
}
function render(){
  document.documentElement.lang=chinese?'zh-CN':'en';
  document.title=L('Xiongwei Xiao — AI Agent Engineer','肖雄威 · AI 智能体工程师');
  page.innerHTML=header()+'<main>'+hero()+projects()+openSource()+experience()+publications()+notes()+'</main>'+footer();
  clock();syncNav();
}
// Retry transient image failures once, using a fresh URL even for a picture source.
document.addEventListener('error', event => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement) || img.dataset.retried) return;
  img.dataset.retried = 'true';
  setTimeout(() => {
    if (!img.isConnected || img.naturalWidth) return;
    const source = img.closest('picture')?.querySelector('source');
    if (source && matchMedia(source.media).matches) source.srcset += '?retry=1';
    else img.src += '?retry=1';
  }, 800);
}, true);
render();
setInterval(clock,15000);
window.addEventListener('scroll',syncNav,{passive:true});
document.addEventListener('keydown',event=>{if(event.key==='Escape')menu(false)});
document.addEventListener('click',async event=>{
  const btn=event.target.closest('button,a');
  if(event.target===viewer){
    const r=viewer.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)viewer.close();
  }
  if(btn?.id==='menu'){menu(!$('#nav').classList.contains('visible'));return}
  if($('#nav').classList.contains('visible'))menu(false);
  if(!btn)return;
  if(btn.id==='lang'){
    const section=$('nav .active').hash;
    const opened=Array.from(document.querySelectorAll('details'),e=>e.open);
    const offset=$(section).getBoundingClientRect().top;
    chinese=!chinese;
    render();
    document.querySelectorAll('details').forEach((e,i)=>e.open=opened[i]);
    window.scrollBy({top:$(section).getBoundingClientRect().top-offset,behavior:'instant'});
    $('#lang').focus({preventScroll:true});
  }
  if(btn.dataset.modal)showModal(btn.dataset.modal);
  if(btn.id==='close')viewer.close();
  if(btn.id==='step')lockStep(Number(btn.dataset.next));
  if(btn.dataset.stage!==undefined){
    document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
    document.querySelectorAll('.bar').forEach(bar=>{
      const value=Number(bar.dataset.scores.split(',')[+btn.dataset.stage]);
      bar.querySelector('b').textContent=value.toFixed(3);
      bar.querySelector('i').style.width=value*100+'%';
    });
  }
  if(btn.id==='copy'){
    try{await navigator.clipboard.writeText(email);$('#message').textContent=L('Copied','已复制')}
    catch{window.getSelection().selectAllChildren($('.contact a'));$('#message').textContent=L('Select & copy','请复制')}
    setTimeout(()=>$('#message').textContent='',2300);
  }
});

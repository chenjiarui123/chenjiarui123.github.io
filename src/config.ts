export const siteConfig = {
  name: "SeeJayR",
  title: "构建者 / 分享者",
  description:
    "SeeJayR 的个人主页，记录我在 AI 时代持续构建、学习和分享的过程。",
  accentColor: "#0f766e",
  social: {
    email: "1427907383@qq.com",
    github: "https://github.com/chenjiarui123",
  },
  hero: {
    intro: "我在 AI 时代持续构建、学习、记录。",
    summary:
      "比起花哨排版，我更想用真实作品、清晰表达和持续行动，让别人记住我。",
  },
  about: [
    "我把个人主页当作一个持续更新的工作台，而不是一张一次性的在线简历。",
    "这里会放真正能代表我的东西：做过的项目、正在形成的判断，以及我如何把想法变成可以展示的结果。",
  ],
  projects: [
    {
      name: "SeeJayR Homepage",
      description:
        "用 Astro、Tailwind 和 GitHub Pages 搭起这一个人主页，把空仓库变成可持续迭代的个人阵地。",
      link: "https://github.com/chenjiarui123/chenjiarui123.github.io",
      skills: ["Astro", "Tailwind", "GitHub Pages"],
    },
    {
      name: "更多项目整理中",
      description:
        "我不会为了凑数堆案例。接下来会补上真正经得起追问的 AI 实验、自动化流程和工具项目。",
      skills: ["In Progress"],
    },
  ],
  now: [
    "把零散想法尽快做成能运行、能展示的小作品。",
    "用 AI 工具提升构思、实现和表达效率，而不是只停留在概念层。",
    "持续整理作品、笔记和经历，让输出越来越言之有物。",
  ],
  contact:
    "如果你想看看我最近在做什么，或者想聊项目、合作和成长路径，欢迎直接联系我。",
} as const;

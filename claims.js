// Everything you might want to edit is here. To add a claim, copy one block and change it.
//
// verdict: 'useful' or 'hype'
// lesson:  the warning sign (hype) or good sign (useful) to remember
// Reword real posts so nobody is singled out, and link a source for every verdict.
window.HYPE_GAME = {
  sourcesChecked: 'December 22, 2026',

  claims: [
    {
      claim: 'My AI trading bot won every single trade in its first week.',
      verdict: 'hype',
      why: 'The post behind this one was using pretend money. One good week on paper isn’t a track record. The US regulator for these markets says the technology can’t predict the future or sudden market changes.',
      lesson: 'A tiny test, or no real money at stake.',
      source: 'US Commodity Futures Trading Commission', url: 'https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/AITradingBots.html'
    },
    {
      claim: 'This AI app writes up your meeting notes without an internet connection.',
      verdict: 'useful',
      why: 'It exists. Google released AI Edge Foresight in October 2026, and it runs on your own computer. The catch: it’s experimental, and it’s a Mac app.',
      lesson: 'It names the maker, and you can test it yourself.',
      source: 'Notebookcheck', url: 'https://www.notebookcheck.net/Google-AI-Edge-Foresight-Offline-AI-for-meeting-notes-on-Mac.1418337.0.html'
    },
    {
      claim: 'Get the paid AI tool for free. Just download this unofficial version.',
      verdict: 'hype',
      why: 'Would you let a stranger set up your work laptop? In 2026, researchers found a “free” AI app that was really built to steal passwords and logins. Not every unofficial tool is malware, but you can’t tell from the post.',
      lesson: 'A paid product, free, from someone who doesn’t make it.',
      source: 'Help Net Security', url: 'https://www.helpnetsecurity.com/2026/09/01/revstealer-malware-claude-opus-5-github/'
    },
    {
      claim: 'Run dozens of AI video channels on autopilot and collect the ad money.',
      verdict: 'hype',
      why: 'YouTube doesn’t allow mass-produced, generic or repetitive videos to earn ad money. AI can help you make videos. But you still have to add something of your own.',
      lesson: 'Income on autopilot, with nobody checking the work.',
      source: 'YouTube Help', url: 'https://support.google.com/youtube/answer/1311392?hl=en'
    },
    {
      claim: 'Stanford put a whole AI course online, and you can follow it for free.',
      verdict: 'useful',
      why: 'True. The lectures for CS193T: Thinking with AI are on YouTube, and the assignments are on the course website. The catch: you’re on your own, with no support from the course staff.',
      lesson: 'It links to the original, and the original says the same thing.',
      source: 'Stanford University', url: 'https://web.stanford.edu/class/cs193t/'
    },
    {
      claim: 'These prompts will write your entire thesis, sources included.',
      verdict: 'hype',
      why: 'Check those sources. In a 2023 study, 18% of the citations GPT-4 wrote were made up. For the older GPT-3.5 it was 55%. Newer tools may do better, but your name is still the one on the cover.',
      lesson: 'It promises the whole job, with no mention of review.',
      source: 'Scientific Reports', url: 'https://www.nature.com/articles/s41598-023-41032-5'
    },
    {
      claim: 'AI can check your code for security holes, then double-check its own findings.',
      verdict: 'useful',
      why: 'True. Cloudflare shares a free tool that does this. The catch: a full audit can cost $17–51 in AI usage, and Cloudflare calls the findings strong leads, not proof. A person still has to confirm them.',
      lesson: 'The maker tells you the limits and the cost.',
      source: 'Cloudflare on GitHub', url: 'https://github.com/cloudflare/security-audit-skill'
    },
    {
      claim: 'Cancel your financial adviser. These 10 prompts do the same job.',
      verdict: 'hype',
      why: 'AI can help you prepare better questions. It can’t take responsibility for the answers. US regulators warn against relying only on AI for investment decisions, because its information can be inaccurate, incomplete or misleading.',
      lesson: 'It replaces an expert, but nobody owns the mistakes.',
      source: 'FINRA', url: 'https://www.finra.org/investors/insights/artificial-intelligence-and-investment-fraud'
    },
    {
      claim: 'OpenAI gives some people six months of ChatGPT Pro for free.',
      verdict: 'useful',
      why: 'Sounds like a scam, but it’s real. It’s for people who maintain open source software, meaning free code that anyone can use. The catch: you have to apply, and OpenAI decides who gets it.',
      lesson: 'The offer is on the company’s own website, with its conditions.',
      source: 'OpenAI', url: 'https://developers.openai.com/community/codex-for-oss'
    },
    {
      claim: 'AI can read a candidate’s face and tell you how they really feel.',
      verdict: 'hype',
      why: 'Microsoft stopped offering general-purpose emotion reading in its face technology. One reason: experts don’t even agree on how to define “emotions”. Please don’t hire this way.',
      lesson: 'It claims to measure something people can’t agree on.',
      source: 'Microsoft Azure', url: 'https://azure.microsoft.com/en-us/blog/responsible-ai-investments-and-safeguards-for-facial-recognition/'
    }
  ],

  // Listed from the highest score to the lowest. The first one the visitor reaches is used.
  results: [
    { minimum: 9, title: 'Nothing gets past you', text: 'You should be reviewing the vendor pitches.' },
    // Voting “hype” every time scores 6, so this has to start above that.
    { minimum: 7, title: 'Good instincts', text: 'You caught most of it. The rest is a checklist away.' },
    { minimum: 0, title: 'The hype got you', text: 'It happens. These posts are written to be believed. Keep the list below handy.' }
  ]
};

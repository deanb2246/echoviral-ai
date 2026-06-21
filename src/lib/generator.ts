import { execute } from './db';
import { v4 as uuidv4 } from 'uuid';

export async function generateKitAssets(kitId: string, title: string, sourceUrl: string) {
  // In a real app, we would fetch a transcript and call an LLM here.
  // For now, we'll generate high-quality demo assets based on the team's logic.
  
  const author = "EchoViral Creator";
  
  const assets = [
    {
      platform: "Newsletter",
      type: "Draft",
      content: `**Subject:** Why your "Viral Hooks" are failing (and how to fix them)

Hi [Reader],

Stop trying to go viral. Start trying to be useful.

I just finished listening to the latest breakdown on "${title}", and it’s a total game-changer for anyone struggling with low retention.

The core message? If you stop a scroll but don't solve a problem, you’re just noise.

### 🚀 Key Takeaways:
- **The Utility Anchor:** Every post needs one specific takeaway that a viewer can use within 5 minutes.
- **Retention > Reach:** The algorithms prioritize repeat visitors over one-off viral hits.
- **Problem-Solving Content:** Shift from "Look at me" to "Here is how you solve X."

### 💡 The Deep Dive: The Utility Anchor
The "Utility Anchor" is the "so what?" of your content. Before you hit publish, ask yourself: *What is the one thing my audience can DO right now because of this?* If you can't answer that in one sentence, your content is floating. Anchor it in value, and the growth will follow.

### 🛠 Actionable Advice:
1. **Audit your last 3 posts:** Identify the "Utility Anchor" in each. If it’s missing, rewrite the conclusion.
2. **The 5-Minute Rule:** Ensure your next piece of content teaches something that can be implemented in under 5 minutes.

You can catch the full episode here: ${sourceUrl}

Cheers,
The EchoViral Team`
    },
    {
      platform: "X",
      type: "Thread",
      content: `Stop chasing the "Viral Hook." 

You're just creating noise.

In 2026, the only thing that builds a brand is the **Utility Anchor.**

Here is the strategy we use to turn "scrollers" into "subscribers": 🧵

1/ The Hook is 80% of the battle.
On TikTok, you have 3 seconds. On X, you have 1 line.
If you don't grab them immediately, the rest of your value doesn't matter.

2/ Stop explaining. Start claiming.
Bold claims backed by utility win every time.

3/ Every post needs a "Utility Anchor".
It's the one thing your audience can DO within 5 minutes of reading.

4/ Retention > Reach.
The algorithm favors repeat visitors. Actionable value brings them back.

5/ Audit your content.
If you can't state the specific takeaway in one sentence, don't post it.

6/ The 5-Minute Rule.
Teach something small, fast, and implementation-ready.

7/ Want the full breakdown of "${title}"? 
Check it out here: ${sourceUrl}`
    },
    {
      platform: "LinkedIn",
      type: "Thought Leader Post",
      content: `**Hook:** Retention is the new Reach.

The biggest mistake I see creators making right now is chasing the algorithm instead of chasing the problem.

In the latest session on "${title}", we broke down why 'Utility-First' content is the only way to build a sustainable personal brand.

Key takeaway: Your audience doesn't want to be entertained; they want to be empowered.

If you stop a scroll but don't solve a problem, you’re just noise.

#ContentStrategy #PersonalBranding #EchoViral`
    },
    {
      platform: "Short-Form Video",
      type: "Script: The Big Myth",
      content: `- SCRIPT #1: The "Big Myth"
- HOOK (0-3s): Stop posting every day just to "stay consistent". It’s killing your brand.
- VISUAL CUE: [Text overlay: CONSISTENCY IS A TRAP]
- BODY (15-45s): Everyone tells you consistency is king. But if you're posting low-value content just to hit a quota, you're training your audience to ignore you. High quality beats high frequency every time. One "Utility-First" post a week is worth ten "Check-in" posts.
- CTA: Want the full strategy from "${title}"? Link in bio.`
    },
    {
      platform: "LinkedIn",
      type: "Value Listicle Post",
      content: `### 5 Ways to Implement "Utility-First" Content Today 🚀

Most creators are leaving 90% of their value on the table. Here is how to fix it:

1. **Find your Utility Anchor:** What is the one thing they can DO?
2. **Cut the Fluff:** If a sentence doesn't support the anchor, delete it.
3. **Use the 5-Minute Rule:** Teach a skill that's fast to implement.
4. **Prioritize Retention:** Build for repeat visitors, not one-off hits.
5. **CTA with Context:** Don't just link; explain WHY they need the full video.

**Implementation Tip:** Audit your last 3 posts. If you can't find a clear takeaway, rewrite the conclusion.

Want the full deep dive into "${title}"?
Watch the full breakdown here: ${sourceUrl}

#ContentMarketing #PersonalBrand #EchoViral`
    },
    {
      platform: "Short-Form Video",
      type: "Script: The How-To",
      content: `- SCRIPT #2: The "How-To"
- HOOK (0-3s): Here is a 3-step process to double your content retention.
- VISUAL CUE: [Text: 3 STEPS TO 2X RETENTION]
- BODY (15-45s): Step 1: Identify your "Utility Anchor"—the one thing your audience can do right now. Step 2: Cut every sentence that doesn't lead to that anchor. Step 3: End with a "5-Minute Win"—a task they can finish before the next scroll.
- CTA: I break this down step-by-step in the full video on "${title}". Check it out.`
    },
    {
      platform: "Short-Form Video",
      type: "Script: The Contrarian",
      content: `- SCRIPT #3: The "Contrarian"
- HOOK (0-3s): Your viral hook is actually hurting your brand.
- VISUAL CUE: [Text: VIRAL HOOKS ARE KILLING YOU]
- BODY (15-45s): Everyone is obsessed with "stopping the scroll". But if you stop the scroll and then deliver zero utility, you're just annoying your audience. In 2026, the algorithm values trust over views. Stop trying to be "viral" and start trying to be "essential".
- CTA: See the full argument in my latest piece: "${title}".`
    }
  ];

  for (const asset of assets) {
    const id = uuidv4();
    await execute(
      `INSERT INTO kit_assets (id, kit_id, platform, type, content) 
       VALUES ('${id}', '${kitId}', '${asset.platform}', '${asset.type}', '${asset.content.replace(/'/g, "''")}')`
    );
  }

  await execute(`UPDATE kits SET status = 'completed' WHERE id = '${kitId}'`);
}

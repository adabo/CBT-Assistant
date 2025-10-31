// distortions.js - Cognitive distortion definitions

const distortions = {
    "All-or-Nothing Thinking": {
        preview: "Seeing things in black and white categories",
        description: "You see things in black-and-white categories. If your performance falls short of perfect, you see yourself as a total failure.",
        example: "I got a B on the test, so I'm a terrible student. There's no middle ground - either I'm perfect or I'm worthless.",
        why: "Reality exists on a spectrum. Most things aren't all good or all bad - they're somewhere in between. A B is still a good grade that shows effort and learning."
    },
    
    "Overgeneralization": {
        preview: "Seeing a single event as a never-ending pattern",
        description: "You see a single negative event as a never-ending pattern of defeat. You use words like 'always' or 'never' when thinking about it.",
        example: "I didn't get the job. I'll never find work. I always fail at interviews.",
        why: "One instance doesn't define a pattern. Each situation is unique with different variables. One job rejection doesn't predict all future outcomes."
    },
    
    "Mental Filter": {
        preview: "Picking out negatives and dwelling on them",
        description: "You pick out a single negative detail and dwell on it exclusively, so your vision of reality becomes darkened, like a drop of ink discoloring a glass of water.",
        example: "I got 9 compliments and 1 criticism at my performance review. All I can think about is that one negative comment.",
        why: "Focusing only on negatives while filtering out positives gives you an inaccurate view of the situation. The ratio was 9:1 positive, but you're treating it like 0:10."
    },
    
    "Disqualifying the Positive": {
        preview: "Rejecting positive experiences",
        description: "You reject positive experiences by insisting they 'don't count' for some reason. This maintains a negative belief despite contradictory evidence.",
        example: "Sure, they said I did well on the presentation, but they were just being nice. They didn't really mean it.",
        why: "Dismissing genuine positives prevents you from having a balanced perspective and recognizing your actual accomplishments. Why would their praise be less valid than your self-criticism?"
    },
    
    "Jumping to Conclusions": {
        preview: "Making negative interpretations without facts",
        description: "You make negative interpretations even though there are no definite facts that convincingly support your conclusion. Two forms: Mind Reading and Fortune Telling.",
        example: "They haven't texted me back yet. They must be angry with me. (Mind Reading) | This presentation is going to be a disaster. (Fortune Telling)",
        why: "You're not psychic. There could be dozens of explanations that have nothing to do with your assumptions. They might be busy, phone died, or just haven't seen the message yet."
    },
    
    "Magnification": {
        preview: "Blowing things out of proportion",
        description: "You expect disaster to strike, no matter what. You magnify the importance of problems and minimize your ability to cope. Also called 'catastrophizing.'",
        example: "If I fail this test, I'll never get into college, I'll end up homeless, and my life will be ruined forever.",
        why: "It assumes the worst-case scenario is inevitable and ignores other, more likely outcomes. It also underestimates your resilience and ability to handle challenges. One test doesn't determine your entire life trajectory."
    },
    
    "Minimization": {
        preview: "Shrinking the importance of positive things",
        description: "You inappropriately shrink things until they appear tiny (your own desirable qualities or others' imperfections).",
        example: "Sure I finished the project on time, but anyone could have done that. It's not a big deal.",
        why: "You're devaluing your actual accomplishments and efforts. If it was so easy, why don't more people do it? Your achievements deserve recognition."
    },
    
    "Emotional Reasoning": {
        preview: "Assuming feelings reflect reality",
        description: "You assume that your negative emotions necessarily reflect the way things really are: 'I feel it, therefore it must be true.'",
        example: "I feel like an idiot, so I must be one. I feel overwhelmed, so this problem must be impossible to solve.",
        why: "Emotions are valid, but they're not facts. Feelings can be based on distorted thoughts rather than reality. Feeling stupid doesn't make you stupid - it just means you're having that emotion right now."
    },
    
    "Should Statements": {
        preview: "Criticizing yourself or others with 'should'",
        description: "You try to motivate yourself with 'shoulds' and 'shouldn'ts,' as if you need to be whipped before you'll do anything. The emotional consequence is guilt. When directed at others, you feel anger and frustration.",
        example: "I should be working harder. I shouldn't feel this way. I must be more productive. They should have known better.",
        why: "Should statements create unrealistic standards and set you up for failure and self-criticism. They assume there's only one 'right' way to be or act, ignoring context and human limitations."
    },
    
    "Labeling": {
        preview: "Attaching a negative label to yourself",
        description: "This is an extreme form of overgeneralization. Instead of describing an error, you attach a negative label to yourself or others: 'I'm a loser' instead of 'I made a mistake.'",
        example: "I made a mistake on the report. I'm such a loser and a failure. | They cut me off in traffic - what a complete jerk!",
        why: "You're reducing complex humans (including yourself) to a single characteristic based on one action. One mistake doesn't define your entire identity. You are not your mistakes."
    },
    
    "Personalization": {
        preview: "Blaming yourself for things outside your control",
        description: "You see yourself as the cause of some negative external event for which you were not primarily responsible. You assume everything is about you.",
        example: "My team lost the game because I missed that one shot. My friend is sad today - I must have done something wrong.",
        why: "You're overestimating your influence and ignoring all the other factors that contributed to the outcome. A game has many plays, and your friend's mood could be affected by countless things unrelated to you."
    },
    
    "Control Fallacies": {
        preview: "Feeling entirely responsible or entirely powerless",
        description: "You feel externally controlled (helpless victim of fate) or internally controlled (responsible for everyone's pain and happiness).",
        example: "I can't help the way I am, it's just my personality. (External) | If my family isn't happy, it's my fault. I should be able to fix everything. (Internal)",
        why: "Reality is between these extremes. You have agency over your choices and responses, but you're not responsible for everything that happens to you or others. Some things are within your control, others aren't."
    },
    
    "Fallacy of Fairness": {
        preview: "Expecting life to be fair",
        description: "You feel resentful because you think you know what's fair, but other people won't agree with you.",
        example: "It's not fair that they got promoted and I didn't. I worked just as hard.",
        why: "Life isn't always fair, and everyone has different definitions of fairness. Fixating on fairness leads to resentment without changing the situation. Focus on what you can control and your own growth."
    },
    
    "Blaming": {
        preview: "Holding others responsible for your pain",
        description: "You hold other people responsible for your pain, or take the other track and blame yourself for every problem.",
        example: "My life would be fine if my parents had raised me better. Everything wrong is their fault. | This relationship failed because I'm fundamentally broken.",
        why: "While others' actions can affect you, you're responsible for your own responses and growth. And blaming yourself for everything ignores external factors and others' agency. Responsibility is usually shared."
    },
    
    "Heaven's Reward Fallacy": {
        preview: "Expecting sacrifice to pay off automatically",
        description: "You expect your sacrifice and self-denial to pay off, as if someone is keeping score. You feel bitter when the reward doesn't come.",
        example: "I've been so good and worked so hard. Why isn't life rewarding me? What's the point if nothing good happens?",
        why: "There's no cosmic scorekeeper. Doing the right thing is its own reward, and outcomes depend on many factors beyond virtue. Setting expectations of automatic rewards leads to disappointment and resentment."
    }
};

// Helper function to get all distortion names
function getDistortionNames() {
    return Object.keys(distortions);
}

// Helper function to search distortions by partial match
function findDistortion(searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    
    if (!term) return null;
    
    for (const [name, data] of Object.entries(distortions)) {
        if (name.toLowerCase().includes(term)) {
            return { name, ...data };
        }
    }
    
    return null;
}

// Helper function to get random distortion (for educational purposes)
function getRandomDistortion() {
    const names = getDistortionNames();
    const randomName = names[Math.floor(Math.random() * names.length)];
    return { name: randomName, ...distortions[randomName] };
}

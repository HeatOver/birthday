
const dialogues = [
  {
    name: "RANDOM CAT",
    text: "Hello! I've never seen you around here before. Who are you?"
  },
  {
    name: "YOU",
    text: "My name is Husna! I've come here to visit my brother's house"
  },
  {
    name: "RANDOM CAT",
    text: "Appi??! Is that really you?"
  },
  {
    name: "RANDOM CAT",
    text: "Forgive me, my lady. I didn't recognize you at first sight."
  },
  {
    name: "YOU",
    text: "It's alright, don't apologize. Who are you, and how do you know me?"
  },
  {
    name: "RANDOM CAT",
    text: "My name is Marquis. I'm Aarav's pet."
  },
  {
    name: "MARQUIS",
    text: "He told me all about you and mentioned that you were coming to visit us today!"
  },
  {
    name: "MARQUIS",
    text: "I'm so happy you're here! Thank you for coming!"
  },
  {
    name: "YOU",
    text: "I'm happy to meet you too!"
  },
  {
    name: "YOU",
    text: "Are you heading somewhere?"
  },
  {
    name: "MARQUIS",
    text: "Yes, my lady. Aarav asked me to pick something up from the delivery shop."
  },
  {
    name: "YOU",
    text: "Oh, I see! I'm a little confused about where Aarav's house is."
  },
  {
    name: "MARQUIS",
    text: "No worries! The shop is nearby, so let's pick up the parcel first. Then we can head home together"
  },
  {
    name: "YOU",
    text: "Alright, let's go!"
  },
];

const scene2Dialogues = [
  {
    name: "MARQUIS",
    text: "Oh no, my lady! There's a snake blocking our path. It looks dangerous."
  },
  {
    name: "YOU",
    text: "Oh no! What should we do now?"
  },
  {
    name: "MARQUIS",
    text: "Don't worry, my lady. I'll protect you from the snake. Just wait here!"
  },
];

const scene3Dialogues = [
  {
    name: "MARQUIS",
    text: "I killed the snake! Now the path is clear."
  },
  {
    name: "YOU",
    text: "Thank you for being so protective of me!"
  },
  {
    name: "MARQUIS",
    text: "I'll always protect you, my lady. Let's keep moving we're almost there!"
  },
];

const scene3SittingDialogues = [
  {
    name: "MARQUIS",
    text: "Finally, we've arrived! Now we just need to pick up the parcel."
  },
  {
    name: "MARQUIS",
    text: "Oh wait! I forgot the parcel code!!"
  },
  {
    name: "MARQUIS",
    text: "Without the code, we won't be able to collect the parcel!"
  },
  {
    name: "MARQUIS",
    text: "I only remember that the code started with a 0. Help me find the code"
  },

  ];

  const parcelUnlockedDialogues = [
  {
    name: "MARQUIS",
    text: "That's the correct code! Thank you so much, my lady. You're the best!"
  },

  {
    name: "GAME",
    text: "Marquis has received the parcel!"
  },
  {
    name: "MARQUIS",
    text: "Alright, let's head home now!"
  },

];

const scene4Dialogues = [
  {
    name: "MARQUIS",
    text: "What just happened? Where are we??"
  },
  {
    name: "MARQUIS",
    text: "My lady! Where are you? Are you alright?"
  },
  {
    name: "YOU",
    text: "I don't know where I am! I can only hear you!"
  },
];

const startingDialogues = [
  {
    name: "MARQUIS",
    text: "it's Aarav's memory!"
  },
];

const memoryEndingDialogues = [
  {
    name: "MARQUIS",
    text: "Oh, WE ARE BACK !!"
  },
  {
    name: "YOU",
    text: "Yea."
  },
  {
    name: "MARQUIS",
    text: "They were all Aarav's memories!"
  },
  {
    name: "MARQUIS",
    text: "He never told me anything about this!"
  },
  {
    name: "MARQUIS",
    text: "Man, This guy made so many mistakes."
  },
  {
    name: "MARQUIS",
    text: "He regrets everything he did. That's why he hasn't spoken to either of you in 2 years."
  },
  {
    name: "YOU",
    text: "We forgave him a long time ago, but he still couldn't stop regretting it?"
  },
  {
    name: "MARQUIS",
    text: "I think he feels too guilty,"
  },
  {
    name: "MARQUIS",
    text: "wondering how he could have done something like that to the people he loved the most."
  },
  {
    name: "MARQUIS",
    text: "After seeing all these memories, I'm suprised how he went so long without talking to you both."
  },
  {
    name: "MARQUIS",
    text: "My lady, don't worry, Let's reach home first"
  },
];

const scene5Dialogues = [
  {
    name: "MARQUIS",
    text: "Alright, we're here!"
  },
  {
    name: "MARQUIS",
    text: "Let's go inside quickly and see what he's doing!"
  },
];

const scene6Dialogues = [
  {
    name: "AARAV",
    text: "Is that you Appi??"
  },
  {
    name: "YOU",
    text: "Obviously, it's me!"
  },
  {
    name: "YOU",
    text: "How are you?"
  },
  {
    name: "AARAV",
    text: "I can't believe it's really you! I'm so happy to see you!"
  },
  {
    name: "YOU",
    text: "You dumbo! You could've just messaged me if you missed me that much!"
  },
  {
    name: "AARAV",
    text: "I.. I just could'nt bring myself to message you after everything I've done"
  },
  {
    name: "AARAV",
    text: "I don't know appi what happened to me. I was never like that.."
  },
  {
    name: "AARAV",
    text: "I just don't know what came over me. Please forgive me for everything I've done."
  },
  {
    name: "AARAV",
    text: "I know you both already forgave me a long time ago. but i still can't help feeling guilty"
  },
  {
    name: "AARAV",
    text: "I just don't know what came over me. Please forgive me for everything I've done."
  },
  {
    name: "YOU",
    text: "It's Okay Aarav, Calm down!"
  },
  {
    name: "YOU",
    text: "Don't feel bad, Aarav. Everyone makes mistakes. Just learn from them and don't repeat them."
  },
];

const scene6EndingDialogues = [
  {
    name: "AARAV",
    text: "Thank you so much, Appi! Thank you, thank you, thank you!"
  },
  {
    name: "AARAV",
    text: "Even after everything that happened, you still forgave me. Thank you so much!"
  },
  {
    name: "AARAV",
    text: "You're the Best thing that's ever happened to me."
  },
  {
    name: "AARAV",
    text: "And no one could ever take your place! T_T"
  },
];

const scene6StandingDialogues = [
  {
    name: "AARAV",
    text: "Appi, do you like the decorations?"
  },
  {
    name: "YOU",
    text: "Yes! It looks amazing!"
  },
  {
    name: "AARAV",
    text: "Where's Marquis? I asked him to pick up a parcel."
  },
  {
    name: "MARQUIS",
    text: "Yes, I have it! We brought the parcel back."
  },
  {
    name: "AARAV",
    text: "Appi open the parcel!"
  },
];

const scene6CakeDialogues = [
  {
    name: "AARAV",
    text: "Tadaaa!!"
  },
  {
    name: "YOU",
    text: "It's a red valvet cake!"
  },
  {
    name: "AARAV",
    text: "Yes! I remembered how much you love this cake, so i ordered it!"
  },
  {
    name: "AARAV",
    text: "Alright then, let's celebrate!"
  },
];



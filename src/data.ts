import { UserCustomData } from './types';

export const INITIAL_CUSTOM_DATA: UserCustomData = {
  friendName: "Sakshi",
  yourName: "Sakshi",
  relationshipName: "partners in crime 💖",
  accentPalette: "pink-lavender",
  
  memoryPhotos: [
    {
      id: "m1",
      url: "/src/assets/images/mirror_shopping_1780239116225.png",
      caption: "Our shopping spree mirror selfie together! Look at those beautiful happy faces.",
      category: "Shopping Spree"
    },
    {
      id: "m2",
      url: "/src/assets/images/mirror_restroom_1780239139248.png",
      caption: "Restroom mirror selfie looking absolutely gorgeous and stylish side-by-side!",
      category: "Cozy Vibe"
    },
    {
      id: "m3",
      url: "/src/assets/images/park_flower_1780239158639.png",
      caption: "Dressing your gorgeous hair with a lovely pink flower under the shading tree in the park. Absolute peace.",
      category: "Golden Hour"
    },
    {
      id: "m4",
      url: "/src/assets/images/food_platter_1780239179823.png",
      caption: "Eating our favorite pizza, panini grilled sandwiches, and french fries at our favorite cafe!",
      category: "Food Dates"
    },
    {
      id: "m5",
      url: "/src/assets/images/cozy_selfie_1780239202587.png",
      caption: "That beautiful warm moment we captured, smiling warmly next to the window. You look stunning!",
      category: "Double Selfie"
    }
  ],

  compliments: [
    {
      id: "c1",
      text: "You make the entire world feel lighter just by being in it. Your calm energy is literally therapeutic.",
      icon: "Sparkles",
      subtitle: "Absolute Brightness"
    },
    {
      id: "c2",
      text: "We can literally talk about absolutely nothing for 4 hours, and it still counts as the highlight of my week.",
      icon: "Heart",
      subtitle: "Comfort Companion"
    },
    {
      id: "c3",
      text: "Your kindness is completely legendary. You care so deeply for others, even when you are exhausted.",
      icon: "Flower",
      subtitle: "Golden Heart"
    },
    {
      id: "c4",
      text: "You possess a secret, quiet strength. No matter what comes your way, you breathe through it and grow wiser.",
      icon: "Shield",
      subtitle: "Silent Resilience"
    },
    {
      id: "c5",
      text: "Your sense of humor is unmatched. Your quick wit has saved me from awkward situations more times than I can count.",
      icon: "Smile",
      subtitle: "Humor Champion"
    },
    {
      id: "c6",
      text: "You are my ultimate safety officer. When I am with you, I feel completely accepted, flaws and all.",
      icon: "Sun",
      subtitle: "Safe Space"
    }
  ],

  timeline: [], // Friendship timeline is removed from UI as requested

  envelopes: [
    {
      id: "e1",
      title: "A Letter of Pure Gratitude",
      emoji: "💌",
      content: "Thank you for holding my hand when the world got confusing. You've never judged me, never turned away when things were messy, and always made sure I ate food. You are, without a single doubt, my favorite person in the stellar universe.",
      style: "lavender"
    },
    {
      id: "e2",
      title: "A Reminder for Dark Days",
      emoji: "🌟",
      content: "Hey, just in case you forgot: you are incredibly resilient. What you're worrying about right now is just temporary. Take a long, deep breath. You've overcome 100% of your hardest days. Let's conquer this, too. Call me if you need me to yell at the rain for you.",
      style: "sky"
    },
    {
      id: "e3",
      title: "Our Secret Pledge",
      emoji: "🤝",
      content: "No matter where life carries us, how many miles away we end up, or how busy our schedules get, the 'Best Friend Hotline' is open 24/7. Your problems are my problems, and your celebrations are my celebrations. Always and forever.",
      style: "pink"
    },
    {
      id: "e4",
      title: "A Secret Confession",
      emoji: "🥳",
      content: "I love you but I never confess.",
      style: "mint"
    }
  ],

  wheelItems: [
    {
      id: "w1",
      type: "Random Wish",
      title: "Spontaneous Road Trip",
      content: "I hope we go on a long, spontaneous road trip, singing bad lyrics at the top of our lungs with no final destination!",
      emoji: "🚗"
    },
    {
      id: "w2",
      type: "Random Wish",
      title: "Adjacent Beach Houses",
      content: "I hope we reside in adjacent beach houses with a shared glass bridge, driving a yellow golf cart to buy smoothies!",
      emoji: "🏖️"
    },
    {
      id: "w3",
      type: "Random Wish",
      title: "MasterChef Baking Fiasco",
      content: "I hope we attempt baking extremely complicated masterchef desserts again and make a total historic mess of the kitchen!",
      emoji: "🍪"
    },
    {
      id: "w4",
      type: "Random Wish",
      title: "Moonlight Stargazing",
      content: "I hope we run around the starry quiet empty streets under the moonlight and look up at a sky full of real glittering constellations!",
      emoji: "🌌"
    },
    {
      id: "w5",
      type: "Random Wish",
      title: "Matching Tattoos",
      content: "I hope we get cute, tiny minimalist tattoos together one day to officially seal our telepathic forever bond!",
      emoji: "🎨"
    },
    {
      id: "w6",
      type: "Random Wish",
      title: "Opening a Secret Cafe",
      content: "I hope we open a secret cozy flower greenhouse cafe where we can eat fresh waffles and gossip for hours every evening!",
      emoji: "☕"
    }
  ],

  scrapbook: [
    {
      id: "s1",
      title: "Your Heart of Pure Gold 🌟",
      note: "Sakshi, you care so deeply about everyone around you. Your kind spirit and willingness to help is complete legend status. You have this unmatched, beautiful warmth that immediately makes everyone around you feel comfortable, accepted, and loved.",
      photoUrl: "/src/assets/images/cozy_selfie_1780239202587.png",
      stickers: ["💖", "✨", "🌸"],
      bgStyle: "pink"
    },
    {
      id: "s2",
      title: "Your Cozy Aesthetic Vibe 💅",
      note: "The signature way you combine cute pastel outfits, curate wonderful playlist tracks, and still look absolutely gorgeous even on zero hours of sleep in oversized warm hoodies and sweatshirts. Your aesthetic taste is absolutely stunning!",
      photoUrl: "/src/assets/images/mirror_shopping_1780239116225.png",
      stickers: ["🐸", "🌈", "👗"],
      bgStyle: "lavender"
    },
    {
      id: "s3",
      title: "Your Silent, Fierce Strength 💪",
      note: "You possess a quiet, incredible strength. No matter what worries or challenges life throws your way, you breathe through them, grow wiser, and stand back up stronger every single time. I am incredibly proud of the human you are!",
      photoUrl: "/src/assets/images/park_flower_1780239158639.png",
      stickers: ["👑", "🦁", "🔥"],
      bgStyle: "warm"
    }
  ],

  happiness: [
    {
      id: "h1",
      message: "Take a deep breath. Exhale the storm, inhale the calm. Everything is unfolding exactly as it should.",
      illustration: "🌸",
      actionText: "Send me a hug!"
    },
    {
      id: "h2",
      message: "You are doing incredibly well. Even if all you did today was survive, that is of tremendous value. I am proud of you.",
      illustration: "🧸",
      actionText: "Get an ice cream voucher next time we meet!"
    },
    {
      id: "h3",
      message: "Sending a massive mental hug across the waves! Let's schedule a chat and order extra fries immediately.",
      illustration: "🍟",
      actionText: "Claim a midnight snack date!"
    },
    {
      id: "h4",
      message: "If you feel small today, remember that you are the giant shining sun in my small corner of the internet.",
      illustration: "☀️",
      actionText: "Request high-five"
    }
  ],

  quiz: [
    {
      id: "q1",
      question: "What's my favorite color?",
      options: [
        "Light pink or soft red",
        "Clear sky blue",
        "Classic black or dark grey",
        "Cute lavender or violet"
      ],
      correctIndex: 0,
      explanation: "I absolutely adore these colors, and deep down you know how happy they make me!"
    },
    {
      id: "q2",
      question: "What's my favorite food or snack?",
      options: [
        "Spicy hot momos with red chutney",
        "Delicious cheesy loaded pizza",
        "Burgers alongside some peri-peri fries",
        "Sweets, cupcakes and chocolates"
      ],
      correctIndex: 0,
      explanation: "Honestly, any day is a great day when momos or cheesy snacks are involved!"
    },
    {
      id: "q3",
      question: "What's my dream travel destination?",
      options: [
        "A cozy cottage in the green mountains",
        "Relaxing sand beaches under the sun",
        "Romantic historic European cities",
        "Exploring lively, colorful shopping streets"
      ],
      correctIndex: 2,
      explanation: "I always dream of exploring cafes and lanes over there. And we will go there together!"
    },
    {
      id: "q4",
      question: "What's my favorite hobby?",
      options: [
        "Listening to soft acoustic melodies",
        "Watching cute romantic comedy shows",
        "Trying out beautiful visual outfits",
        "Chatting and sharing goofy memes with you"
      ],
      correctIndex: 3,
      explanation: "Sharing goofy gossip and laughing together is literally my ultimate daily hobby!"
    },
    {
      id: "q5",
      question: "What's something I always talk about?",
      options: [
        "Crazy thoughts that hit me at 3 AM",
        "Exciting outfits and visual fashion trends",
        "Goals, hopes and dreams for the future",
        "The latest rumors or funny memes"
      ],
      correctIndex: 2,
      explanation: "No matter how repetitive I grow, you listen to my future plans as if they are movies! Thanks yaar."
    },
    {
      id: "q6",
      question: "What's my most-used phrase or word?",
      options: [
        "Literally",
        "I mean",
        "Yaar / Bro",
        "Achaa"
      ],
      correctIndex: 0,
      explanation: "I say this word so many times in every conversation without even realising it!"
    },
    {
      id: "q7",
      question: "What's something that instantly makes me happy?",
      options: [
        "A warm 'get home safe' text message",
        "Eating delicious spicy fast food",
        "Admiring a gorgeous golden sunset",
        "Sharing a deep, silent, snuggly hug"
      ],
      correctIndex: 0,
      explanation: "These small, caring gestures are what make my heart completely melt!"
    },
    {
      id: "q8",
      question: "What's my biggest pet peeve?",
      options: [
        "Getting extremely late responses to text messages",
        "When someone is rude to food delivery helpers",
        "Super loud chewing noises next to me",
        "Losing my key items right before leaving"
      ],
      correctIndex: 0,
      explanation: "These small things can irk me easily, but you are always so patient with my moods."
    },
    {
      id: "q9",
      question: "If I could eat only one thing for a week, what would it be?",
      options: [
        "Fresh creamy cheese pizza",
        "Hot spicy plates of momos",
        "Salty peri-peri french fries",
        "Sweet desserts and ice-cream scoops"
      ],
      correctIndex: 1,
      explanation: "I could survive on this easily every day without ever complaining of boredom!"
    },
    {
      id: "q10",
      question: "What's one thing I'm known for among my friends?",
      options: [
        "Putting together beautiful elegant outfits",
        "Talking non-stop with dramatic hand actions",
        "Always being a deeply caring and loyal listener",
        "Sending twenty separate single-word text notes"
      ],
      correctIndex: 2,
      explanation: "It is my official trademark, and you embrace all my dorky parts fully!"
    }
  ],

  starWishes: [
    {
      id: "sw1",
      title: "A Wish for Joy",
      message: "My biggest wish is that you wake up with a bright smile tomorrow, with no worries on your mind and perfect hair.",
      type: "wish",
      x: 18,
      y: 25,
      size: 16
    },
    {
      id: "sw2",
      title: "An Unforgettable Moment",
      message: "Remember that time on the beach when the wave crashed on our sandcastle and we gasped like we lost real estate?",
      type: "memory",
      x: 42,
      y: 12,
      size: 14
    },
    {
      id: "sw3",
      title: "Simply Admirable",
      message: "I admire how you speak up for what is right, and how you never fail to make people feel included and loved.",
      type: "compliment",
      x: 75,
      y: 18,
      size: 18
    },
    {
      id: "sw4",
      title: "Warmest Thank-You",
      message: "Thank you for listening to my repetitive stories and boring rants, and acting like they were cinematic masterpieces.",
      type: "thanks",
      x: 30,
      y: 55,
      size: 15
    },
    {
      id: "sw5",
      title: "Adventure Ahead",
      message: "To our future backpacking trips, questionable airbnbs, and thousands of gorgeous coffee photo assets!",
      type: "wish",
      x: 62,
      y: 45,
      size: 17
    },
    {
      id: "sw6",
      title: "The Silent Anchor",
      message: "Thank you for just existing. Your presence in my life is a quiet light that helps me choose happiness.",
      type: "thanks",
      x: 88,
      y: 65,
      size: 15
    }
  ],

  reasons: [
    "You are an incredibly active listener and always make me feel fully heard.",
    "Your laugh is genuinely contagious and can instantly lift the entire room.",
    "You remember the tiniest details about things I mentioned weeks ago.",
    "You support my crazy, chaotic ideas instead of immediately telling me I'm nuts.",
    "You share your favorite snacks without hesitation, which is true spiritual love.",
    "You give the warmest, most calming hugs that feel like a peaceful security blanket.",
    "Your sense of humor is perfectly synced with mine—memes hit different with you.",
    "You are brutally honest with me when I need it, but you deliver it with love.",
    "You celebrate my smallest wins as if they were prestigious Nobel Prizes.",
    "You send me the most fitting song recommendations that match my exact moods.",
    "You don't make me feel weird about my odd quirks or strange late-night thoughts.",
    "You are incredibly kind to restaurant servers, animals, and strangers.",
    "You believe in me even when my own self-doubt is screaming at full volume.",
    "You check on me when I suddenly go quiet, showing how much you care.",
    "We can communicate an entire essay with just a quick, knowing look.",
    "You make boring tasks like grocery laundry runs feel like epic daily excursions.",
    "Your energy is safe. I don't have to wear a social mask around you.",
    "You are fiercely protective of the people you genuinely love.",
    "You are always willing to try new crazy restaurants, even if they look questionable.",
    "Your emojis are perfectly selected and tell a story on their own.",
    "You help me rationalise things when my anxiety takes the driver's seat.",
    "You don't hold grudges or let petty misunderstandings get between us.",
    "You've stayed and watched awful, terrible movies with me just to keep me company.",
    "You have a great heart that glows with genuine, pure intentions.",
    "You tolerate my endless voice notes that consist of 80% heavy sighs.",
    "You make the best hot beverages when I feel sick or heartbroken.",
    "You look gorgeous even on zero hours of sleep in oversized sweatshirts.",
    "Your optimism is quiet but extremely contagious on cloudy days.",
    "You share your Netflix, Spotify, or random streaming codes like a true savior.",
    "You always warn me if there's green spinach stuck in my front teeth.",
    "You defend my name in rooms when I'm not there to do it myself.",
    "Your existence alone makes this chaotic world feel a bit more grounded.",
    "You appreciate beautiful sunsets and actually pause to admire them.",
    "You never make friendship feel like a chore or an emotional transaction.",
    "You text me 'get home safe' and genuinely wait up until I reply.",
    "You have the cutest random sneezes that sound like a tiny field mouse.",
    "You are completely unapologetically yourself, which inspires me every single day.",
    "You can take a simple doodle and turn it into a beautiful inside joke.",
    "You listen patiently to my repeated rants about the exact same problem.",
    "Your playlist curation skills are equivalent to a professional DJ.",
    "You remind me to drink water and take care of my physical body.",
    "You have an amazing capacity for forgiveness and emotional growth.",
    "You always have the perfect, cozy reaction to cute animal videos.",
    "You are incredibly creative, even when you try to deny it.",
    "You stay up late with me talking about aliens, spirits, and parallel worlds.",
    "You send the best spontaneous 'thinking of you' texts that arrive right on cue.",
    "You remember which foods I'm sensitive to and double-check ingredients.",
    "You let me play my weird indie songs in the car without complaining.",
    "You value deep conversations over shallow, superficial small talk.",
    "Your smile lights up your eyes, revealing how wonderful you are.",
    "You don't get easily offended when I tease you, because you know it's pure love.",
    "You are the ultimate partner-in-crime for late night ice-cream runs.",
    "You make me feel completely cool, even when I am being insanely dorky.",
    "You hold space for my grief, sadness, and bad moods without getting impatient.",
    "You have a beautiful style that feels completely personal and genuine.",
    "You can find silver linings in situations that look completely hopeless.",
    "You bring out a more adventurous, outgoing version of myself.",
    "You keep my deepest secrets locked in a vault, never to be spoken of.",
    "You send double texts when you're excited, and it's absolutely endearing.",
    "You are incredibly patient with my slow, indecisive ordering habits.",
    "You inspire me to be a kinder, more thoughtful human being.",
    "You don't let distance or busy days change the core strength of our bond.",
    "You look out for my safety and walk on the road-side of the pavement.",
    "You know my precise coffee and tea sugar levels by muscular memory.",
    "You make me laugh so hard that my stomach muscles ache the next morning.",
    "You don’t expect me to be perfect; you celebrate my messy parts too.",
    "You hold your ground when you believe in something, which is so inspiring.",
    "You have an amazing capacity for wonder about life's small pleasant details.",
    "You are the first person I want to text when something cool happens.",
    "You celebrate my hard work, reminding me of the hours I invested.",
    "You show up at my doorstep with pastries when you know I'm having a bad week.",
    "Your perspective is grounded in gentle empathy rather than hasty judgment.",
    "You make standard holiday gatherings feel 10 times more vibrant.",
    "You can laugh at your own clumsy mistakes, making everyone feel relaxed.",
    "You are my absolute, ultimate anchor in a chaotic social storm.",
    "You give honest opinions on my outfits, keeping me from looking ridiculous.",
    "We share a mutual appreciation for beautiful notebook stationery and pens.",
    "You make the absolute best cozy blankets fort for movie nights.",
    "You never mock my embarrassing teenage phases or childhood stories.",
    "You are the main character in all my favorite memories from life.",
    "You write the most warm, beautiful birthday cards that make me shed quiet tears.",
    "You appreciate quiet, comfortable silences just as much as loud laughs.",
    "You check up on my family and ask how they're doing with key interest.",
    "You have an adorable way of getting super excited about your favorite hobbies.",
    "You help me pack, clean, or move without ever complaining about the heavy lifting.",
    "You speak about our friendship with such pride and high value.",
    "You always remind me when my behavior is self-sabotaging because you love me.",
    "You bring safe harbor to my mind when there is a thunderstorm inside my chest.",
    "You don't compete with me; you want to see us both rise to the absolute peak.",
    "You have the absolute best, most expressive facial reactions during gossip.",
    "You send me memes that are so precise, it's like you are looking at my soul.",
    "You never forget to celebrate my key milestones, even if you are super busy.",
    "You share your favorite clothing items with me, which is the peak of trust.",
    "You possess an aura of warmth that immediately makes strangers feel welcome.",
    "Your voice has a naturally calming frequency that makes everything okay.",
    "You let me vent for 30 minutes straight and then help me plan a peaceful solution.",
    "You have a beautiful, pure heart that deserves all the happiness in the land.",
    "No matter how many new people we meet, our corner is eternally comfortable.",
    "You've shown me what unconditional support and loyalty actually look like in real life.",
    "Our friendship is a digital/analog sanctuary that heals my heart every single day."
  ]
};

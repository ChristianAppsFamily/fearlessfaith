import { VerseWithCommentary } from '@/types/verse';

const VERSE_IMAGES = [
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
  'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80',
  'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=800&q=80',
  'https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?w=800&q=80',
];

export const VERSES: VerseWithCommentary[] = [
  {
    id: '1',
    reference: 'Psalm 23:4',
    text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
    book: 'Psalms',
    chapter: 23,
    verseNumber: '4',
    imageUrl: VERSE_IMAGES[0],
    commentary: {
      verseId: '1',
      explanation: 'David, writing as a shepherd himself, uses the imagery of walking through a dark and dangerous valley. The "darkest valley" represents the most terrifying and uncertain moments of life — loss, illness, fear, and even death. Yet David declares he will not be afraid because God is present with him. The rod was used for protection against predators, and the staff guided the sheep. Together, they represent God\'s active protection and gentle guidance.',
      lifeApplication: 'When you face seasons of uncertainty — job loss, health challenges, broken relationships, or grief — remember that God does not abandon you in the darkness. His presence is your security. You don\'t have to muster up your own courage; His presence IS your courage. Today, identify one area where fear has crept in and surrender it to God, trusting that He walks with you.',
      reflectionPrompt: 'What "dark valley" am I walking through right now, and how can I trust God\'s presence in the midst of it?',
    },
  },
  {
    id: '2',
    reference: 'Joshua 1:9',
    text: 'Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
    book: 'Joshua',
    chapter: 1,
    verseNumber: '9',
    imageUrl: VERSE_IMAGES[1],
    commentary: {
      verseId: '2',
      explanation: 'God spoke these words to Joshua as he was about to lead the Israelites into the Promised Land after Moses\' death. Joshua was stepping into an enormous responsibility with no guarantee of easy success. God doesn\'t merely suggest courage — He commands it. This is because courage is not about the absence of fear, but about trusting God\'s faithfulness despite the fear.',
      lifeApplication: 'God is not asking you to be brave on your own strength. He is commanding you to be courageous because He has already committed to being with you. Whether you\'re starting something new, stepping into leadership, or simply facing another difficult day, God\'s presence goes before you. Let His command empower you today.',
      reflectionPrompt: 'Where in my life do I need to be strong and courageous, and what would it look like to fully trust God in that area?',
    },
  },
  {
    id: '3',
    reference: 'Isaiah 41:10',
    text: 'So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.',
    book: 'Isaiah',
    chapter: 41,
    verseNumber: '10',
    imageUrl: VERSE_IMAGES[2],
    commentary: {
      verseId: '3',
      explanation: 'This verse comes at a time when the Israelites were in exile and full of fear about the future. God reminds them of His identity — "I am your God" — and makes four powerful promises: He will be with them, strengthen them, help them, and uphold them. The "righteous right hand" signifies His power and faithfulness acting on their behalf.',
      lifeApplication: 'When you feel weak, overwhelmed, or unsure of tomorrow, God offers more than comfort — He offers Himself. His strength becomes yours. Today, instead of relying on your own resources, pause and ask God to strengthen you. Let His promises replace your anxious thoughts.',
      reflectionPrompt: 'Which of God\'s four promises in this verse do I need most today — His presence, strength, help, or upholding hand?',
    },
  },
  {
    id: '4',
    reference: 'Philippians 4:13',
    text: 'I can do all things through Christ who strengthens me.',
    book: 'Philippians',
    chapter: 4,
    verseNumber: '13',
    imageUrl: VERSE_IMAGES[3],
    commentary: {
      verseId: '4',
      explanation: 'Paul wrote this from prison, not from a place of worldly success. He had learned the secret of contentment in every circumstance — whether in plenty or in need. "All things" doesn\'t mean achieving worldly success, but rather enduring all of life\'s circumstances with Christ\'s strength. It\'s about resilience, not prosperity.',
      lifeApplication: 'This verse isn\'t a promise that you\'ll win every battle or succeed at everything you attempt. It\'s a promise that you can endure everything life throws at you because Christ is your source of strength. Today, lean into Christ\'s power not for achievement, but for perseverance and peace.',
      reflectionPrompt: 'Am I relying on my own strength or Christ\'s? What would change if I truly believed I could endure anything through Him?',
    },
  },
  {
    id: '5',
    reference: 'Romans 8:28',
    text: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.',
    book: 'Romans',
    chapter: 8,
    verseNumber: '28',
    imageUrl: VERSE_IMAGES[4],
    commentary: {
      verseId: '5',
      explanation: 'Paul reassures believers that God is sovereign over every situation. "All things" includes pain, loss, confusion, and trials. God doesn\'t cause evil, but He works through every circumstance to accomplish His good purposes. The promise is specifically for those who love God and are called according to His purpose.',
      lifeApplication: 'When life doesn\'t make sense, this verse is an anchor. Not everything that happens to you is good, but God can bring good out of everything. Trust that your current difficulty is not the end of the story — God is writing a redemption narrative with your life.',
      reflectionPrompt: 'Can I think of a past difficulty that God eventually used for good in my life? How does that build my trust for today\'s challenges?',
    },
  },
  {
    id: '6',
    reference: 'Proverbs 3:5-6',
    text: 'Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.',
    book: 'Proverbs',
    chapter: 3,
    verseNumber: '5-6',
    imageUrl: VERSE_IMAGES[5],
    commentary: {
      verseId: '6',
      explanation: 'Solomon instructs us to place complete, wholehearted trust in God rather than relying on our limited human perspective. "Lean not on your own understanding" acknowledges that our view is always partial. When we submit every area of our lives to God, He directs and straightens our path — not necessarily making it easy, but making it right.',
      lifeApplication: 'How often do we try to figure everything out on our own before turning to God? This verse challenges us to make God our first resource, not our last resort. Today, bring your plans, worries, and decisions to God before trying to solve them yourself.',
      reflectionPrompt: 'What area of my life am I trying to control with my own understanding instead of trusting God with it?',
    },
  },
  {
    id: '7',
    reference: '2 Timothy 1:7',
    text: 'For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.',
    book: '2 Timothy',
    chapter: 1,
    verseNumber: '7',
    imageUrl: VERSE_IMAGES[6],
    commentary: {
      verseId: '7',
      explanation: 'Paul writes to his young protégé Timothy, encouraging him not to shrink back in fear. The Holy Spirit within us is not a spirit of timidity or cowardice. Instead, God equips us with three transformative gifts: power to act boldly, love to serve others selflessly, and self-discipline to stay the course.',
      lifeApplication: 'If you\'re holding back from something God has placed on your heart because of fear, remember: that fear is not from God. The Spirit within you gives you everything you need — power to step forward, love to guide your actions, and self-discipline to see it through. What are you holding back from?',
      reflectionPrompt: 'Which of the three gifts — power, love, or self-discipline — do I need to lean into most today?',
    },
  },
];

export function getDailyVerse(): VerseWithCommentary {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  const index = dayOfYear % VERSES.length;
  return VERSES[index];
}

export function getRecentVerses(excludeId?: string): VerseWithCommentary[] {
  return VERSES.filter((v) => v.id !== excludeId);
}

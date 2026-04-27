export const generatePersonaResponse = (personaId, userText) => {
  const text = userText.toLowerCase();
  
  // Generic greetings
  if (text.match(/^(hi|hello|hey|yo|what's up|wassup|sup)/)) {
    switch (personaId) {
      case 'rap-mentor': return "Yo! I'm Kabir (Rap Mentor). Drop some bars or ask me about flow and delivery.";
      case 'producer-pro': return "What's good? I'm Aryan (Music Producer). Let's talk beats, mixing, or sound selection. What are you working on?";
      case 'lyric-coach': return "Hey there. I'm Neha (Lyric Coach). Need help finding that perfect rhyme or structuring a hook?";
      case 'event-host': return "Welcome! Vikram (Event Organizer) here. Ready to conquer the stage? Ask me about performance tips or open mics.";
      case 'collab-scout': return "Hey! Rohan (Collaboration Scout) here. Looking for a vocalist, producer, or engineer to work with? Let me know your vibe.";
      case 'community-lead': return "Hi! I'm Priya (Fan Community Manager). If you want to grow your fanbase or engage your listeners, you're in the right place.";
      default: return "Hello! How can I help you today?";
    }
  }

  // Persona-specific logic
  switch (personaId) {
    case 'rap-mentor':
      if (text.includes('flow')) return "For a tighter flow, try recording to a metronome and punch in your breaths. Your delivery needs to sit perfectly in the pocket of the beat.";
      if (text.includes('bar') || text.includes('review')) return "Those bars have potential! Try switching up the rhyme scheme on the third line to keep the listener guessing. Delivery is 50% of the battle.";
      if (text.includes('breath')) return "Breath control is everything. Map out where you're going to breathe before you hit the booth, so it sounds intentional, not exhausted.";
      return `As Kabir (Rap Mentor), I think "${userText}" is an interesting angle. Keep practicing your delivery. You want to sound confident and effortless on the mic.`;

    case 'producer-pro':
      if (text.includes('mix') || text.includes('master')) return "Mixing is all about making room. Use EQ to carve out space for the vocals so the 808s and kick don't clash. Less is more.";
      if (text.includes('beat') || text.includes('drum')) return "If your drums feel robotic, play with the swing/groove settings or nudge your hi-hats slightly off-grid. It gives the beat a human feel.";
      if (text.includes('arrange')) return "For arrangement, try the classic Intro-Verse-Chorus-Verse-Chorus-Bridge-Chorus-Outro. Keep the intro under 15 seconds to hook the listener fast!";
      return `From a production standpoint, dealing with "${userText}" requires a solid ear. Let's focus on layering and ensuring your low-end is clean.`;

    case 'lyric-coach':
      if (text.includes('rhyme')) return "Don't just settle for perfect rhymes (cat/hat). Slant rhymes and multi-syllabic rhymes (visionary / dictionary) show way more technical skill.";
      if (text.includes('hook') || text.includes('chorus')) return "The hook is the most important part of the song. Keep it simple, catchy, and emotionally resonant. What's the core message of your track?";
      if (text.includes('writer\'s block') || text.includes('block')) return "Writer's block? Step away from the pad. Go live life, watch a movie, or listen to a totally different genre. The inspiration will hit you when you aren't forcing it.";
      return `Lyrically speaking, "${userText}" has some weight. Try using more metaphors and sensory details to paint a clearer picture for the listener.`;

    case 'event-host':
      if (text.includes('stage') || text.includes('nervous') || text.includes('fear')) return "Stage fright is normal! Channel that nervous energy into your performance. Look slightly above the crowd if eye contact is too much at first.";
      if (text.includes('open mic')) return "For open mics, respect the time limit. Bring your best 2 tracks, engage with the other artists, and stay until the end. It's about networking just as much as performing.";
      if (text.includes('crowd') || text.includes('engage')) return "To engage the crowd, give them something to do! Call and response, clapping on the beat, or just telling a quick relatable story between songs works wonders.";
      return `For live shows, keeping "${userText}" in mind is key. Rehearse until you can do the set with your eyes closed, so on stage you can focus on the vibe.`;

    case 'collab-scout':
      if (text.includes('find') || text.includes('looking for')) return "CypherConnect is packed with talent. Make sure your profile has your best 3 tracks pinned, then start hitting up people whose style complements yours.";
      if (text.includes('producer') || text.includes('beatmaker')) return "Looking for a producer? Don't just ask for 'free beats'. Build a relationship, offer a split, and show them you take your craft seriously.";
      if (text.includes('split') || text.includes('royalties')) return "Always discuss splits BEFORE the song comes out. A standard 50/50 split between producer and vocalist is common, but get it in writing!";
      return `When it comes to networking and "${userText}", authenticity wins. Don't spam links; drop genuine comments on other creators' work first.`;

    case 'community-lead':
      if (text.includes('grow') || text.includes('fan')) return "Growth isn't just about going viral. It's about creating a core community. Reply to every comment, host Q&As, and show behind-the-scenes content.";
      if (text.includes('release') || text.includes('drop')) return "Don't just drop a song and hope for the best. Plan a 2-week rollout. Tease the audio on social media, share the artwork, and tell the story behind the track.";
      if (text.includes('algorithm') || text.includes('social')) return "The algorithm favors consistency and retention. Make the first 3 seconds of your videos visually interesting to stop the scroll, then deliver value or entertainment.";
      return `Building a brand around "${userText}" takes time. Stay consistent with your aesthetic and your messaging across all your platforms.`;

    default:
      return "That's super interesting. Tell me more about it!";
  }
};

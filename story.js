// ==========================================
// NOVEL DATA — "UNKNOWN NUMBER"
// ==========================================
//
// An unknown number (Dan) texts you, convinced he is talking to Lia.
// Lia has been gone for years. You can play along, tell the truth,
// or hang up. Every path ends in one of six endings. Each ending is
// a badge, and every message you discover lights up the timeline.
//
// Loaded BEFORE script.js and game.js so both can read window.NOVEL.

(function () {

  var STORAGE_KEY = 'nyna_unknown_number_v1';


  // ==========================================
  // ENDINGS = BADGES
  // ==========================================

  var ENDINGS = {
    hung_up: {
      name: 'Wrong Number',
      shape: 'circle',
      desc: 'You hung up on someone who was still waiting.'
    },
    caught: {
      name: 'Caught Lying',
      shape: 'circle',
      desc: 'You pretended to be Lia. Dan saw through it.'
    },
    empty_chair: {
      name: 'Empty Chair',
      shape: 'triangle',
      desc: 'You promised to come. Nobody sat at the table.'
    },
    closure: {
      name: 'Closure',
      shape: 'star',
      desc: 'Lia said goodbye, even if it was years late.'
    },
    truth: {
      name: 'The Truth',
      shape: 'triangle',
      desc: 'Dan finally heard that Lia is gone.'
    },
    where_she_went: {
      name: 'Where She Went',
      shape: 'star',
      desc: 'A lighthouse, a lake, and a reason to stop waiting.'
    },
    silence: {
      name: 'Left on Read',
      shape: 'circle',
      desc: 'You took too long. Some silences answer for you.'
    },
    letter: {
      name: 'Unsent Letter',
      shape: 'triangle',
      desc: 'Three years of words finally had somewhere to go.'
    },
    lighthouse: {
      name: 'Lighthouse Keeper',
      shape: 'star',
      secret: true,
      desc: 'You knew where she was. Dan drove north to meet the light.'
    },
    third_cup: {
      name: 'The Third Cup',
      shape: 'triangle',
      desc: 'Someone has been leaving a cup for Dan. You finally asked who.'
    },
    night_drive: {
      name: 'Night Drive',
      shape: 'star',
      desc: 'You rode along in the dark. Someone was already following.'
    }
  };

  var ENDING_ORDER = [
    'hung_up',
    'caught',
    'empty_chair',
    'closure',
    'truth',
    'where_she_went',
    'silence',
    'letter',
    'lighthouse',
    'third_cup',
    'night_drive'
  ];


  // ==========================================
  // CLUES  (things you find, remembered between runs)
  // ==========================================

  var CLUES = {
    scarf:      { name: 'The Green Scarf',   text: 'Lia never went anywhere without it. She left it on the chair on purpose.' },
    third_cup:  { name: 'The Third Cup',     text: 'Someone leaves a third cup at Dan\'s table every Sunday. Still warm.' },
    date:       { name: 'The Receipt',       text: '14 March, 11:58 PM. Lia left at 11:20. Someone sat with Dan for 38 minutes.' },
    reflection: { name: 'Figure in the Glass', text: 'A shape stands outside the cafe window, behind Dan.' },
    postmark:   { name: 'The Postmark',      text: 'HARLOW LIGHT, 14 March. The postcard was mailed the night she left.' }
  };

  var CLUE_ORDER = ['scarf', 'third_cup', 'date', 'reflection', 'postmark'];


  // ==========================================
  // STORY GRAPH
  // ==========================================
  //
  // messages – what Dan says (in order)
  // choices  – what you can answer: { text, next }
  // end      – true on the last message of a path
  // ending   – which badge this path unlocks
  //

  function them() {
    return Array.prototype.map.call(arguments, function (text) {
      return { from: 'them', text: text };
    });
  }

  var STORY = {

    intro: {
      messages: them(
        'lia?',
        "it's dan. i know. i know it's been years",
        "i'm in town till sunday. can we meet at the old cafe? our table by the window",
        'please do not leave me on read. not again',
        '[dan has been typing for eleven minutes]'
      ),
      choices: [
        { text: "hi dan. it's been a while.", next: 'play_along' },
        { text: 'who is this?', next: 'who' },
        { text: 'wrong number.', next: 'wrong' },
        {
          text: "i know where lia is.",
          next: 'secret',
          lock: {
            endings: ['truth', 'where_she_went'],
            hint: 'Reach "The Truth" and "Where She Went" first.'
          }
        }
      ]
    },


    // ---------- PLAY ALONG ----------

    play_along: {
      messages: them(
        'you actually answered',
        'i almost did not send it. three years, lia',
        'i kept the thread open anyway. pathetic, right?',
        'there is something i never told you. i rehearsed it in the car for four hours',
        'but you answered. so maybe i do not have to say it yet'
      ),
      choices: [
        { text: 'what happened between us?', next: 'between' },
        { text: 'i missed you.', next: 'missed' },
        { text: 'send me a photo of the table. i want to see it.', next: 'table_photo' }
      ]
    },

    between: {
      messages: them(
        'you really do not remember? ok',
        'you said you needed air. you walked out mid-sentence',
        "i didn't follow. that's the part i can't forgive myself for",
        'and there was something else about that night. i still cannot type it'
      ),
      choices: [
        { text: 'where did i go, dan?', next: 'where_go' },
        { text: "i'm sorry i left.", next: 'sorry_left' }
      ]
    },

    where_go: {
      messages: them(
        'you tell me',
        'your mom said north. somewhere with a lake',
        "you sent one postcard. no return address. just a lighthouse and the word 'breathing'"
      ),
      choices: [
        { text: 'do you still have it?', next: 'postcard' },
        { text: "i don't remember any postcard.", next: 'dont_remember' }
      ]
    },

    postcard: {
      messages: them(
        "it's on my fridge. three years now",
        "i've gone to the cafe every sunday since. in case you came back",
        'i can send you a photo of it if you want'
      ),
      choices: [
        { text: 'send it to me.', next: 'photo' },
        { text: "dan, stop waiting. she's not coming back.", next: 'stop_waiting' },
        { text: 'turn the postcard over. what is on the back?', next: 'postcard_back' }
      ]
    },

    photo: {
      messages: them(
        '[photo: a postcard. a lighthouse over grey water]',
        'there is tiny handwriting in the corner. i never showed anyone',
        "'if you stop waiting, i'll stop running. L'",
        "...you're not her, are you",
        "that's ok. thank you for staying anyway",
        'so she is out there somewhere, still breathing. somewhere with water',
        'i think that is the answer i needed'
      ),
      end: true,
      ending: 'where_she_went'
    },

    stop_waiting: {
      messages: them(
        '...she?',
        'you said she',
        'who is this',
        'no. do not answer. i think i know',
        "this number's been dead for two years. i just never wanted to read the 'undeliverable'",
        'so she is really gone',
        'thank you for saying it out loud'
      ),
      end: true,
      ending: 'truth'
    },

    dont_remember: {
      messages: them(
        'lia wrote that herself',
        'lia would never forget it',
        'who is this',
        'who is this',
        'do not text this number again'
      ),
      end: true,
      ending: 'caught'
    },

    sorry_left: {
      messages: them(
        '...',
        'thank you',
        'i have been waiting three years to hear that. even a little late',
        'i will stop texting this number now. take care of yourself, lia'
      ),
      end: true,
      ending: 'closure'
    },

    missed: {
      messages: them(
        'i missed you too',
        'i never stopped',
        'can you come sunday? 4pm. same table'
      ),
      choices: [
        { text: "i'll be there.", next: 'promise' },
        { text: "i can't. i'm sorry.", next: 'cant_come' }
      ]
    },

    promise: {
      messages: them(
        'really?',
        "ok. sunday. 4pm. i'll save your seat",
        '[sunday 4:12pm] i am here. window seat',
        '[sunday 6:40pm] still here',
        "[sunday 9:03pm] it's ok. i get it",
        "i'll leave the chair out anyway"
      ),
      end: true,
      ending: 'empty_chair'
    },

    cant_come: {
      messages: them(
        'yeah',
        'i figured',
        'you did not come back then either',
        'i am not angry. i was never angry. just sad',
        'goodbye, lia'
      ),
      end: true,
      ending: 'closure'
    },


    // ---------- WHO IS THIS ----------

    who: {
      messages: them(
        'dan. daniel. the cafe on 5th?',
        'did you delete my number? lol',
        'this is lia, right?'
      ),
      choices: [
        { text: "no. i'm not lia.", next: 'tell_truth' },
        { text: "yeah, it's me. sorry.", next: 'keep_pretending' }
      ]
    },

    tell_truth: {
      messages: them(
        'that is... no. this is her number',
        'she has had it since college',
        'if you are not lia, who are you?'
      ),
      choices: [
        { text: 'i got this number two years ago.', next: 'reassigned' },
        { text: 'tell me about her.', next: 'about_lia' }
      ]
    },

    reassigned: {
      messages: them(
        'two years',
        '...',
        'she has been gone longer than that',
        "i keep saying 'gone'. i never decided if it meant left or lost",
        'sorry to bother you. really'
      ),
      end: true,
      ending: 'truth'
    },

    about_lia: {
      messages: them(
        'green scarf. always cold',
        'laughed too loud in libraries',
        'she kept a list of places she would go. a lake town was number one'
      ),
      choices: [
        { text: 'maybe she went to the lake.', next: 'lake' },
        { text: "i'm sorry for your loss.", next: 'loss' },
        {
          text: 'the scarf. she left it behind on purpose, didn\'t she?',
          next: 'scarf_truth',
          lock: { clues: ['scarf'], hint: 'You would need to have seen something first. Ask Dan for a photo.' }
        }
      ]
    },

    lake: {
      messages: them(
        '...the lake',
        'her mom said north. the postcard had a lighthouse',
        'i never connected them',
        'maybe she was not lost. maybe she just finally left',
        'a stranger told me that. weird',
        "thank you. i'm going to go find out"
      ),
      end: true,
      ending: 'where_she_went'
    },

    loss: {
      messages: them(
        'loss',
        'is that what it is?',
        'three years and nobody has said that word to me',
        "everyone says 'moved away'",
        "i don't know if she left or if she's gone gone",
        'thank you for not lying to me'
      ),
      end: true,
      ending: 'truth'
    },

    keep_pretending: {
      messages: them(
        'lia never says sorry',
        'she said it made people small',
        'who is this',
        'answer me',
        'this is not funny',
        'do not text this number again'
      ),
      end: true,
      ending: 'caught'
    },


    // ---------- WRONG NUMBER ----------

    wrong: {
      messages: them(
        'oh',
        '...sorry. it was her number for six years',
        'if you ever meet a girl named lia, tell her dan said hi',
        'goodnight'
      ),
      end: true,
      ending: 'hung_up'
    }

  };


  // ==========================================
  // TIMELINE LAYOUT  (x, y inside the tree)
  // ==========================================
  //
  // Hand-placed so the branches never cross: every parent sits
  // between its children, and siblings fan out in the gap.
  //

  var LAYOUT = {};   // filled in automatically below (tidy tree)


  // ==========================================
  // DERIVE LABELS, PARENTS, CONNECTIONS
  // ==========================================

  // ---------- SECRET + TIMED BRANCHES (added in v2) ----------

  function ans(text, next, extra) {
    var c = { text: text, next: next };
    if (extra) Object.keys(extra).forEach(function (k) { c[k] = extra[k]; });
    return c;
  }

  STORY.secret = {
    messages: them(
      '...what',
      'say that again',
      'three years. nobody has said that to me',
      "i've begged for anything. a name. a town. a color of door",
      'where is she'
    ),
    choices: [
      ans('a lighthouse on a lake, up north. she is fine. she is breathing.', 'lighthouse_reveal', {
        lock: { clues: ['postmark'], hint: 'He will want proof. Something with a postmark on it.' }
      }),
      ans("i can't say. i just know.", 'secret_vague')
    ]
  };

  STORY.secret_vague = {
    messages: them(
      'you cannot just say that and leave me with nothing',
      'who ARE you',
      'tell me or do not text me again'
    ),
    end: true,
    ending: 'caught'
  };

  STORY.lighthouse_reveal = {
    messages: them(
      'north. the postcard. the lake',
      'i could be there by morning',
      "[dan's typing indicator flickers on and off for a long time]",
      'what do i say to her when i get there'
    ),
    choices: [
      ans("nothing. just go. she's been leaving a light on for you.", 'lighthouse_end'),
      ans("write it down. i'll make sure it reaches her.", 'letter_end')
    ]
  };

  STORY.lighthouse_end = {
    messages: them(
      '...a light on',
      'she always did that. every porch. every window',
      "[monday 6:02am] i'm on the road. grey water on my left",
      "[monday 11:47am] i see it. i see the lighthouse",
      'thank you, stranger. wherever you are',
      'i think i can stop waiting now. i get to go instead'
    ),
    end: true,
    ending: 'lighthouse'
  };

  STORY.letter_end = {
    messages: them(
      'ok. ok. give me a second',
      '[dan types for eleven minutes]',
      "'lia. i should have followed you out the door. i did not. i am sorry. i am not asking you to come back. i am asking you to know that someone kept the chair out.'",
      'is that stupid',
      "don't answer. i am putting it in the mail tonight",
      'thank you for carrying it'
    ),
    end: true,
    ending: 'letter'
  };

  STORY.silence = {
    messages: them(
      '...',
      'you there?',
      '[3 minutes pass]',
      'ok',
      'i guess that is an answer too',
      'goodbye, lia'
    ),
    end: true,
    ending: 'silence'
  };

  STORY.silence_postcard = {
    messages: them(
      'hello?',
      '[the typing dots appear. disappear. appear]',
      "you do not have to say anything. i'll tell the fridge you said hi",
      'goodnight'
    ),
    end: true,
    ending: 'silence'
  };

  // ---------- PHOTOS (drawn as pixel scenes, shown in the chat) ----------

  var PHOTOS = {
    cafe:
      '<svg viewBox="0 0 64 40" class="photo-svg" shape-rendering="crispEdges" aria-label="Photo of a cafe table at night">' +
        '<rect width="64" height="40" fill="#1d2317"/>' +
        '<rect x="3" y="2" width="58" height="21" fill="#4d6b78"/>' +
        '<rect x="3" y="2" width="58" height="8" fill="#5f8190"/>' +
        '<rect x="31" y="2" width="2" height="21" fill="#1d2317"/>' +
        '<rect x="3" y="12" width="58" height="1" fill="#1d2317"/>' +
        '<rect x="45" y="9" width="5" height="5" fill="#161b10" opacity="0.8"/>' +
        '<rect x="43" y="14" width="9" height="9" fill="#161b10" opacity="0.8"/>' +
        '<rect x="46" y="11" width="1" height="1" fill="#BCB7A9"/>' +
        '<rect x="48" y="11" width="1" height="1" fill="#BCB7A9"/>' +
        '<rect x="6" y="14" width="3" height="20" fill="#5a3a22"/>' +
        '<rect x="6" y="14" width="15" height="3" fill="#5a3a22"/>' +
        '<rect x="7" y="17" width="12" height="3" fill="#5f8f4a"/>' +
        '<rect x="7" y="20" width="4" height="9" fill="#5f8f4a"/>' +
        '<rect x="15" y="20" width="4" height="6" fill="#4a7339"/>' +
        '<rect x="7" y="25" width="4" height="1" fill="#4a7339"/>' +
        '<rect x="2" y="26" width="60" height="3" fill="#8a5a35"/>' +
        '<rect x="2" y="26" width="60" height="1" fill="#a8744a"/>' +
        '<rect x="6" y="29" width="3" height="10" fill="#5a3a22"/>' +
        '<rect x="55" y="29" width="3" height="10" fill="#5a3a22"/>' +
        '<rect x="22" y="22" width="6" height="4" fill="#FFFAE9"/>' +
        '<rect x="23" y="22" width="4" height="1" fill="#3b2314"/>' +
        '<rect x="23" y="18" width="1" height="3" fill="#BCB7A9"/>' +
        '<rect x="26" y="19" width="1" height="2" fill="#BCB7A9"/>' +
        '<rect x="31" y="22" width="6" height="4" fill="#FFFAE9"/>' +
        '<rect x="32" y="22" width="4" height="1" fill="#3b2314"/>' +
        '<rect x="33" y="19" width="1" height="2" fill="#BCB7A9"/>' +
        '<rect x="40" y="22" width="6" height="4" fill="#A43032"/>' +
        '<rect x="41" y="22" width="4" height="1" fill="#3b2314"/>' +
        '<rect x="42" y="18" width="1" height="3" fill="#BCB7A9"/>' +
        '<rect x="49" y="21" width="8" height="5" fill="#FFFAE9"/>' +
        '<rect x="50" y="22" width="6" height="1" fill="#BCB7A9"/>' +
        '<rect x="50" y="24" width="4" height="1" fill="#BCB7A9"/>' +
      '</svg>',

    postcard_back:
      '<svg viewBox="0 0 64 40" class="photo-svg" shape-rendering="crispEdges" aria-label="Photo of the back of a postcard">' +
        '<rect width="64" height="40" fill="#2a2f22"/>' +
        '<rect x="3" y="3" width="58" height="34" fill="#F2D9A4"/>' +
        '<rect x="3" y="3" width="58" height="1" fill="#B49965"/>' +
        '<rect x="3" y="36" width="58" height="1" fill="#B49965"/>' +
        '<rect x="31" y="6" width="1" height="28" fill="#B49965"/>' +
        '<rect x="7" y="9" width="18" height="1" fill="#632526"/>' +
        '<rect x="9" y="13" width="14" height="1" fill="#632526"/>' +
        '<rect x="7" y="17" width="19" height="1" fill="#632526"/>' +
        '<rect x="8" y="21" width="10" height="1" fill="#632526"/>' +
        '<rect x="46" y="6" width="12" height="14" fill="#FFFAE9"/>' +
        '<rect x="46" y="6" width="12" height="1" fill="#A43032"/>' +
        '<rect x="46" y="19" width="12" height="1" fill="#A43032"/>' +
        '<rect x="51" y="9" width="2" height="2" fill="#A43032"/>' +
        '<rect x="50" y="11" width="4" height="4" fill="#632526"/>' +
        '<rect x="49" y="15" width="6" height="2" fill="#828700"/>' +
        '<rect x="35" y="14" width="11" height="11" fill="none" stroke="#A43032" stroke-width="1"/>' +
        '<rect x="36" y="22" width="12" height="1" fill="#A43032"/>' +
        '<rect x="48" y="20" width="9" height="1" fill="#A43032"/>' +
        '<text x="40.5" y="21" font-size="3" font-family="monospace" fill="#A43032" text-anchor="middle">HARLOW</text>' +
        '<text x="40.5" y="24.5" font-size="2.6" font-family="monospace" fill="#A43032" text-anchor="middle">LIGHT 14 MAR</text>' +
        '<text x="8" y="31" font-size="3" font-family="monospace" fill="#632526">breathing.</text>' +
      '</svg>'
  };

  function photo(key, caption) {
    return { from: 'them', text: caption, photo: key };
  }

  // ---------- DRAMA: ASK FOR A PHOTO, HUNT FOR CLUES (added in v3) ----------

  STORY.table_photo = {
    hub: true,
    messages: them('the table?', 'ok. hold on. the cafe is closed but the window is still lit')
      .concat([photo('cafe', 'window seat. same as always')])
      .concat(them(
        'i leave your chair out. three years now',
        'look at it properly. tell me it looks the same to you'
      )),
    choices: [
      ans('whose scarf is that?', 'scarf_look'),
      ans('why are there three cups?', 'cups_look'),
      ans('what does the receipt say?', 'receipt_look'),
      ans("what's that in the window?", 'glass_look'),
      ans('ok. tell me about that night.', 'night_talk')
    ]
  };

  STORY.scarf_look = {
    messages: them(
      '...whose?',
      'that is yours. green. you wore it every day from october to march',
      'you left it on the chair. lia never goes anywhere without that scarf',
      'why are you asking whose it is'
    ),
    gives: ['scarf'],
    choices: [ ans('look at the photo again.', 'table_photo', { loop: true }) ]
  };

  STORY.cups_look = {
    messages: them(
      '...',
      'one is mine. one is yours. i order both, every sunday',
      'the third one',
      'i do not order the third one',
      'it is already there when i sit down. still warm',
      'three years. i have never seen who leaves it'
    ),
    gives: ['third_cup'],
    choices: [ ans('look at the photo again.', 'table_photo', { loop: true }) ]
  };

  STORY.receipt_look = {
    messages: them(
      'i never threw it out',
      '14 march. 11:58 pm',
      'you walked out at 11:20',
      'so i paid at 11:58',
      'the waitress told me a woman sat with me for almost forty minutes',
      'i was alone. i swear i was alone'
    ),
    gives: ['date'],
    choices: [ ans('look at the photo again.', 'table_photo', { loop: true }) ]
  };

  STORY.glass_look = {
    messages: them(
      'what?',
      '...',
      'i did not see that when i took it',
      "there's someone behind me in the glass. outside. standing very still",
      "[dan turns around. the street is empty]",
      'it was there. it was there when i pressed the button',
      'did you see a face'
    ),
    gives: ['reflection'],
    choices: [ ans('look at the photo again.', 'table_photo', { loop: true }) ]
  };

  STORY.night_talk = {
    messages: them(
      'fine',
      'that night. 11:20',
      'you stood up. you took your coat. you left the scarf',
      'someone was watching from across the street. i saw them through the glass',
      'i thought it was you coming back',
      "it wasn't",
      'i was told not to talk about this. i have kept that promise for three years'
    ),
    choices: [
      ans('dan. who left the third cup?', 'confront', {
        lock: { clues: ['third_cup', 'date'], hint: 'Something is wrong with that table. Ask Dan for a photo, then ask about the cups and the receipt.' }
      }),
      ans("it's ok. you don't have to say.", 'let_go')
    ]
  };

  STORY.confront = {
    messages: them(
      '...',
      'wait',
      'you did not know about that night. you did not remember the table',
      'you are not lia, are you',
      'how do you know about a cup',
      'i never said a word about a cup',
      '[dan stopped typing]',
      '[dan is typing]',
      'it does not matter. you are the only person still listening',
      'mara. lia\'s sister',
      'she comes every sunday at four. leaves the third cup. gone before i look up',
      'she said lia is safe. she said if i followed, lia would run again',
      'so i stayed. three years in one chair because someone told me staying was how i keep her safe',
      'tell me i was wrong to listen'
    ),
    choices: [
      ans("you weren't wrong. but you can stop now.", 'third_cup_end'),
      ans('you were wrong. you should have followed her.', 'third_cup_wrong')
    ]
  };

  STORY.third_cup_end = {
    messages: them(
      '...',
      "'if you stop waiting, i'll stop running.' that is what lia wrote",
      'i always read it as a threat. maybe it was a request',
      "next sunday i am leaving the third cup for mara. with a note",
      "'i am not waiting anymore. i am just here.'",
      'thank you for asking the one question nobody ever asked'
    ),
    end: true,
    ending: 'third_cup'
  };

  STORY.third_cup_wrong = {
    messages: them(
      'you are right',
      'you are right. i have known it for three years. hearing it just hurts differently',
      'i am calling mara. right now',
      '[dan is calling mara]',
      'she is not picking up',
      "there's a car outside the cafe. the same car every sunday",
      'i am going out there',
      "[last seen 4:07 pm]"
    ),
    end: true,
    ending: 'third_cup'
  };

  STORY.confront_cold = {
    messages: them(
      'answer me',
      '...',
      'you went quiet. only someone who knows would go quiet',
      'you are not a stranger. who are you',
      '[dan blocked this number]'
    ),
    end: true,
    ending: 'silence'
  };

  STORY.let_go = {
    messages: them(
      'ok',
      '...',
      'you are not really her, are you. lia would have pushed until i broke',
      'it is fine. i do not know why i trusted a stranger with that much',
      'but i feel lighter. a little',
      'i will go home. goodnight'
    ),
    end: true,
    ending: 'closure'
  };

  STORY.postcard_back = {
    messages: them('the back?', 'you wrote it, lia. you already know what is on the back')
      .concat([photo('postcard_back', 'the back. i never even turned it over until tonight')])
      .concat(them(
        '...wait',
        'if you wrote this, why did you ask me to turn it over',
        '...',
        'you are not her, are you',
        'god. i knew it. i think i knew it ten minutes ago',
        'there is a postmark. harlow light. 14 march',
        'that is the night she left. she mailed this before she walked out',
        'she planned it. lia planned all of it'
      )),
    gives: ['postmark'],
    choices: [
      ans("go alone. she'd want you to find it yourself.", 'pc_alone'),
      ans("i'm coming with you.", 'night_drive', {
        lock: { clues: ['postmark', 'reflection'], hint: 'You would need a reason it is not safe to go alone. Look closer at Dan\'s photo of the table.' }
      })
    ]
  };

  STORY.pc_alone = {
    messages: them(
      'alone. ok',
      'i can do alone. i have had practice',
      '[dan: leaving now]',
      '[dan: four hours of road. rain the whole way]',
      '[dan: arrived]',
      'it is just a rock with a light on top',
      'she is not here',
      '...but there is a green scarf tied to the railing. the knot is new'
    ),
    end: true,
    ending: 'where_she_went'
  };

  STORY.night_drive = {
    messages: them(
      'you want to come? you are a stranger',
      '...good. i do not want to be alone for this',
      "stay on the line. i'm driving",
      '[dan: 1:12 am. on the road]',
      '[dan: headlights behind me. forty minutes now]',
      'same car as the cafe. i know it',
      'do not hang up',
      'do not hang up',
      'i am pulling over',
      '[dan: the car pulled over too]',
      '[dan: a woman is getting out. she is holding a cup]',
      'she is waving',
      'it is mara',
      'she is crying',
      'she says lia is waiting at the lighthouse. she says she is sorry it took three years',
      'stay on the line'
    ),
    end: true,
    ending: 'night_drive'
  };

  STORY.scarf_truth = {
    messages: them(
      '...',
      'the scarf',
      'she left it on purpose',
      'i have never said that out loud. not to her mother. not to anyone',
      'how do you know that',
      'who are you really',
      "no. don't answer. i think i already know",
      'thank you for knowing her'
    ),
    end: true,
    ending: 'truth'
  };

  STORY.confront.timed = 12;
  STORY.confront.timeout = 'confront_cold';

  // Timed choices: reply before the bar runs out, or silence answers for you
  STORY.missed.timed = 14;
  STORY.missed.timeout = 'silence';
  STORY.postcard.timed = 16;
  STORY.postcard.timeout = 'silence_postcard';

  var connections = [];

  STORY.intro.label = 'Receive Message';

  Object.keys(STORY).forEach(function (id) {
    var node = STORY[id];
    node.id = id;

    if (node.timeout) {
      STORY[node.timeout].label = '(no reply)';
      STORY[node.timeout].parent = id;
      connections.push([id, node.timeout]);
    }

    (node.choices || []).forEach(function (choice) {
      if (choice.loop) return;
      STORY[choice.next].label = choice.text;
      STORY[choice.next].parent = id;
      connections.push([id, choice.next]);
    });
  });


  // ==========================================
  // AUTO LAYOUT: tidy tree, no overlaps
  //   x = depth column, y = leaf order, parents centred on their children.
  //   Timeout ("no reply") branches always sit last under their parent.
  // ==========================================

  var LAYOUT_SIZE = { w: 0, h: 0 };

  (function autoLayout() {
    var COL = 410, ROW = 84, X0 = 60, Y0 = 30;
    var kids = {};
    var late = {};

    Object.keys(STORY).forEach(function (id) { kids[id] = []; late[id] = []; });

    connections.forEach(function (pair) {
      var a = pair[0], b = pair[1];
      if (STORY[b].parent !== a) return;
      if (STORY[a].timeout === b) late[a].push(b); else kids[a].push(b);
    });

    Object.keys(kids).forEach(function (id) { kids[id] = kids[id].concat(late[id]); });

    var row = 0;
    var maxX = 0;
    var maxY = 0;

    function place(id, depth) {
      var ys = kids[id].map(function (k) { return place(k, depth + 1); });
      var y = ys.length
        ? (ys[0] + ys[ys.length - 1]) / 2
        : Y0 + (row++) * ROW;
      var x = X0 + depth * COL;

      LAYOUT[id] = [x, Math.round(y)];
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
      return y;
    }

    place('intro', 0);

    LAYOUT_SIZE.w = maxX + 240 + 40;
    LAYOUT_SIZE.h = Math.round(maxY) + 150;
  })();


  // ==========================================
  // SAVED PROGRESS
  // ==========================================

  var progress = { visited: {}, endings: {}, clues: {} };

  try {
    var saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.visited && saved.endings) {
      progress = saved;
      if (!progress.clues) progress.clues = {};
    }
  } catch (err) {}

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (err) {}
  }

  // Is a gated choice available? lock = { endings: [keys], minEndings: n, hint }
  function lockState(lock) {
    if (!lock) return { ok: true };
    var ok = true;
    (lock.endings || []).forEach(function (k) {
      if (!progress.endings[k]) ok = false;
    });
    if (lock.minEndings && endingCount() < lock.minEndings) ok = false;
    (lock.clues || []).forEach(function (k) {
      if (!progress.clues[k]) ok = false;
    });
    return { ok: ok, hint: lock.hint || 'Locked.' };
  }

  function isVisited(id) {
    return id === 'intro' || !!progress.visited[id];
  }

  function endingCount() {
    return ENDING_ORDER.filter(function (k) {
      return progress.endings[k];
    }).length;
  }


  // ==========================================
  // BUILD TIMELINE NODES
  // ==========================================

  var tree = document.getElementById('timeline-tree');
  var nodeRefs = {};

  function previewOf(node) {
    return node.messages
      .slice(0, 2)
      .map(function (m) { return m.text; })
      .join(' ');
  }

  function buildTimeline() {
    if (!tree) return;

    tree.innerHTML = '';
    tree.style.width  = LAYOUT_SIZE.w + 'px';
    tree.style.height = LAYOUT_SIZE.h + 'px';

    Object.keys(STORY).forEach(function (id) {
      var node = STORY[id];
      var pos = LAYOUT[id] || [0, 0];

      var el = document.createElement('div');
      el.className = 'timeline-node';
      el.setAttribute('data-node', id);
      el.style.left = pos[0] + 'px';
      el.style.top  = pos[1] + 'px';

      var choice = document.createElement('span');
      choice.className = 'timeline-node-choice';

      var reply = document.createElement('div');
      reply.className = 'timeline-node-reply';

      var label = document.createElement('span');
      label.className = 'timeline-reply-label';

      var text = document.createElement('p');
      text.className = 'timeline-reply-text';

      reply.appendChild(label);
      reply.appendChild(text);

      el.appendChild(choice);
      el.appendChild(reply);
      tree.appendChild(el);

      nodeRefs[id] = { el: el, choice: choice, label: label, text: text };
    });

    Object.keys(STORY).forEach(updateNode);
    updateProgressLabel();
  }

  function updateNode(id) {
    var node = STORY[id];
    var ref = nodeRefs[id];
    if (!ref) return;

    var seen = isVisited(id);

    ref.el.classList.toggle('is-locked', !seen);
    ref.el.classList.toggle('is-ending', !!node.ending);

    ref.choice.textContent = seen ? node.label : (node.id === 'secret' ? '\uD83D\uDD12 ???' : '???');

    if (!seen) {
      ref.label.textContent = node.ending ? 'Ending:' : 'Locked:';
      ref.text.textContent = 'Not discovered yet. Keep texting to find out.';
      return;
    }

    if (node.ending) {
      ref.label.textContent = 'Ending: ' + ENDINGS[node.ending].name;
      ref.text.textContent = ENDINGS[node.ending].desc;
    } else {
      ref.label.textContent = 'Dan says:';
      ref.text.textContent = previewOf(node);
    }
  }

  function updateProgressLabel() {
    var header = document.querySelector('.timeline-header');
    if (!header) return;

    var el = header.querySelector('.timeline-progress');

    if (!el) {
      el = document.createElement('p');
      el.className = 'timeline-progress';
      header.appendChild(el);
    }

    el.textContent =
      endingCount() + ' / ' + ENDING_ORDER.length + ' endings found';
  }

  // Light up connector lines between two discovered nodes
  function applyLit() {
    var paths = document.querySelectorAll('#timeline-svg path[data-from]');

    Array.prototype.forEach.call(paths, function (p) {
      var lit =
        isVisited(p.getAttribute('data-from')) &&
        isVisited(p.getAttribute('data-to'));

      p.classList.toggle('is-lit', lit);
    });
  }


  // ==========================================
  // BUILD BADGES
  // ==========================================

  var badgeTrack = document.querySelector('.badges-track');

  var BADGE_ICONS = {
    hung_up:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="2" y="3" width="3" height="4" fill="#F2D9A4"/>' +
        '<rect x="11" y="3" width="3" height="4" fill="#F2D9A4"/>' +
        '<rect x="4" y="5" width="8" height="2" fill="#F2D9A4"/>' +
        '<rect x="1" y="4" width="1" height="2" fill="#B49965"/>' +
        '<rect x="14" y="4" width="1" height="2" fill="#B49965"/>' +
        '<rect x="3" y="12" width="2" height="2" fill="#A43032"/>' +
        '<rect x="5" y="10" width="2" height="2" fill="#A43032"/>' +
        '<rect x="7" y="8" width="2" height="2" fill="#A43032"/>' +
        '<rect x="9" y="6" width="2" height="2" fill="#A43032"/>' +
        '<rect x="11" y="4" width="2" height="2" fill="#A43032"/>' +
      '</svg>',

    caught:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="5" y="4" width="6" height="1" fill="#D2E5C5"/>' +
        '<rect x="5" y="11" width="6" height="1" fill="#D2E5C5"/>' +
        '<rect x="3" y="5" width="2" height="1" fill="#D2E5C5"/>' +
        '<rect x="11" y="5" width="2" height="1" fill="#D2E5C5"/>' +
        '<rect x="3" y="10" width="2" height="1" fill="#D2E5C5"/>' +
        '<rect x="11" y="10" width="2" height="1" fill="#D2E5C5"/>' +
        '<rect x="1" y="6" width="2" height="4" fill="#D2E5C5"/>' +
        '<rect x="13" y="6" width="2" height="4" fill="#D2E5C5"/>' +
        '<rect x="3" y="6" width="10" height="4" fill="#FFFAE9"/>' +
        '<rect x="6" y="6" width="4" height="4" fill="#828700"/>' +
        '<rect x="7" y="7" width="2" height="2" fill="#A43032"/>' +
        '<rect x="7" y="1" width="2" height="2" fill="#F2D9A4"/>' +
      '</svg>',

    empty_chair:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="4" y="2" width="2" height="7" fill="#F2D9A4"/>' +
        '<rect x="10" y="2" width="2" height="7" fill="#F2D9A4"/>' +
        '<rect x="6" y="3" width="4" height="1" fill="#F2D9A4"/>' +
        '<rect x="6" y="5" width="4" height="1" fill="#F2D9A4"/>' +
        '<rect x="6" y="7" width="4" height="1" fill="#F2D9A4"/>' +
        '<rect x="3" y="9" width="10" height="2" fill="#A43032"/>' +
        '<rect x="4" y="9" width="8" height="1" fill="#B49965"/>' +
        '<rect x="4" y="11" width="2" height="4" fill="#632526"/>' +
        '<rect x="10" y="11" width="2" height="4" fill="#632526"/>' +
        '<rect x="6" y="13" width="4" height="1" fill="#632526"/>' +
      '</svg>',

    closure:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="2" y="3" width="12" height="1" fill="#B49965"/>' +
        '<rect x="2" y="13" width="12" height="1" fill="#B49965"/>' +
        '<rect x="1" y="4" width="1" height="9" fill="#B49965"/>' +
        '<rect x="14" y="4" width="1" height="9" fill="#B49965"/>' +
        '<rect x="2" y="4" width="12" height="9" fill="#FFFAE9"/>' +
        '<rect x="2" y="4" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="12" y="4" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="4" y="5" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="10" y="5" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="6" y="6" width="4" height="1" fill="#BCB7A9"/>' +
        '<rect x="6" y="7" width="2" height="2" fill="#A43032"/>' +
        '<rect x="8" y="7" width="2" height="2" fill="#A43032"/>' +
        '<rect x="6" y="9" width="4" height="1" fill="#A43032"/>' +
        '<rect x="7" y="10" width="2" height="1" fill="#A43032"/>' +
      '</svg>',

    truth:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="3" y="3" width="5" height="1" fill="#F2D9A4"/>' +
        '<rect x="3" y="7" width="5" height="1" fill="#F2D9A4"/>' +
        '<rect x="2" y="4" width="1" height="3" fill="#F2D9A4"/>' +
        '<rect x="8" y="4" width="1" height="3" fill="#F2D9A4"/>' +
        '<rect x="4" y="4" width="3" height="3" fill="#1d2317"/>' +
        '<rect x="5" y="5" width="1" height="1" fill="#F2D9A4"/>' +
        '<rect x="9" y="5" width="5" height="1" fill="#B49965"/>' +
        '<rect x="11" y="6" width="1" height="2" fill="#828700"/>' +
        '<rect x="13" y="6" width="1" height="3" fill="#828700"/>' +
        '<rect x="12" y="1" width="1" height="2" fill="#D2E5C5"/>' +
        '<rect x="11" y="2" width="3" height="1" fill="#D2E5C5"/>' +
      '</svg>',

    where_she_went:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="7" y="1" width="2" height="1" fill="#A43032"/>' +
        '<rect x="6" y="2" width="4" height="1" fill="#A43032"/>' +
        '<rect x="6" y="3" width="4" height="2" fill="#F2D9A4"/>' +
        '<rect x="5" y="3" width="1" height="2" fill="#632526"/>' +
        '<rect x="10" y="3" width="1" height="2" fill="#632526"/>' +
        '<rect x="5" y="5" width="6" height="1" fill="#632526"/>' +
        '<rect x="6" y="6" width="4" height="2" fill="#FFFAE9"/>' +
        '<rect x="5" y="8" width="6" height="2" fill="#A43032"/>' +
        '<rect x="5" y="10" width="6" height="2" fill="#FFFAE9"/>' +
        '<rect x="4" y="12" width="8" height="2" fill="#A43032"/>' +
        '<rect x="2" y="14" width="12" height="2" fill="#828700"/>' +
        '<rect x="1" y="3" width="3" height="1" fill="#F2D9A4"/>' +
        '<rect x="0" y="2" width="2" height="1" fill="#F2D9A4"/>' +
        '<rect x="12" y="3" width="3" height="1" fill="#F2D9A4"/>' +
        '<rect x="14" y="2" width="2" height="1" fill="#F2D9A4"/>' +
      '</svg>',

    silence:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="2" y="3" width="12" height="8" fill="#FFFAE9"/>' +
        '<rect x="1" y="4" width="1" height="6" fill="#FFFAE9"/>' +
        '<rect x="14" y="4" width="1" height="6" fill="#FFFAE9"/>' +
        '<rect x="3" y="11" width="3" height="2" fill="#FFFAE9"/>' +
        '<rect x="3" y="13" width="1" height="1" fill="#FFFAE9"/>' +
        '<rect x="4" y="7" width="2" height="2" fill="#A43032"/>' +
        '<rect x="7" y="7" width="2" height="2" fill="#A43032"/>' +
        '<rect x="10" y="7" width="2" height="2" fill="#A43032"/>' +
      '</svg>',

    letter:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="2" y="4" width="12" height="9" fill="#FFFAE9"/>' +
        '<rect x="2" y="3" width="12" height="1" fill="#B49965"/>' +
        '<rect x="2" y="13" width="12" height="1" fill="#B49965"/>' +
        '<rect x="3" y="4" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="5" y="5" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="7" y="6" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="9" y="5" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="11" y="4" width="2" height="1" fill="#BCB7A9"/>' +
        '<rect x="7" y="8" width="2" height="2" fill="#A43032"/>' +
      '</svg>',

    lighthouse:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="0" y="3" width="5" height="1" fill="#F2D9A4"/>' +
        '<rect x="11" y="3" width="5" height="1" fill="#F2D9A4"/>' +
        '<rect x="2" y="1" width="1" height="1" fill="#D2E5C5"/>' +
        '<rect x="13" y="1" width="1" height="1" fill="#D2E5C5"/>' +
        '<rect x="7" y="0" width="2" height="1" fill="#F2D9A4"/>' +
        '<rect x="6" y="1" width="4" height="1" fill="#A43032"/>' +
        '<rect x="6" y="2" width="4" height="3" fill="#F2D9A4"/>' +
        '<rect x="5" y="5" width="6" height="1" fill="#632526"/>' +
        '<rect x="6" y="6" width="4" height="2" fill="#FFFAE9"/>' +
        '<rect x="5" y="8" width="6" height="2" fill="#A43032"/>' +
        '<rect x="5" y="10" width="6" height="2" fill="#FFFAE9"/>' +
        '<rect x="4" y="12" width="8" height="2" fill="#A43032"/>' +
        '<rect x="1" y="14" width="14" height="2" fill="#828700"/>' +
      '</svg>',

    third_cup:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="5" y="1" width="1" height="3" fill="#BCB7A9"/>' +
        '<rect x="8" y="0" width="1" height="3" fill="#BCB7A9"/>' +
        '<rect x="11" y="1" width="1" height="3" fill="#BCB7A9"/>' +
        '<rect x="3" y="5" width="9" height="1" fill="#FFFAE9"/>' +
        '<rect x="3" y="6" width="9" height="6" fill="#FFFAE9"/>' +
        '<rect x="4" y="6" width="7" height="1" fill="#632526"/>' +
        '<rect x="12" y="7" width="2" height="1" fill="#FFFAE9"/>' +
        '<rect x="13" y="8" width="1" height="2" fill="#FFFAE9"/>' +
        '<rect x="12" y="10" width="2" height="1" fill="#FFFAE9"/>' +
        '<rect x="4" y="12" width="7" height="1" fill="#BCB7A9"/>' +
        '<rect x="1" y="13" width="14" height="2" fill="#A43032"/>' +
      '</svg>',

    night_drive:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="7" y="1" width="2" height="2" fill="#F2D9A4"/>' +
        '<rect x="7" y="4" width="2" height="2" fill="#B49965"/>' +
        '<rect x="6" y="7" width="4" height="2" fill="#5B5952"/>' +
        '<rect x="4" y="10" width="8" height="2" fill="#5B5952"/>' +
        '<rect x="1" y="13" width="14" height="2" fill="#5B5952"/>' +
        '<rect x="7" y="8" width="2" height="1" fill="#F2D9A4"/>' +
        '<rect x="7" y="11" width="2" height="1" fill="#F2D9A4"/>' +
        '<rect x="2" y="9" width="2" height="2" fill="#F2D9A4"/>' +
        '<rect x="12" y="9" width="2" height="2" fill="#F2D9A4"/>' +
        '<rect x="1" y="12" width="1" height="1" fill="#A43032"/>' +
        '<rect x="14" y="12" width="1" height="1" fill="#A43032"/>' +
      '</svg>',

    locked:
      '<svg viewBox="0 0 16 16" class="badge-svg pixel-icon" shape-rendering="crispEdges" aria-hidden="true">' +
        '<rect x="5" y="2" width="6" height="2" fill="#BCB7A9"/>' +
        '<rect x="4" y="4" width="2" height="3" fill="#BCB7A9"/>' +
        '<rect x="10" y="4" width="2" height="3" fill="#BCB7A9"/>' +
        '<rect x="3" y="7" width="10" height="7" fill="#5B5952"/>' +
        '<rect x="4" y="8" width="8" height="1" fill="#BCB7A9"/>' +
        '<rect x="7" y="9" width="2" height="2" fill="#161b10"/>' +
        '<rect x="7.5" y="11" width="1" height="2" fill="#161b10"/>' +
      '</svg>'
  };

  function badgeHTML(key, hidden, isNew) {
    var ending = ENDINGS[key];
    var earned = !!progress.endings[key];
    var index = ENDING_ORDER.indexOf(key) + 1;
    var icon = earned ? BADGE_ICONS[key] : BADGE_ICONS.locked;

    return (
      '<div class="badge-item ' +
        (earned ? 'is-earned' : 'is-locked') +
        (earned && isNew ? ' is-new' : '') + '"' +
        (hidden ? ' aria-hidden="true"' : '') +
        ' data-ending="' + key + '"' +
        ' title="' + (earned ? ending.desc : 'Locked. Find this ending in the messages.') + '">' +
        '<div class="badge-emblem-wrap">' +
          '<div class="badge-emblem">' + icon + '</div>' +
          '<span class="badge-pill">' + (earned ? 'UNLOCKED' : 'LOCKED') + '</span>' +
        '</div>' +
        '<div class="badge-meta">' +
          '<span class="badge-tag">ENDING 0' + index + '</span>' +
          '<strong class="badge-name">' + (earned ? ending.name : 'Unknown Ending') + '</strong>' +
          '<p class="badge-desc">' + (earned ? ending.desc : 'Explore branching messages to unlock this truth.') + '</p>' +
        '</div>' +
      '</div>'
    );
  }

  function renderBadges(newKey) {
    if (!badgeTrack) return;

    var first  = ENDING_ORDER.map(function (k) {
      return badgeHTML(k, false, k === newKey);
    }).join('');

    // Duplicate set keeps the right-to-left marquee seamless
    var second = ENDING_ORDER.map(function (k) {
      return badgeHTML(k, true, false);
    }).join('');

    badgeTrack.innerHTML = first + second;
  }


  // ==========================================
  // PUBLIC API
  // ==========================================

  window.NOVEL = {

    STORY: STORY,
    ENDINGS: ENDINGS,
    connections: connections,
    applyLit: applyLit,
    lockState: lockState,
    CLUES: CLUES,
    PHOTOS: PHOTOS,

    addClue: function (id) {
      if (!CLUES[id] || progress.clues[id]) return false;
      progress.clues[id] = true;
      save();
      return true;
    },

    getClues: function () {
      return CLUE_ORDER.map(function (id) {
        return { id: id, name: CLUES[id].name, text: CLUES[id].text, found: !!progress.clues[id] };
      });
    },

    badgeIcon: function (key) {
      return BADGE_ICONS[key] || BADGE_ICONS.locked;
    },

    getProgress: function () {
      return {
        visited: Object.keys(progress.visited).length,
        endings: Object.keys(progress.endings).length,
        totalEndings: ENDING_ORDER.length
      };
    },

    // Called by the game whenever a message node starts playing
    visit: function (id) {
      if (progress.visited[id]) return;

      progress.visited[id] = true;
      save();

      updateNode(id);
      applyLit();
    },

    // Called when a path reaches its ending. Returns { name, isNew }
    unlock: function (key) {
      var ending = ENDINGS[key];
      if (!ending) return null;

      var isNew = !progress.endings[key];

      progress.endings[key] = true;
      save();

      renderBadges(isNew ? key : null);
      updateProgressLabel();

      return { name: ending.name, isNew: isNew };
    },

    reset: function () {
      progress = { visited: {}, endings: {}, clues: {} };
      save();

      Object.keys(STORY).forEach(updateNode);
      renderBadges(null);
      updateProgressLabel();
      applyLit();
    }

  };

  buildTimeline();
  renderBadges(null);

})();

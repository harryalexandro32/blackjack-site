// Case 6. Format notes live in ./README.md.
export default {
  id: "final-lecture",
  title: "The Final Lecture",
  level: 4,
  setting: "The engineering faculty of a university in Bandung, the night before a big announcement",
  intro: "Tomorrow at nine, Prof. Gunawan Halim was to stand in front of the press and announce the work of his life: a cheap water-filter membrane that could bring clean water to thousands of villages. Tonight, as always before a big day, he locked himself into Archive Room B in the faculty basement to check his records one last time, thumb-bolt thrown, nobody allowed in. At twenty past eleven his wife came to fetch him and he didn't answer. Security forced the door. He was lying at the foot of the rolling ladder, dead. The room was bolted from the inside, and the door log shows that nobody else went in. It looks like a fall. The coroner isn't so sure.",
  victim: { id: "gunawan", name: "Prof. Gunawan Halim", about: "61, professor of materials engineering. Brilliant, secretive, stubborn, and careless with his own health." },
  times: ["19:30", "20:15", "21:00", "21:45", "22:30"],
  objects: [
    { id: "plaque", name: "Award plaque", about: "A heavy glass block on a steel base with gold-leaf letters: 'Faculty Researcher of the Year'. It was to be presented to Prof. Gunawan tomorrow." },
    { id: "chemicals", name: "Lab chemicals", about: "The basement lab next door to the archive is full of solvents and reagents." },
    { id: "ladder", name: "Rolling ladder", about: "A steel library ladder on wheels that runs along the archive shelves. He was found at its foot." },
    { id: "opener", name: "Letter opener", about: "A brass letter opener on the archive desk." },
    { id: "extinguisher", name: "Fire extinguisher", about: "A red steel cylinder. One hangs on every stairwell landing and one in the archive." },
    { id: "cable", name: "Charger cable", about: "His laptop charger cable, plugged in at the archive desk and trailing across the floor." }
  ],
  cast: [
    {
      id: "rizky", name: "Rizky", role: "PhD student", core: true,
      about: "28. Prof. Gunawan's PhD student. Works in the third-floor postgrad room, which has a glass wall onto the corridor.",
      brief: "You are Rizky, Prof. Gunawan's PhD student. You've spent the evening preparing his slides for tomorrow in the postgrad room on the third floor. This afternoon the Dean sent you to collect the award plaque from the engraver.",
      secret: "Some of the numbers in chapter three of your thesis are invented. This afternoon Prof emailed you: 'See me after the announcement about your chapter three numbers.' At 22:25 you went down to the archive to beg him not to report you.",
      dodge: ["time:22:30", "person:gunawan"],
      answers: {
        "time:19:30": "In Prof's office going through tomorrow's slides, until Bu Lina arrived with his dinner at half past seven. He was in a great mood. Then I went back to the postgrad room.",
        "time:20:15": "In the postgrad room. At about ten past eight I saw Prof go into the back stairwell with his laptop bag, on his way down to the archive. A few minutes later a woman came out of that same stairwell door and walked off fast down the corridor. I only saw her back. Dark clothes.",
        "time:21:00": "Still in the postgrad room. I emailed Prof the final slides at nine. No reply.",
        "time:21:45": "Printing the slides. The printer jammed twice.",
        "time:22:30": "At about twenty-five past ten I went down to the archive. My card beeped green but the door wouldn't move; the bolt was on. I knocked and called. Nothing. I slid the printouts under the door with a note and left. I wanted to talk to him about my thesis before tomorrow.",
        "person:gunawan": "He was hard on me, but he made me a scientist. This afternoon he emailed me: 'See me after the announcement about your chapter three numbers.' I knew what that meant.",
        "person:sulastri": "The Dean sent me to collect the award plaque from the engraver. I put it in her hands at four o'clock, in its box.",
        "person:tumini": "Bu Tumini was mopping the basement corridor when I went down. She saw me at the door.",
        "person:joko": "Mas Joko practically lives in that basement lab.",
        "person:hadi": "Dr. Hadi calls Prof 'the thief' when he thinks nobody's listening.",
        "object:plaque": "A heavy glass block on a steel base, gold-leaf letters. I collected it from the engraver at three and gave it to the Dean at four.",
        "object:ladder": "The archive ladder rolls if you don't lock the wheels. Prof never locked them."
      }
    },
    {
      id: "hadi", name: "Dr. Hadi", role: "Rival professor",
      about: "58. Professor in the same faculty. His office is on the second floor, next to the back stairwell.",
      brief: "You are Dr. Hadi Santoso. Twenty years ago you and Gunawan wrote a paper together and it came out with only his name on it. You never forgave him. Tonight you attended the Dean's dinner for the donors in the faculty lounge.",
      secret: "For a year you've been having an affair with Gunawan's wife, Lina. She stopped at your office this evening, and tonight you slipped out to the balcony to talk to her on the phone.",
      dodge: ["person:lina"],
      answers: {
        "time:19:30": "In my office on the second floor, next to the back stairwell, marking papers. Lina Halim stopped by on her way out and left around eight.",
        "time:20:15": "Still in my office. At about ten past eight there was a thud in the back stairwell above me, like a box of books dropped on a landing. Then quick footsteps going up, not down. I didn't look. People have been carrying things up and down all day for tomorrow.",
        "time:21:00": "At the donors' dinner in the faculty lounge. The Dean was already at the head of the table when I arrived at nine.",
        "time:21:45": "Still at the dinner. The Dean made a little speech about 'our faculty's great day tomorrow'. She never left the room while I was there.",
        "time:22:30": "Out on the lounge balcony from about a quarter past ten until twenty to eleven, smoking and on the phone. When I came back the Dean was right where I'd left her.",
        "person:gunawan": "He built his name on a paper we wrote together, with only his name on it. I won't pretend I'm crying.",
        "person:lina": "Lina and I have been seeing each other for a year. She came by my office tonight, and it was her I was on the phone to from the balcony.",
        "person:sulastri": "Sulastri wanted that patent sold to a water company. Gunawan wanted it free for the villages. They'd been at each other's throats all month.",
        "person:rizky": "The student has looked terrified all week.",
        "person:joko": "Joko is the only man in this faculty who can fix anything.",
        "object:extinguisher": "The extinguisher on the second-floor stairwell landing was on its hook when I went down to the dinner at nine.",
        "object:plaque": "Faculty Researcher of the Year. It should have been mine twenty years ago."
      }
    },
    {
      id: "sulastri", name: "Prof. Sulastri", role: "Dean", core: true,
      about: "57. Dean of the engineering faculty. Her office is on the third floor. Tonight she hosted a dinner for the faculty's donors.",
      brief: "You are Prof. Sulastri, Dean of the engineering faculty. Tomorrow's announcement was meant to be the faculty's proudest day, and you were to present Gunawan with the Researcher of the Year award.",
      secret: "",
      dodge: [],
      answers: {
        "time:19:30": "In my office, finishing tomorrow's programme. Gunawan put his head round the door at about ten to eight. He was wound up; it was a big day tomorrow.",
        "time:21:00": "At the donors' dinner in the faculty lounge, from about ten to nine. I was hosting.",
        "time:21:45": "Still at the dinner. Dr. Hadi sat on my left and checked his phone the whole time.",
        "time:22:30": "At the dinner until eleven. I never left the room; the donors will tell you.",
        "person:gunawan": "A brilliant scientist and a difficult colleague. Tomorrow was going to make this faculty famous.",
        "person:hadi": "Hadi never forgave Gunawan for that paper twenty years ago.",
        "person:rizky": "Gunawan's student. He collected the award from the engraver for me this afternoon.",
        "person:lina": "Lina brought him his dinner like a schoolboy. I passed her in the corridor at about a quarter to eight.",
        "person:tumini": "The night cleaner has keys to every room in this building, the archive included.",
        "person:joko": "Joko runs the basement lab. He and Gunawan were close.",
        "object:plaque": "The award was for Gunawan, to be presented tomorrow. I kept it in its box in my office.",
        "object:ladder": "That ladder has been a danger for years. I signed a request to replace it."
      }
    },
    {
      id: "tumini", name: "Bu Tumini", role: "Night cleaner", core: true,
      about: "50. The night cleaner, always in her pale blue uniform, pushing her trolley. She has a master key to every room.",
      brief: "You are Bu Tumini, the faculty's night cleaner for twelve years. You know every corridor, every bin and every footstep in this building. You push your trolley floor to floor in the service lift.",
      secret: "Your son has been out of work for months and has nowhere to stay, so some nights you let him sleep in the ground-floor prayer room. If the faculty finds out, you'll lose your job.",
      dodge: ["time:21:45"],
      answers: {
        "time:19:30": "Cleaning the third-floor corridor. At about ten to eight Prof Gunawan went into the Dean's office and I heard him shout, 'You signed it in my name? Tomorrow everybody will know.' Then he came out and went back to his own office.",
        "time:20:15": "Still on the third floor, emptying bins. At about a quarter past eight the Dean's door was open and her lamp was on, but nobody was inside. The box for tomorrow's award lay open on her desk, empty. I came up in the service lift; I never take the back stairs with my trolley.",
        "time:21:00": "Mopping the front stairs on the second floor. Only the front stairs tonight. The back stairs I do on Fridays.",
        "time:21:45": "In the prayer room on the ground floor with my son. He's out of work and sleeps there some nights. I'm not allowed to let him.",
        "time:22:30": "Mopping the basement corridor. At about twenty-five past ten the student, Mas Rizky, used his card on the archive door, knocked, called, slid some papers under it and went away. There was a light under the door. I thought Prof had fallen asleep over his papers.",
        "person:gunawan": "He always said good evening to me. Tonight, after he shouted at the Dean, he walked back to his office humming.",
        "person:sulastri": "The Dean was carrying a gift box along the corridor at about a quarter to eight. The award, I suppose.",
        "person:rizky": "Mas Rizky looks like he hasn't slept for a week.",
        "person:joko": "Mas Joko once gave me a bottle of 'cleaning alcohol' from the lab. I didn't ask where it came from.",
        "object:extinguisher": "Every extinguisher in the building was on its hook when I did my round. I check them. It's on my list.",
        "object:ladder": "Prof never locked the wheels on that ladder. I told him a hundred times."
      }
    },
    {
      id: "joko", name: "Mas Joko", role: "Lab technician", core: true,
      about: "35. Runs the basement lab, next door to the archive. Thin walls.",
      brief: "You are Joko, technician of the basement lab next door to Archive Room B. You've been running membrane samples all evening for tomorrow's announcement.",
      secret: "For two years you've been taking lab ethanol home and selling it. Prof Gunawan never noticed, but an audit would.",
      dodge: ["object:chemicals"],
      answers: {
        "time:19:30": "In the basement lab, running membrane samples for tomorrow. Alone.",
        "time:20:15": "Still in the lab, alone with my samples. Nobody came down.",
        "time:21:00": "At about twenty to nine Prof walked into the lab holding the back of his head, blood in his hair. He said he must have slipped on the back stairs; the last thing he remembered was leaving his office. I gave him two paracetamol and an ice pack and begged him to go to hospital. He laughed and said, 'After nine tomorrow.' Just after nine I heard him bolt the archive door.",
        "time:21:45": "In the lab. Through the wall, at about ten to ten, I heard Prof on the phone, loud and slow, saying the same things twice.",
        "time:22:30": "Packing up. At about twenty past ten there was a crash through the wall, metal hitting the floor. I thought he'd knocked a box off the ladder. I wish I'd gone and knocked.",
        "person:gunawan": "He hated doctors. With a head wound like that, any sane man would have gone to hospital.",
        "person:sulastri": "The Dean came down here last week asking what the patent would be worth to a private company. I told her that was Prof's business.",
        "person:rizky": "Rizky's results in chapter three were too clean. Prof noticed.",
        "person:tumini": "Bu Tumini keeps this whole building alive.",
        "person:lina": "Bu Lina rang the lab phone once last month looking for Prof. She sounded tired of looking for him.",
        "object:chemicals": "Nothing missing that would hurt anyone. I take a little lab alcohol home and sell it. That's all.",
        "object:ladder": "The archive ladder rolls. I've heard it bang into the end shelf through the wall a dozen times."
      }
    },
    {
      id: "lina", name: "Bu Lina", role: "The professor's wife",
      about: "55. Married to Gunawan for thirty years. She found him tonight with security.",
      brief: "You are Lina, Gunawan's wife for thirty years. You brought him his dinner and a clean shirt this evening, then went home. When he stopped answering his phone, you drove back to campus.",
      secret: "For a year you've been having an affair with Dr. Hadi. You stopped at his office for ten minutes tonight on your way out, and you talked to him on the phone later.",
      dodge: ["person:hadi"],
      answers: {
        "time:19:30": "I brought Gunawan his dinner and a clean shirt for tomorrow at half past seven. He was full of jokes, not a scratch on him. I left his office at a quarter to eight. On my way out I passed the Dean in the corridor, carrying a gift box.",
        "time:20:15": "Driving home. I was home by half past eight.",
        "time:21:00": "At home, ironing his batik for tomorrow.",
        "time:21:45": "At ten to ten Gunawan rang me. He sounded drunk, and he doesn't drink. Slow, slurring, telling me twice he'd had a 'silly fall' and his head ached. I told him to come home. He said he had to check one more box.",
        "time:22:30": "At home. I rang him at twenty past ten. No answer. I rang again at twenty to eleven. Nothing. At eleven I got in the car and drove back to campus.",
        "person:gunawan": "Thirty years married. Some days he loved that membrane more than me.",
        "person:hadi": "Hadi and I have been close this past year. I stopped at his office for ten minutes tonight on my way out.",
        "person:sulastri": "Sulastri smiles with her mouth only. Last week Gunawan told me, 'She's done something with my patent, and tomorrow I'll say so in front of everyone.'",
        "person:rizky": "Gunawan worried about that boy.",
        "person:tumini": "Bu Tumini was the one who held my hand while they forced the door.",
        "object:cable": "He always left his charger cable trailing across the floor. I've tripped on it a hundred times at home."
      }
    }
  ],
  clues: [
    { id: "doorlog", title: "The archive door log", text: "21:02 G. HALIM: door opened. 22:25 R. PRATAMA: card accepted, door did not open (bolted). 23:20: forced open by security. Nothing else all evening." },
    { id: "bolt", title: "The archive door", text: "The thumb-bolt is thrown from the inside; the frame is splintered where security forced it. Nobody could have thrown that bolt from outside." },
    { id: "stairwell", title: "The back stairwell", text: "On the landing between the third and second floors: a few dried drops of blood, and a sliver of glass with gold leaf on it wedged against the skirting board. The steps are dusty and dry. No mop has touched them tonight." },
    { id: "office", title: "The Dean's office", text: "The award plaque sits in its box on the Dean's desk, polished spotless. One bottom corner of the glass is chipped." },
    { id: "labbin", title: "The lab bin", text: "A used ice pack, a paracetamol strip with two tablets gone, and a paper towel with dried blood on it." },
    { id: "licence", title: "The Dean's drawer", text: "An exclusive licence for the membrane patent, sold to a private water company and signed by the Dean 'for and on behalf of the inventor'. Dated last month." },
    { id: "speech", title: "Prof's speech", text: "On his laptop, tomorrow's speech ends: 'This membrane belongs to everyone. And I will tell you who tried to sell it behind my back.'" },
    { id: "phone", title: "Prof's phone", text: "Outgoing call at 21:50 to 'Lina', four minutes. Missed calls from 'Lina' at 22:20 and 22:40." },
    { id: "ladder", title: "The rolling ladder", text: "Its wheels are unlocked. It has rolled to the end of its rail and hit the end shelf; a box of files lies spilled at its foot." },
    { id: "printouts", title: "Under the archive door", text: "A stack of slides pushed under the door from outside, with a sticky note: 'Prof, please can we talk about ch. 3 before tomorrow? R.'" },
    { id: "hadiphone", title: "Dr. Hadi's phone", text: "A call from 'L.' from 22:22 to 22:38. Earlier today: 'Can't wait for tomorrow to be over. L.'" },
    { id: "toilet", title: "The third-floor ladies' toilet", text: "A damp wad of paper towels in the bin, pink with watered-down blood. Someone washed something here tonight." }
  ],
  coroner: [
    "Time of death: between ten and eleven at night.",
    "He died of bleeding inside the skull. No cuts, no marks on the throat.",
    "No poison: nothing in his blood but paracetamol. The bruise on his forehead came from falling forward onto the floor, and it did not kill him.",
    "The fatal bleed comes from a separate wound on the back of the head, made one to three hours before death. With a bleed like this a man can walk, talk and even forget the blow, until he suddenly collapses.",
    "The wound on the back of the head has a straight edge and a sharp corner. Nothing rounded made it.",
    "There are glass splinters and flecks of gold leaf in the wound on the back of the head."
  ],
  solution: "sealed:eyJraWxsZXIiOiJzdWxhc3RyaSIsIndlYXBvbiI6InBsYXF1ZSIsImtpbGxlckJyaWVmIjoiWW91IGtpbGxlZCBHdW5hd2FuLiBMYXN0IG1vbnRoIHlvdSBzZWNyZXRseSBzaWduZWQgYW4gZXhjbHVzaXZlIGxpY2VuY2UgZm9yIGhpcyBwYXRlbnQgdG8gYSB3YXRlciBjb21wYW55LCAnb24gYmVoYWxmIG9mIHRoZSBpbnZlbnRvcicsIHdpdGggYSBmYXQgY29uc3VsdGluZyBmZWUgZm9yIHlvdXJzZWxmLiBBdCB0ZW4gdG8gZWlnaHQgaGUgZm91bmQgb3V0IGFuZCBzaG91dGVkIHRoYXQgdG9tb3Jyb3cgZXZlcnlvbmUgd291bGQga25vdy4gWW91IHRvb2sgdGhlIGF3YXJkIHBsYXF1ZSBvdXQgb2YgaXRzIGJveCBhbmQgYXQgZWlnaHQgc2xpcHBlZCBpbnRvIHRoZSBiYWNrIHN0YWlyd2VsbCB0byB3YWl0LCBiZWNhdXNlIGhlIGFsd2F5cyBnb2VzIGRvd24gdG8gdGhlIGFyY2hpdmUgYXQgYWJvdXQgZWlnaHQuIEF0IHRlbiBwYXN0IGVpZ2h0IHlvdSBoaXQgaGltIG9uIHRoZSBiYWNrIG9mIHRoZSBoZWFkIGZyb20gYmVoaW5kIHdpdGggdGhlIHBsYXF1ZS4gSGUgd2VudCBkb3duIG9uIHRoZSBsYW5kaW5nIGFuZCB5b3UgcmFuIGJhY2sgdXAsIHdhc2hlZCB0aGUgcGxhcXVlIGluIHRoZSBsYWRpZXMnIHRvaWxldCBhbmQgcHV0IGl0IGJhY2sgaW4gaXRzIGJveC4gWW91IHRob3VnaHQgaGUgd2FzIGRlYWQuIEhlIHdhc24ndDogaGUgd29rZSB1cCByZW1lbWJlcmluZyBub3RoaW5nLCB3ZW50IGRvd24gdG8gdGhlIGxhYiwgdGhlbiBib2x0ZWQgaGltc2VsZiBpbnRvIHRoZSBhcmNoaXZlLCBhbmQgZGllZCB0aGVyZSB0d28gaG91cnMgbGF0ZXIgb2YgdGhlIGJsZWVkIHdoaWxlIHlvdSB3ZXJlIGhvc3RpbmcgdGhlIGRvbm9ycycgZGlubmVyIGluIGZyb250IG9mIGEgcm9vbSBmdWxsIG9mIHdpdG5lc3Nlcy4gWW91ciBzdG9yeTogeW91IHdlcmUgYXQgeW91ciBkZXNrIHdpdGggdGhlIGRvb3Igc2h1dCwgd3JpdGluZyB0b21vcnJvdydzIHNwZWVjaCwgZnJvbSBlaWdodCB1bnRpbCB0aGUgZGlubmVyLiIsImhvdyI6IkRlYW4gU3VsYXN0cmkgc3RydWNrIEd1bmF3YW4gb24gdGhlIGJhY2sgb2YgdGhlIGhlYWQgd2l0aCB0aGUgYXdhcmQgcGxhcXVlIGluIHRoZSBiYWNrIHN0YWlyd2VsbCBhdCBhYm91dCAyMDoxMCwgYWZ0ZXIgaGUgZm91bmQgb3V0IHNoZSBoYWQgc2VjcmV0bHkgc29sZCBoaXMgcGF0ZW50LiBTaGUgcmFuIGJhY2sgdXAgdG8gdGhlIHRoaXJkIGZsb29yIGFuZCB3YXNoZWQgdGhlIHBsYXF1ZS4gR3VuYXdhbiBjYW1lIHJvdW5kIHdpdGggbm8gbWVtb3J5IG9mIHRoZSBibG93LCB0aG91Z2h0IGhlJ2Qgc2xpcHBlZCwgZ290IHBhcmFjZXRhbW9sIGZyb20gSm9rbywgYW5kIGJvbHRlZCBoaW1zZWxmIGludG8gdGhlIGFyY2hpdmUgYXQgMjE6MDIuIFRoZSBibGVlZCBpbnNpZGUgaGlzIHNrdWxsIGdyZXcgZm9yIHR3byBob3VyczogaGUgc2x1cnJlZCBvbiB0aGUgcGhvbmUgdG8gTGluYSBhdCAyMTo1MCBhbmQgY29sbGFwc2VkIGF0IGFib3V0IDIyOjIwLiBUaGUgbG9ja2VkIHJvb20gd2FzIHJlYWwsIGJ1dCB0aGUgbXVyZGVyIGhhcHBlbmVkIHR3byBob3VycyBlYXJsaWVyIGFuZCB0d28gZmxvb3JzIHVwLCB3aGlsZSB0aGUgRGVhbidzICdhaXJ0aWdodCcgYWxpYmkgY292ZXJlZCBvbmx5IHRoZSB0aW1lIGhlIGRpZWQuIiwiZ2l2ZWF3YXlzIjpbIlRoZSBmYXRhbCB3b3VuZCB3YXMgbWFkZSBvbmUgdG8gdGhyZWUgaG91cnMgYmVmb3JlIGRlYXRoLCBzbyB0aGUgbG9ja2VkIHJvb20gYW5kIGV2ZXJ5b25lJ3MgMjI6MDAtMjM6MDAgYWxpYmlzIGRvbid0IG1hdHRlcjogaGUgbG9ja2VkIGhpbXNlbGYgaW4gYWxyZWFkeSBpbmp1cmVkLiIsIkxpbmEgc2F3IGhpbSB1bmh1cnQgYXQgMTk6NDUuIFJpemt5IHNhdyBoaW0gZ28gaW50byB0aGUgYmFjayBzdGFpcndlbGwgYXQgYWJvdXQgMjA6MTAuIEhhZGkgaGVhcmQgYSB0aHVkIHRoZXJlIGF0IDIwOjEwIGFuZCBxdWljayBmb290c3RlcHMgZ29pbmcgdXAuIEpva28gc2F3IGhpbSBhdCAyMDo0MCB3aXRoIGJsb29kIGluIGhpcyBoYWlyLCByZW1lbWJlcmluZyBub3RoaW5nIGFmdGVyIGxlYXZpbmcgaGlzIG9mZmljZS4iLCJIZSBkaWRuJ3Qgc2xpcDogVHVtaW5pIGRpZG4ndCBtb3AgdGhlIGJhY2sgc3RhaXJzIHRvbmlnaHQsIGFuZCB0aGUgc3RhaXJ3ZWxsIGNsdWUgc2hvd3MgZHJ5LCBkdXN0eSBzdGVwcyB3aXRoIGJsb29kIGFuZCBhIHNsaXZlciBvZiBnb2xkLWxlYWZlZCBnbGFzcyBvbiB0aGUgbGFuZGluZy4iLCJBIHdvbWFuIGluIGRhcmsgY2xvdGhlcyBjYW1lIHVwIG91dCBvZiB0aGUgc3RhaXJ3ZWxsIGFmdGVyIHRoZSB0aHVkIChSaXpreSkuIE5vdCBUdW1pbmksIGluIGhlciBwYWxlIGJsdWUgdW5pZm9ybSwgd2hvIGFsd2F5cyB1c2VzIHRoZSBsaWZ0LiIsIlRoZSBEZWFuIHNheXMgc2hlIHdhcyBhdCBoZXIgZGVzayBmcm9tIGVpZ2h0IHVudGlsIHRoZSBkaW5uZXIsIGJ1dCBhdCAyMDoxNSBUdW1pbmkgZm91bmQgaGVyIG9mZmljZSBlbXB0eSBhbmQgdGhlIGF3YXJkIGJveCBvcGVuIGFuZCBlbXB0eS4iLCJTdHJhaWdodCBlZGdlLCBzaGFycCBjb3JuZXIsIGdsYXNzIGFuZCBnb2xkIGxlYWY6IHRoZSBhd2FyZCBwbGFxdWUsIHdoaWNoIFJpemt5IGhhbmRlZCB0aGUgRGVhbiBhdCBmb3VyLiBNb3RpdmU6IHNoZSBoYWQgc2VjcmV0bHkgc29sZCBoaXMgcGF0ZW50LCBhbmQgaGUgc2hvdXRlZCBhdCBoZXIgYXQgdGVuIHRvIGVpZ2h0IHRoYXQgdG9tb3Jyb3cgZXZlcnlvbmUgd291bGQga25vdy4iXSwiY292ZXIiOnsidGltZToyMDoxNSI6IkF0IG15IGRlc2sgd2l0aCB0aGUgZG9vciBzaHV0LCByZXdyaXRpbmcgdG9tb3Jyb3cncyBzcGVlY2gsIGZyb20gZWlnaHQgbydjbG9jayB1bnRpbCBhYm91dCB0d2VudHkgdG8gbmluZS4gVGhlbiBJIHdlbnQgZG93biB0byB0aGUgbG91bmdlIGZvciB0aGUgZGlubmVyLiJ9LCJsaWVzIjp7Im9iamVjdDpwbGFxdWUiOiJJIHNlbnQgdGhlIHBsYXF1ZSBkb3duIHRvIHRoZSBzZW1pbmFyIHJvb20gd2l0aCBSaXpreSB0aGlzIGFmdGVybm9vbi4gSSBoYXZlbid0IHNlZW4gaXQgc2luY2UuIiwicGVyc29uOmd1bmF3YW4iOiJXZSBuZXZlciBoYWQgYSBjcm9zcyB3b3JkLiBJIHdhcyBwcm91ZCBvZiBoaW0uIn19"
};

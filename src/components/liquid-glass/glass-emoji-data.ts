// The emoji of GlassEmojiPicker: every one Unicode recommends (Emoji 18, without the skin tones, which the
// picker puts in itself), in the order of its emoji-test, with CLDR's English names and search words.
// Generated from emojibase-data 18.0.0 (https://github.com/milesj/emojibase), which is made from Unicode's
// emoji-test.txt and CLDR's annotations. Do not edit by hand.
// COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass
//
// Unicode's data: Copyright (c) 1991-2025 Unicode, Inc., Unicode License v3 (https://www.unicode.org/license.txt).
// emojibase-data: MIT License. Copyright (c) 2017-2019 Miles Johnson Permission is hereby granted, free of charge,
// to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in
// the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions: The above copyright notice and this permission notice
// shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS",
// WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
// COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

/**
 * A line for each: the emoji, `*` if it takes a skin tone, `+` if its man and
 * its woman come after it, `~15` if it is newer than Emoji 13 (some systems
 * cannot draw it), its name, and after `;` the other words it is found by.
 */
export const EMOJI_DATA = {
  people: `😀 grinning face;smile happy teeth laugh
😃 grinning face with big eyes;smiley mouth open happy
😄 grinning face with smiling eyes;closed mouth open happy
😁 beaming face with smiling eyes;grin happy teeth nice
😆 grinning squinting face;laughing satisfied lol smile
😅 grinning face with sweat;smile mouth open cold
🤣 rolling on the floor laughing;rofl happy tear crying
😂 face with tears of joy;lmao happy feels crying
🙂 slightly smiling face;happy
🙃 upside-down face;smile hehe
🫠~14 melting face;hot lol sarcastic embarrassed
🫫~18 cracking face;tension breaking transformation
😉 winking face;flirt slide sexy
😊 smiling face with smiling eyes;blush closed glad
😇 smiling face with halo;innocent fantasy tale fairy
🥰 smiling face with hearts;three love ily romance
😍 smiling face with heart-eyes;love 143 ily romance
🤩 star-struck;grinning eyes smile excited
😘 face blowing a kiss;heart love ily bae
😗 kissing face;love 143 ily dating
☺️ smiling face;relaxed happy outlined
😚 kissing face with closed eyes;143 ily dating bae
😙 kissing face with smiling eyes;love 143 ily dating
🥲 smiling face with tear;happy joy proud relieved
😋 face savoring food;yum smile full hungry
😛 face with tongue;stuck sweet party awesome
😜 winking face with tongue;stuck eye party yolo
🤪 zany face;grinning one large small
😝 squinting face with tongue;stuck closed eyes omg
🤑 money-mouth face;paid
🤗 smiling face with open hands;hugs hugging
🤭 face with hand over mouth;smiling eyes covering secret
🫢~14 face with open eyes and hand over mouth;gasp omg scared quiet
🫣~14 face with peeking eye;scared hide embarrass peep
🤫 shushing face;finger covering closed lips
🤔 thinking face;wtf hmm
🫡~14 saluting face;good luck yes
🤐 zipper-mouth face;secret quiet keep
🤨 face with raised eyebrow;one surprise disbelief what
😐 neutral face;whatever unhappy shade awkward
😑 expressionless face;omg whatever dead unhappy
😶 face without mouth;secret quiet awkward expressionless
🫥~14 dotted line face;whatever meh hide disappear
😶‍🌫️~13.1 face in clouds;head fog
😏 smirking face;flirt shade homie sly
😒 unamused face;whatever unhappy smh bored
🙄 face with rolling eyes;whatever shade ugh
😬 grimacing face;smile grinning awkward dentist
😮‍💨~13.1 face exhaling;smoke blow smiley gasp
🤥 lying face
🫨~15 shaking face;omg surprise shock wow
🙂‍↔️~15.1 head shaking horizontally
🙂‍↕️~15.1 head shaking vertically;yes
😌 relieved face;peace zen calm
😔 pensive face;sad disappointed bored awful
😪 sleepy face;sad good night tired
🤤 drooling face
😴 sleeping face;whatever good night tired
🫩~16 face with bags under eyes;tired bored sleepy weary
😷 face with medical mask;cold doctor sick dentist
🤒 face with thermometer;sick
🤕 face with head-bandage;hurt injury ouch
🤢 nauseated face;sick gross vomit
🤮 face vomiting;open mouth sick throw
🤧 sneezing face;sick fever flu
🥵 hot face;red heat tongue dying
🥶 cold face;blue teeth
🥴 woozy face;eyes mouth dizzy drunk
😵 face with crossed-out eyes;dizzy knocked dead feels
😵‍💫~13.1 face with spiral eyes;dizzy omg confused whoa
🤯 exploding head;shocked way
🤠 cowboy hat face
🥳 partying face;hooray celebration happy excited
🥸 disguised face;glasses nose spy eyebrow
😎 smiling face with sunglasses;cool too beach bright
🤓 nerd face;glasses intelligent smart
🧐 face with monocle;fancy rich
😕 confused face;sad frown meh dunno
🫤~14 face with diagonal mouth;whatever disappointed frustrated meh
😟 worried face;sad nervous surprised anxious
🙁 slightly frowning face;sad
☹️ frowning face;white sad
😮 face with open mouth;omg surprised wow shocked
😯 hushed face;omg surprised whoa epic
😲 astonished face;omg shocked cost way
😳 flushed face;dead hot disbelief wow
🫪~17 distorted face;surprised shocked bloated panic
🥺 pleading face;eyes sad big pretty
🥹~14 face holding back tears;watery eyes sad joy
😦 frowning face with open mouth;scary surprise wow what
😧 anguished face;unhappy scary surprise wow
😨 fearful face;scared anxious blame worried
😰 anxious face with sweat;cold mouth open blue
😥 sad but relieved face;disappointed time sweat anxious
😢 crying face;sad feels unhappy tear
😭 loudly crying face;sob sad unhappy tear
😱 face screaming in fear;scared surprised shocked epic
😖 confounded face;sad feels mad frustrated
😣 persevering face;headache
😞 disappointed face;sad unhappy awful blame
😓 downcast face with sweat;sad cold feels scared
😩 weary face;sad feels unhappy mad
😫 tired face;sad feels nap cost
🥱 yawning face;whatever night tired sleep
😤 face with steam from nose;triumph feels unhappy mad
😡 enraged face;pout rage red feels
😠 angry face;feels unhappy mad upset
🤬 face with symbols on mouth;cursing serious covering censored
😈 smiling face with horns;imp fantasy tale fairy
👿 angry face with horns;imp fantasy tale fairy
💀 skull;tale fairy dead monster
☠️ skull and crossbones;dead monster death bone
💩 pile of poo;hankey poop shit comic
🤡 clown face
👹 ogre;japanese fantasy tale fairy
👺 goblin;japanese fantasy tale fairy
👻 ghost;fantasy tale fairy excited
👽 alien;fantasy space tale fairy
👾 alien monster;space invader fantasy game
🤖 robot;monster
😺 grinning cat;smiley animal mouth open
😸 grinning cat with smiling eyes;closed animal
😹 cat with tears of joy;animal laugh lol
😻 smiling cat with heart-eyes;animal love
😼 cat with wry smile;smirk animal
😽 kissing cat;animal eyes closed
🙀 weary cat;scream animal surprised
😿 crying cat;animal sad tear
😾 pouting cat;animal
🙈 see-no-evil monkey;gesture omg forbidden prohibited
🙉 hear-no-evil monkey;animal gesture forbidden prohibited
🙊 speak-no-evil monkey;animal gesture forbidden prohibited
💌 love letter;heart romance mail valentine
💘 heart with arrow;cupid love 143 ily
💝 heart with ribbon;gift 143 ily emotion
💖 sparkling heart;143 ily emotion good
💗 growing heart;143 ily emotion xoxo
💓 beating heart;love 143 ily emotion
💞 revolving hearts;143 emotion anniversary adorbs
💕 two hearts;love 143 ily emotion
💟 heart decoration;white 143 emotion purple
❣️ heart exclamation;heavy mark ornament punctuation
💔 broken heart;sad emotion break
❤️‍🔥~13.1 heart on fire;love burn
❤️‍🩹~13.1 mending heart;well
❤️ red heart;love emotion
🩷~15 pink heart;love 143 ily emotion
🧡 orange heart;143
💛 yellow heart;love 143 ily emotion
💚 green heart;love 143 ily emotion
💙 blue heart;love 143 ily emotion
🩵~15 light blue heart;love 143 ily emotion
💜 purple heart;love 143 ily emotion
🤎 brown heart;143
🖤 black heart;evil
🩶~15 grey heart;gray love 143 ily
🤍 white heart;143
💋 kiss mark;heart emotion romance dating
💯 hundred points;100 full agree fleek
💢 anger symbol;comic mad upset angry
🫯~17 fight cloud;wrestle
💥 collision;boom comic explode
💫 dizzy;star comic shining shooting
💦 sweat droplets;water comic work drip
💨 dashing away;fast cloud comic smoke
🕳️ hole
💬 speech balloon;comic bubble dialog talk
👁️‍🗨️ eye in speech bubble;balloon
🗨️ left speech bubble;balloon dialog
🗯️ right anger bubble;mad angry balloon
💭 thought balloon;cloud comic bubble idea
💤 ZZZ;comic good night tired
👋* waving hand;wave hello ttyl
🤚* raised back of hand
🖐️* hand with fingers splayed;raised stop
✋* raised hand;high five stop
🖖* vulcan salute;spock hand finger
🫱*~14 rightwards hand;hold shake reach
🫲*~14 leftwards hand;hold shake reach
🫳*~14 palm down hand;pick drop
🫴*~14 palm up hand;hold catch know
🫷*~15 leftwards pushing hand;hold high stop
🫸*~15 rightwards pushing hand;hold high stop
👌* OK hand;sweet awesome three
🤌* pinched fingers;hand gesture hold
🤏* pinching hand;small fingers amount
✌️* victory hand;peace
🤞* crossed fingers;hand index middle
🫰*~14 hand with index finger and thumb crossed;heart love money
🤟* love-you gesture;hand sign ily
🤘* sign of the horns;metal hand finger
🤙* call me hand;hang
👈* backhand index pointing left;hand finger
👉* backhand index pointing right;hand finger
👆* backhand index pointing up;hand finger
🖕* middle finger;reversed hand extended
👇* backhand index pointing down;hand finger
☝️* index pointing up;hand finger
🫵*~14 index pointing at the viewer;forward hand finger
👍* thumbs up;+1 yes hand
👎* thumbs down;hand good bad
🫹~18 leftwards thumb sign;point neutral grip
🫺~18 rightwards thumb sign;point neutral grip
✊* raised fist;hand clenched punch
👊* oncoming fist;facepunch punch hand
🤛* left-facing fist
🤜* right-facing fist
👏* clapping hands;good excited awesome
🙌* raising hands;celebration gesture hooray
🫶*~14 heart hands;love
👐* open hands;hug jazz
🤲* palms up together;hands pray
🤝* handshake;shake
🙏* folded hands;pray gesture high
✍️* writing hand
💅* nail polish;care whatever done
🤳* selfie;phone camera
💪* flexed biceps;muscle right bro
🦾 mechanical arm;accessibility prosthetic
🦿 mechanical leg;accessibility prosthetic
🦵* leg;kick bent foot
🦶* foot;kick feet
👂* ear;sound body hear
🦻* ear with hearing aid;accessibility
👃* nose;body smell
🧠 brain;intelligent smart
🫀 anatomical heart;red pulse beat
🫁 lungs;organ
🦷 tooth;white teeth dentist
🦴 bone;dog skeleton
👀 eyes;omg body peep
👁️ eye;one body
👅 tongue;body
👄 mouth;lips kiss body
🫦~14 biting lip;kiss flirt nervous
👶* baby;newborn young pregnant
🧒* child;bright young eyed
👦* boy;child bright young
👧* girl;child zodiac bright
🧑* person
👱* person: blond hair
👨* man;bro
🧔* person: beard;whiskers
🧔‍♂️*~13.1 man: beard;whiskers
🧔‍♀️*~13.1 woman: beard;whiskers
👨‍🦰* man: red hair;bro
👨‍🦱* man: curly hair;bro
👨‍🦳* man: white hair;bro
👨‍🦲* man: bald;bro
👩* woman;lady
👩‍🦰* woman: red hair;lady
🧑‍🦰* person: red hair
👩‍🦱* woman: curly hair;lady
🧑‍🦱* person: curly hair
👩‍🦳* woman: white hair;lady
🧑‍🦳* person: white hair
👩‍🦲* woman: bald;lady
🧑‍🦲* person: bald
👱‍♀️* woman: blond hair
👱‍♂️* man: blond hair
🧓* older person;wise elderly
👴* old man;older bald wise
👵* old woman;older lady wise
🙍*+ person frowning;gesture disappointed upset
🙎*+ person pouting;disappointed frown upset
🙅*+ person gesturing NO;good hand forbidden
🙆*+ person gesturing OK;woman all good
💁*+ person tipping hand;information desk whatever
🙋*+ person raising hand;gesture pick question
🧏* deaf person;accessibility gesture ear
🧏‍♂️* deaf man;accessibility gesture ear
🧏‍♀️* deaf woman;accessibility gesture ear
🙇*+ person bowing;gesture meditation ask
🤦*+ person facepalming;palm omg disbelief
🤷*+ person shrugging;whatever doubt dunno
🧑‍⚕️*+ health worker;doctor nurse therapist
🧑‍🎓*+ student;graduate
🧑‍🏫*+ teacher;instructor lecturer professor
🧑‍⚖️*+ judge;law justice scales
🧑‍🌾*+ farmer;gardener rancher
🧑‍🍳*+ cook;chef
🧑‍🔧*+ mechanic;plumber electrician tradesperson
🧑‍🏭*+ factory worker;assembly industrial
🧑‍💼*+ office worker;white business collar
🧑‍🔬*+ scientist;biologist chemist engineer
🧑‍💻*+ technologist;computer coder developer
🧑‍🎤*+ singer;star rock actor
🧑‍🎨*+ artist;palette
🧑‍✈️*+ pilot;plane
🧑‍🚀*+ astronaut;space rocket
🧑‍🚒*+ firefighter
👮*+ police officer;cop law over
🕵️*+ detective;sleuth spy
💂*+ guard;helmet buckingham london
🥷* ninja;secret sly fight
👷*+ construction worker;man hat build
🫅*~14 person with crown;royalty
🤴* prince;fantasy tale fairy
👸* princess;fantasy tale fairy
👳*+ person wearing turban;man
👲* person with skullcap;man gua mao
🧕* woman with headscarf
🤵*+ person in tuxedo;wedding formal
👰*+ person with veil;bride wedding
🤰* pregnant woman
🫃*~14 pregnant man;full bloated belly
🫄*~14 pregnant person;full bloated stuffed
🤱* breast-feeding;woman baby nursing
👩‍🍼* woman feeding baby;newborn nursing mother
👨‍🍼* man feeding baby;newborn nursing nanny
🧑‍🍼* person feeding baby;newborn nursing nanny
👼* baby angel;fantasy tale fairy
🎅* Santa Claus;fantasy celebration tale
🤶* Mrs. Claus;mother christmas fantasy
🧑‍🎄* Mx Claus;fantasy celebration tale
🦸*+ superhero;good hero
🦹*+ supervillain;evil bad criminal
🧙*+ mage;fantasy magic play
🧚*+ fairy;fantasy tale myth
🧛*+ vampire;halloween scary teeth
🧜* merperson;fairytale ocean creature
🧜‍♂️* merman;fairytale ocean creature
🧜‍♀️* mermaid;fairytale ocean creature
🧝*+ elf;fantasy magic myth
🧞+ genie;fantasy myth lamp
🧟+ zombie;dead halloween scary
🧌~14 troll;fantasy tale fairy
🫈~17 hairy creature;forest
💆*+ person getting massage;relax spa headache
💇*+ person getting haircut;cut beauty chop
🚶*+ person walking;man pedestrian amble
🚶‍➡️*~15.1 person walking: facing right;man pedestrian amble
🚶‍♀️‍➡️*~15.1 woman walking: facing right;man pedestrian amble
🚶‍♂️‍➡️*~15.1 man walking: facing right;pedestrian amble gait
🧍*+ person standing
🧎*+ person kneeling
🧎‍➡️*~15.1 person kneeling: facing right
🧎‍♀️‍➡️*~15.1 woman kneeling: facing right
🧎‍♂️‍➡️*~15.1 man kneeling: facing right
🧑‍🦯* person with white cane;probing accessibility blind
🧑‍🦯‍➡️*~15.1 person with white cane: facing right;accessibility blind probing
👨‍🦯* man with white cane;probing accessibility blind
👨‍🦯‍➡️*~15.1 man with white cane: facing right;accessibility blind probing
👩‍🦯* woman with white cane;probing accessibility blind
👩‍🦯‍➡️*~15.1 woman with white cane: facing right;accessibility blind probing
🧑‍🦼* person in motorized wheelchair;accessibility
🧑‍🦼‍➡️*~15.1 person in motorized wheelchair: facing right;accessibility
👨‍🦼* man in motorized wheelchair;accessibility
👨‍🦼‍➡️*~15.1 man in motorized wheelchair: facing right;accessibility
👩‍🦼* woman in motorized wheelchair;accessibility
👩‍🦼‍➡️*~15.1 woman in motorized wheelchair: facing right;accessibility
🧑‍🦽* person in manual wheelchair;accessibility
🧑‍🦽‍➡️*~15.1 person in manual wheelchair: facing right;accessibility
👨‍🦽* man in manual wheelchair;accessibility
👨‍🦽‍➡️*~15.1 man in manual wheelchair: facing right;accessibility
👩‍🦽* woman in manual wheelchair;accessibility
👩‍🦽‍➡️*~15.1 woman in manual wheelchair: facing right;accessibility
🏃*+ person running;fast racing speed
🏃‍➡️*~15.1 person running: facing right;fast racing speed
🏃‍♀️‍➡️*~15.1 woman running: facing right;fast racing speed
🏃‍♂️‍➡️*~15.1 man running: facing right;fast racing speed
🧑‍🩰*~17 ballet dancer
💃* woman dancing;elegant festive salsa
🕺* man dancing;elegant festive salsa
🕴️* person in suit levitating;business man
👯*+ people with bunny ears;dancers partying double
🧖*+ person in steamy room;sauna relax spa
🧗*+ person climbing;mountain rock scale
🤺 person fencing
🏇* horse racing;sport riding racehorse
⛷️ skier;skiing snow
🏂* snowboarder;sport ski
🏌️*+ person golfing;ball green birdie
🏄*+ person surfing;sport ocean beach
🚣*+ person rowing boat;rowboat fishing lake
🏊*+ person swimming;sport freestyle triathlon
⛹️*+ person bouncing ball;throw athletic net
🏋️*+ person lifting weights;bodybuilder workout barbell
🚴*+ person biking;bicyclist sport bike
🚵*+ person mountain biking;bicyclist sport bike
🤸*+ person cartwheeling;doing happy excited
🤼*+ people wrestling;ring combat duel
🤽*+ person playing water polo;sport swimming
🤾*+ person playing handball;sport ball throw
🤹*+ person juggling;balance handle act
🧘*+ person in lotus position;cross relax peace
🛀* person taking bath
🛌* person in bed;sleeping accommodation good
🧑‍🤝‍🧑* people holding hands;dating bae couple
👭* women holding hands;two dating bae
👫* woman and man holding hands;couple dating bae
👬* men holding hands;two dating bae
💏* kiss;couplekiss heart love
👩‍❤️‍💋‍👨* kiss: woman, man;couplekiss heart love
👨‍❤️‍💋‍👨* kiss: man, man;couplekiss heart love
👩‍❤️‍💋‍👩* kiss: woman, woman;couplekiss heart love
💑* couple with heart;love romance dating
👩‍❤️‍👨* couple with heart: woman, man;love romance dating
👨‍❤️‍👨* couple with heart: man, man;love romance dating
👩‍❤️‍👩* couple with heart: woman, woman;love romance dating
👨‍👩‍👦 family: man, woman, boy;mwb child
👨‍👩‍👧 family: man, woman, girl;mwg child
👨‍👩‍👧‍👦 family: man, woman, girl, boy;mwgb child
👨‍👩‍👦‍👦 family: man, woman, boy, boy;mwbb child
👨‍👩‍👧‍👧 family: man, woman, girl, girl;mwgg child
👨‍👨‍👦 family: man, man, boy;mmb child
👨‍👨‍👧 family: man, man, girl;mmg child
👨‍👨‍👧‍👦 family: man, man, girl, boy;mmgb child
👨‍👨‍👦‍👦 family: man, man, boy, boy;mmbb child
👨‍👨‍👧‍👧 family: man, man, girl, girl;mmgg child
👩‍👩‍👦 family: woman, woman, boy;wwb child
👩‍👩‍👧 family: woman, woman, girl;wwg child
👩‍👩‍👧‍👦 family: woman, woman, girl, boy;wwgb child
👩‍👩‍👦‍👦 family: woman, woman, boy, boy;wwbb child
👩‍👩‍👧‍👧 family: woman, woman, girl, girl;wwgg child
👨‍👦 family: man, boy;child
👨‍👦‍👦 family: man, boy, boy;mbb child
👨‍👧 family: man, girl;child
👨‍👧‍👦 family: man, girl, boy;mgb child
👨‍👧‍👧 family: man, girl, girl;mgg child
👩‍👦 family: woman, boy;child
👩‍👦‍👦 family: woman, boy, boy;wbb child
👩‍👧 family: woman, girl;child
👩‍👧‍👦 family: woman, girl, boy;wgb child
👩‍👧‍👧 family: woman, girl, girl;wgg child
🗣️ speaking head;silhouette
👤 bust in silhouette
👥 busts in silhouette;bff friends
🫂 people hugging;love hello thanks
👪 family;child
🧑‍🧑‍🧒~15.1 family: adult, adult, child;aac
🧑‍🧑‍🧒‍🧒~15.1 family: adult, adult, child, child;aacc
🧑‍🧒~15.1 family: adult, child
🧑‍🧒‍🧒~15.1 family: adult, child, child;acc
👣 footprints;clothing walk print
🫆~16 fingerprint;safety clue detective`,
  nature: `🐵 monkey face;animal banana
🐒 monkey;animal banana
🦍 gorilla;animal
🦧 orangutan;animal monkey
🐶 dog face;animal pet adorbs
🐕 dog;dog2 animal pet
🦮 guide dog;animal accessibility blind
🐕‍🦺 service dog;animal accessibility
🐩 poodle;animal dog fluffy
🐺 wolf;animal
🦊 fox;animal
🦝 raccoon;animal sly
🐱 cat face;animal pet kitten
🐈 cat;cat2 animal pet
🐈‍⬛ black cat;animal halloween
🦁 lion;animal zodiac strong
🐯 tiger face;animal cat big
🐅 tiger;animal cat big
🐆 leopard;animal cat big
🐴 horse face;animal farm
🫎~15 moose;animal mammal
🫏~15 donkey;animal mammal
🐎 horse;racehorse animal farm
🦄 unicorn
🦓 zebra;animal
🦌 deer;animal
🦬 bison;animal buffalo
🐮 cow face;animal farm milk
🐂 ox;animal zodiac farm
🐃 water buffalo;animal zoo
🐄 cow;cow2 animal farm
🐷 pig face;animal farm bacon
🐖 pig;pig2 animal farm
🐗 boar;animal pig
🐽 pig nose;animal farm smell
🐏 ram;animal zodiac zoo
🐑 ewe;sheep animal farm
🐐 goat;animal zodiac farm
🐪 camel;dromedary animal one
🐫 two-hump camel;animal desert
🦙 llama;animal wool
🦒 giraffe;animal
🐘 elephant;animal
🦣 mammoth;animal large extinction
🦏 rhinoceros;animal
🦛 hippopotamus;animal
🐭 mouse face;animal
🐁 mouse;animal
🐀 rat;animal
🐹 hamster;animal pet
🐰 rabbit face;animal pet bunny
🐇 rabbit;animal pet bunny
🐿️ chipmunk;animal
🦫 beaver;animal teeth
🦔 hedgehog;animal
🦇 bat;animal vampire
🐻 bear;animal honey
🐻‍❄️ polar bear;animal white
🐨 koala;animal down bear
🐼 panda;animal bamboo
🦥 sloth
🦦 otter;animal fishing
🦨 skunk;animal stink
🦘 kangaroo;animal marsupial
🦡 badger;animal honey
🐾 paw prints;feet
🦃 turkey;bird
🐔 chicken;animal bird ornithology
🐓 rooster;animal bird ornithology
🐣 hatching chick;animal bird baby
🐤 baby chick;animal bird ornithology
🐥 front-facing baby chick;hatched animal bird
🐦 bird;animal ornithology
🐧 penguin;animal bird ornithology
🕊️ dove;peace bird ornithology
🦅 eagle;animal bird ornithology
🦆 duck;animal bird ornithology
🦢 swan;animal bird ornithology
🦉 owl;animal bird ornithology
🦤 dodo;animal bird ornithology
🪶 feather;bird light
🦩 flamingo;animal bird ornithology
🦚 peacock;animal bird ornithology
🦜 parrot;animal bird ornithology
🪽~15 wing;bird fly flying
🐦‍⬛~15 black bird;animal ornithology
🪿~15 goose;animal bird ornithology
🐦‍🔥~15.1 phoenix;fantasy ascend rise
🐸 frog;animal
🐊 crocodile;animal zoo
🐢 turtle;animal
🦎 lizard;animal
🐍 snake;animal zodiac bearer
🐲 dragon face;animal tale fairy
🐉 dragon;animal tale fairy
🦕 sauropod;dinosaur
🦖 T-Rex;trex dinosaur
🐳 spouting whale;animal ocean beach
🐋 whale;animal ocean beach
🐬 dolphin;flipper animal ocean
🫍~17 orca;ocean marine whale
🦭 seal;animal ocean lion
🐟 fish;animal zodiac dinner
🐠 tropical fish;animal
🐡 blowfish;animal fish
🦈 shark;animal fish
🐙 octopus;animal ocean creature
🐚 spiral shell;animal beach sea
🪸~14 coral;ocean sea change
🪼~15 jellyfish;animal ocean sea
🦀 crab;zodiac
🦞 lobster;animal seafood
🦐 shrimp;food small
🦑 squid;animal food
🦪 oyster;pearl diving
🐌 snail;animal nature garden
🦋 butterfly;insect pretty
🫌~18 monarch butterfly;insect change hope
🐛 bug;animal insect garden
🐜 ant;animal insect garden
🐝 honeybee;bee animal insect
🪲 beetle;animal insect bug
🐞 lady beetle;animal insect nature
🦗 cricket;animal insect bug
🪳 cockroach;animal insect pest
🕷️ spider;animal insect
🕸️ spider web
🦂 scorpion;zodiac
🦟 mosquito;insect pest bite
🪰 fly;animal insect pest
🪱 worm;animal
🦠 microbe;science bacteria virus
💐 bouquet;love plant romance
🌸 cherry blossom;plant flower spring
💮 white flower
🪷~14 lotus;flower peace beauty
🏵️ rosette;plant
🌹 rose;love red plant
🥀 wilted flower;dying
🌺 hibiscus;plant flower
🌻 sunflower;plant flower outdoors
🌼 blossom;plant flower
🌷 tulip;plant flower growth
🪻~15 hyacinth;plant flower purple
🌱 seedling;plant young sprout
🪴 potted plant;house
🌲 evergreen tree;christmas forest pine
🌳 deciduous tree;green forest
🌴 palm tree;plant beach tropical
🌵 cactus;plant nature desert
🌾 sheaf of rice;ear plant grain
🌿 herb;plant leaf
☘️ shamrock;plant irish
🍀 four leaf clover;plant irish
🍁 maple leaf;falling
🍂 fallen leaf;autumn
🍃 leaf fluttering in wind;leaves blow
🪹~14 empty nest;home branch
🪺~14 nest with eggs;bird branch
🍄 mushroom;fungus
🪾~16 leafless tree;dead drought wood`,
  food: `🍇 grapes;fruit
🍈 melon;fruit
🍉 watermelon;fruit
🍊 tangerine;mandarin orange fruit
🍋 lemon;fruit citrus sour
🍋‍🟩~15.1 lime;fruit tropical citrus
🍌 banana;fruit
🍍 pineapple;fruit tropical colada
🥭 mango;food fruit tropical
🍎 red apple;food fruit health
🍏 green apple;fruit
🍐 pear;fruit
🍑 peach;fruit
🍒 cherries;red fruit berries
🍓 strawberry;fruit berry
🫐 blueberries;food fruit berries
🥝 kiwi fruit;food
🍅 tomato;food fruit vegetable
🫒 olive;food
🥥 coconut;palm colada pina
🥑 avocado;food fruit
🍆 eggplant;vegetable
🥔 potato;food vegetable
🥕 carrot;food vegetable
🌽 ear of corn;farm
🌶️ hot pepper
🫑 bell pepper;food vegetable
🥒 cucumber;food vegetable
🫝~18 pickle;condiment trouble
🥬 leafy green;salad cabbage
🥦 broccoli;cabbage
🧄 garlic;flavoring
🧅 onion;flavoring
🥜 peanuts;food vegetable nut
🫘~14 beans;food small legume
🌰 chestnut;plant
🫚~15 ginger root;health beer
🫛~15 pea pod;vegetable legume veggie
🍄‍🟫~15.1 brown mushroom;food nature vegetable
🫜~16 root vegetable;food garden salad
🍞 bread;food restaurant grain
🥐 croissant;food breakfast crescent
🥖 baguette bread;food french
🫓 flatbread;food bread
🥨 pretzel
🥯 bagel;breakfast bakery
🥞 pancakes;food breakfast
🧇 waffle;breakfast
🧀 cheese wedge
🍖 meat on bone
🍗 poultry leg;hungry bone
🥩 cut of meat;red chop
🥓 bacon;food breakfast meat
🍔 hamburger;food fast hungry
🍟 french fries;food fast
🍕 pizza;food hungry cheese
🌭 hot dog;hotdog
🥪 sandwich;bread
🌮 taco;mexican
🌯 burrito;mexican
🫔 tamale;food mexican wrapped
🥙 stuffed flatbread;food kebab
🧆 falafel
🥚 egg;food breakfast
🍳 cooking;fried egg restaurant
🥘 shallow pan of food
🍲 pot of food;stew soup
🫕 fondue;food pot ski
🥣 bowl with spoon;breakfast
🥗 green salad;food
🍿 popcorn;movie corn
🧈 butter
🧂 salt;mad upset condiment
🥫 canned food
🍱 bento box;food
🍘 rice cracker;food
🍙 rice ball;food japanese
🍚 cooked rice;food
🍛 curry rice;food
🍜 steaming bowl;ramen food chopsticks
🍝 spaghetti;food restaurant
🍠 roasted sweet potato;food
🍢 oden;food restaurant stick
🍣 sushi;food
🍤 fried shrimp
🍥 fish cake with swirl;food restaurant pastry
🥮 moon cake;autumn festival
🍡 dango;japanese sweet dessert
🥟 dumpling
🥠 fortune cookie
🥡 takeout box;food delivery chopsticks
🍦 soft ice cream;icecream serve food
🍧 shaved ice;sweet restaurant dessert
🍨 ice cream;food sweet restaurant
🍩 doughnut;food sweet dessert
🍪 cookie;sweet dessert chocolate
🎂 birthday cake;celebration sweet happy
🍰 shortcake;cake sweet dessert
🧁 cupcake;sweet dessert bakery
🥧 pie;fruit meat pastry
🍫 chocolate bar;sweet dessert halloween
🍬 candy;sweet restaurant dessert
🍭 lollipop;food sweet restaurant
🍮 custard;sweet dessert
🍯 honey pot;food sweet bear
🍼 baby bottle;drink milk newborn
🥛 glass of milk;drink
☕ hot beverage;coffee drink morning
🫖 teapot;food drink pot
🍵 teacup without handle;drink beverage cup
🍶 sake;drink restaurant bar
🍾 bottle with popping cork;champagne drink bar
🍷 wine glass;drink restaurant bar
🍸 cocktail glass;drink bar mad
🍹 tropical drink;bar party alcohol
🍺 beer mug;drink bar alcohol
🍻 clinking beer mugs;bar drinking alcohol
🥂 clinking glasses;drink celebrate
🥃 tumbler glass;whisky shot
🫗~14 pouring liquid;drink water glass
🥤 cup with straw;drink water soft
🧋 bubble tea;boba drink food
🧃 beverage box;juice sweet straw
🧉 mate;drink
🧊 ice;cube cold
🥢 chopsticks
🍽️ fork and knife with plate;cutlery eat cooking
🍴 fork and knife;food restaurant breakfast
🥄 spoon;eat
🔪 kitchen knife;hocho tool weapon
🫙~14 jar;condiment empty store
🏺 amphora;tool zodiac drink`,
  travel: `🌍 globe showing Europe-Africa;earth world
🌎 globe showing Americas;earth world
🌏 globe showing Asia-Australia;earth world
🌐 globe with meridians;world earth internet
🗺️ world map
🗾 map of Japan
🧭 compass;direction magnetic navigation
🏔️ snow-capped mountain;cold
⛰️ mountain
🛘~17 landslide;mountain danger earthquake
🌋 volcano;mountain nature
🗻 mount fuji;nature
🏕️ camping
🏖️ beach with umbrella
🏜️ desert
🏝️ desert island
🏞️ national park
🏟️ stadium
🏛️ classical building
🏗️ building construction;site
🧱 brick
🪨 rock;heavy stone
🪵 wood;lumber
🛖 hut;home house
🏘️ houses;buildings homes
🏚️ derelict house;building abandoned home
🏠 house;heart building home
🏡 house with garden;heart building home
🏢 office building;city job
🏣 Japanese post office;building
🏤 post office;european building
🏥 hospital;building doctor medicine
🏦 bank;building
🏨 hotel;building
🏩 love hotel;building
🏪 convenience store;building hours
🏫 school;building
🏬 department store;building
🏭 factory;building
🏯 Japanese castle;building
🏰 castle;european building
💒 wedding;romance chapel
🗼 Tokyo tower
🗽 Statue of Liberty;new
⛪ church;religion cross christian
🕌 mosque;religion muslim islam
🛕 hindu temple
🕍 synagogue;religion jewish judaism
⛩️ shinto shrine;religion
🕋 kaaba;religion muslim islam
⛲ fountain
⛺ tent;camping
🌁 foggy
🌃 night with stars
🏙️ cityscape
🌄 sunrise over mountains;morning
🌅 sunrise;nature morning
🌆 cityscape at dusk;sunset building
🌇 sunset;city sunrise building
🌉 bridge at night
♨️ hot springs;hotsprings steaming
🎠 carousel horse;entertainment
🛝~14 playground slide;park amusement theme
🎡 ferris wheel;park amusement theme
🎢 roller coaster;park amusement theme
💈 barber pole;cut haircut fresh
🎪 circus tent
🚂 locomotive;steam travel railway
🚃 railway car;travel train electric
🚄 high-speed train;bullettrain side railway
🚅 bullet train;front travel speed
🚆 train;railway arrived
🚇 metro;travel
🚈 light rail;arrived
🚉 station;railway train
🚊 tram;trolleybus
🚝 monorail;vehicle
🚞 mountain railway;car trip
🚋 tram car;train bus trolley
🚌 bus;vehicle school
🚍 oncoming bus;cars
🚎 trolleybus;bus tram
🚐 minibus;vehicle bus drive
🚑 ambulance;vehicle emergency
🚒 fire engine;truck
🚓 police car
🚔 oncoming police car
🚕 taxi;car vehicle yellow
🚖 oncoming taxi;yellow cars drove
🚗 automobile;car red vehicle
🚘 oncoming automobile;car vehicle cars
🚙 sport utility vehicle;blue car suv
🛻 pickup truck;car automobile
🚚 delivery truck;car vehicle drive
🚛 articulated lorry;car vehicle move
🚜 tractor;vehicle
🏎️ racing car
🏍️ motorcycle;racing
🛵 motor scooter
🦽 manual wheelchair;accessibility
🦼 motorized wheelchair;accessibility
🛺 auto rickshaw
🚲 bicycle;bike cycle
🛴 kick scooter
🛹 skateboard;board
🛼 roller skate;sport
🚏 bus stop;busstop
🛣️ motorway
🛤️ railway track;train
🛢️ oil drum
⛽ fuel pump
🛞~14 wheel;car circle vehicle
🚨 police car light;rotating siren emergency
🚥 horizontal traffic light;stop signal intersection
🚦 vertical traffic light;stop signal drove
🛑 stop sign;octagonal
🚧 construction
🛙~18 lighthouse;sea signal beacon
⚓ anchor;tool ship
🛟~14 ring buoy;lifebuoy swim safety
⛵ sailboat;boat sea
🛶 canoe;boat
🚤 speedboat;travel boat lake
🛳️ passenger ship;cruise
⛴️ ferry;boat passenger
🛥️ motor boat
🚢 ship;travel boat passenger
✈️ airplane;travel plane fly
🛩️ small airplane;plane aeroplane
🛫 airplane departure;flight plane aeroplane
🛬 airplane arrival;flight plane aeroplane
🪂 parachute;hang
💺 seat
🚁 helicopter;vehicle travel
🚟 suspension railway
🚠 mountain cableway;ski lift gondola
🚡 aerial tramway;car cable gondola
🛰️ satellite;artificial space
🚀 rocket;space travel
🛸 flying saucer;ufo aliens
🛎️ bellhop bell;hotel
🧳 luggage;travel bag packing
⌛ hourglass done;time sand
⏳ hourglass not done;flowing sand yolo
⌚ watch;clock time
⏰ alarm clock;time hours late
⏱️ stopwatch;clock time
⏲️ timer clock
🕰️ mantelpiece clock;time
🕛 twelve o’clock;time 00 12
🕧 twelve-thirty;clock1230 time 30
🕐 one o’clock;time 00
🕜 one-thirty;clock130 time 30
🕑 two o’clock;time 00
🕝 two-thirty;clock230 time 30
🕒 three o’clock;time 00
🕞 three-thirty;clock330 time 30
🕓 four o’clock;time 00
🕟 four-thirty;clock430 time 30
🕔 five o’clock;time 00
🕠 five-thirty;clock530 time 30
🕕 six o’clock;time 00
🕡 six-thirty;clock630 30
🕖 seven o’clock;00
🕢 seven-thirty;clock730 30
🕗 eight o’clock;time 00
🕣 eight-thirty;clock830 time 30
🕘 nine o’clock;time 00
🕤 nine-thirty;clock930 time 30
🕙 ten o’clock;00 10
🕥 ten-thirty;clock1030 time 30
🕚 eleven o’clock;time 00 11
🕦 eleven-thirty;clock1130 time 30
🌑 new moon;space dark
🌒 waxing crescent moon;space dreams
🌓 first quarter moon;space
🌔 waxing gibbous moon;space
🌕 full moon;space
🌖 waning gibbous moon;space
🌗 last quarter moon;space
🌘 waning crescent moon;space
🌙 crescent moon;space ramadan
🌚 new moon face;space
🌛 first quarter moon face;space
🌜 last quarter moon face;dreams
🌡️ thermometer;weather
☀️ sun;sunny space weather
🌝 full moon face;bright
🌞 sun with face;weather beach bright
🪐 ringed planet;saturn
⭐ star;white medium
🌟 glowing star;night win sparkle
🌠 shooting star;space night falling
🌌 milky way;space
☁️ cloud;weather
⛅ sun behind cloud;partly sunny weather
⛈️ cloud with lightning and rain;thunder stormy
🌤️ sun behind small cloud;mostly sunny weather
🌥️ sun behind large cloud;barely sunny weather
🌦️ sun behind rain cloud;partly sunny weather
🌧️ cloud with rain;weather
🌨️ cloud with snow;weather cold
🌩️ cloud with lightning;weather
🌪️ tornado;cloud weather
🌫️ fog;weather cloud
🌬️ wind face;blowing cloud
🌀 cyclone;weather dizzy
🌈 rainbow;weather nature transgender
🌂 closed umbrella;clothing rain
☂️ umbrella;open clothing rain
☔ umbrella with rain drops;clothing weather
⛱️ umbrella on ground;parasol beach sun
⚡ high voltage;zap nature electric
❄️ snowflake;weather cold
☃️ snowman;man cold
⛄ snowman without snow;man cold
☄️ comet;space
🪋~18 meteor;space star rock
🔥 fire;tool hot burn
💧 droplet;sad weather water
🌊 water wave;ocean nature surf`,
  activities: `🎃 jack-o-lantern;celebration halloween pumpkin
🎄 Christmas tree;celebration
🎆 fireworks;celebration entertainment boom
🎇 sparkler;celebration boom fireworks
🧨 firecracker;light pop popping
✨ sparkles;star magic
🎈 balloon;celebration birthday
🎉 party popper;tada celebration excited
🎊 confetti ball;celebration party woohoo
🎋 tanabata tree;japanese celebration
🎍 pine decoration;bamboo japanese celebration
🎎 Japanese dolls;celebration festival
🎏 carp streamer;flags celebration
🎐 wind chime;celebration bell
🎑 moon viewing ceremony;rice scene celebration
🧧 red envelope;money good luck
🎀 ribbon;celebration
🎁 wrapped gift;celebration box surprise
🎗️ reminder ribbon;celebration
🎟️ admission tickets
🎫 ticket;admission
🎖️ military medal;celebration award
🏆 trophy;sport win prize
🏅 sports medal;gold award
🥇 1st place medal;first gold
🥈 2nd place medal;second silver
🥉 3rd place medal;third
⚽ soccer ball;sport football
⚾ baseball;sport ball
🥎 softball;ball sports glove
🏀 basketball;sport ball
🏐 volleyball;ball game
🏈 american football;sport ball bowl
🏉 rugby football;sport ball
🎾 tennis;sport ball racquet
🥏 flying disc
🎳 bowling;sport ball game
🏏 cricket game;bat ball
🏑 field hockey;stick ball game
🏒 ice hockey;stick puck game
🥍 lacrosse;ball stick sports
🏓 ping pong;table tennis paddle
🏸 badminton;racquet shuttlecock game
🥊 boxing glove
🥋 martial arts uniform
🥅 goal net
⛳ flag in hole;golf sport
⛸️ ice skate
🎣 fishing pole;sport entertainment
🤿 diving mask;scuba
🎽 running shirt;sash athletics
🎿 skis;sport snow
🛷 sled;snow
🥌 curling stone;game rock
🎯 bullseye;dart direct hit
🪀 yo-yo;toy
🪁 kite;fly soar
🔫 water pistol;gun tool weapon
🎱 pool 8 ball;8ball billiards game
🔮 crystal ball;fantasy tool tale
🪄 magic wand;witch wizard
🎮 video game;controller entertainment
🕹️ joystick;game video
🎰 slot machine;game
🎲 game die;entertainment
🧩 puzzle piece;jigsaw clue
🧸 teddy bear;stuffed toy
🪅 piñata;celebration party candy
🪩~14 mirror ball;disco party dance
🪆 nesting dolls
♠️ spade suit;game card
♥️ heart suit;game emotion card
♦️ diamond suit;game card
♣️ club suit;game card
♟️ chess pawn
🃏 joker;black game card
🀄 mahjong red dragon;game
🎴 flower playing cards;japanese game
🎭 performing arts;entertainment mask actor
🖼️ framed picture;art painting museum
🎨 artist palette;entertainment painting colorful
🧵 thread;needle sewing
🪡 sewing needle
🧶 yarn;ball
🪢 knot;tie`,
  objects: `👓 glasses;eyeglasses clothing eyewear
🕶️ sunglasses;dark eye glasses
🥽 goggles;eye swimming protection
🥼 lab coat;white clothes doctor
🦺 safety vest;emergency
👔 necktie;clothing shirt tie
👕 t-shirt;tshirt clothing blue
👖 jeans;clothing blue shopping
🧣 scarf;cold bundle
🧤 gloves;hand
🧥 coat;cold bundle jacket
🧦 socks
👗 dress;clothing shopping fancy
👘 kimono;clothing
🥻 sari;clothing dress
🩱 one-piece swimsuit;suit bathing
🩲 briefs;swim suit one
🩳 shorts;suit bathing swimsuit
👙 bikini;clothing beach suit
👚 woman’s clothes;shopping lady dress
🪭~15 folding hand fan;flirt hot dance
👛 purse;clothing shopping dress
👜 handbag;clothing shopping lady
👝 clutch bag;pouch clothing dress
🛍️ shopping bags;hotel
🎒 backpack;school satchel education
🩴 thong sandal;beach shoe flip
👞 man’s shoe;mans clothing shopping
👟 running shoe;athletic sneaker clothing
🥾 hiking boot;shoe brown camping
🥿 flat shoe;womans ballet
👠 high-heeled shoe;woman clothing shopping
👡 woman’s sandal;clothing shoe
🩰 ballet shoes;dance
👢 woman’s boot;clothing shopping shoe
🪮~15 hair pick;groom
👑 crown;family clothing win
👒 woman’s hat;clothing party garden
🎩 top hat;tophat clothing magic
🎓 graduation cap;mortar board celebration
🧢 billed cap;hat bent dad
🪖 military helmet;soldier war
⛑️ rescue worker’s helmet;white cross hat
📿 prayer beads;clothing religion
💄 lipstick;date makeup cosmetics
💍 ring;romance diamond wedding
💎 gem stone;money romance diamond
🔇 muted speaker;sound quiet silent
🔈 speaker low volume;quiet sound soft
🔉 speaker medium volume;sound
🔊 speaker high volume;loud sound music
📢 loudspeaker;communication sound
📣 megaphone;sound
📯 postal horn
🔔 bell;sound break church
🔕 bell with slash;forbidden prohibited sound
🎼 musical score;note
🎵 musical note;sound
🎶 musical notes;sound
🎙️ studio microphone;music
🎚️ level slider;music
🎛️ control knobs;music
🎤 microphone;music sound
🎧 headphone;sound
📻 radio;entertainment video tbt
🎷 saxophone;music instrument
🎺 trumpet;music instrument
🪊~17 trombone;music sad instrument
🪗 accordion;music box instrument
🎸 guitar;music instrument
🎹 musical keyboard;instrument
🎻 violin;music instrument
🪕 banjo;music
🥁 drum;music
🪘 long drum;instrument beat
🪇~15 maracas;music party instrument
🪈~15 flute;music instrument orchestra
🪉~16 harp;love music instrument
📱 mobile phone;iphone android communication
📲 mobile phone with arrow;calling communication telephone
☎️ telephone;phone
📞 telephone receiver;communication phone
📟 pager;communication
📠 fax machine;communication
🔋 battery
🪫~14 low battery
🔌 electric plug
💻 laptop;computer office
🖥️ desktop computer
🖨️ printer;computer
⌨️ keyboard;computer
🖱️ computer mouse;three button
🖲️ trackball;computer
💽 computer disk;minidisc optical
💾 floppy disk;computer
💿 optical disk;computer blu ray
📀 dvd;computer disk optical
🧮 abacus
🎥 movie camera;film cinema record
🎞️ film frames;strip movie cinema
📽️ film projector;video movie cinema
🎬 clapper board;movie
📺 television;video
📷 camera;video tbt trip
📸 camera with flash;video
📹 video camera;tbt
📼 videocassette;vhs old school
🔍 magnifying glass tilted left;tool pointing science
🔎 magnifying glass tilted right;tool pointing science
🕯️ candle;light
💡 light bulb;comic electric idea
🔦 flashlight;tool light electric
🏮 red paper lantern;izakaya light restaurant
🪔 diya lamp;light oil
📔 notebook with decorative cover;education book school
📕 closed book;education
📖 open book;fantasy education library
📗 green book;fantasy education library
📘 blue book;fantasy education library
📙 orange book;fantasy education library
📚 books;fantasy education school
📓 notebook
📒 ledger;notebook
📃 page with curl;paper document
📜 scroll;paper
📄 page facing up;paper document
📰 newspaper;communication paper
🗞️ rolled-up newspaper;paper
📑 bookmark tabs;mark
🔖 bookmark;mark
🏷️ label
🪙 coin;money dollar gold
💰 money bag;bank cash pot
🪎~17 treasure chest;money gold silver
💴 yen banknote;money note currency
💵 dollar banknote;money note currency
💶 euro banknote;money note currency
💷 pound banknote;money note currency
💸 money with wings;bank note cash
💳 credit card;money bank cash
🧾 receipt
💹 chart increasing with yen;money bank currency
✉️ envelope;email mail letter
📧 e-mail;email letter
📨 incoming envelope;mail letter email
📩 envelope with arrow;down mail communication
📤 outbox tray;mail box letter
📥 inbox tray;mail box letter
📦 package;communication box delivery
📫 closed mailbox with raised flag;communication postbox
📪 closed mailbox with lowered flag;postbox
📬 open mailbox with raised flag;postbox
📭 open mailbox with lowered flag;postbox
📮 postbox;mail
🗳️ ballot box with ballot
✏️ pencil
✒️ black nib;pen
🖋️ fountain pen;lower left
🖊️ pen;lower left ballpoint
🖌️ paintbrush;lower left
🖍️ crayon;lower left
📝 memo;pencil communication notes
🪌~18 eraser;rub writing
💼 briefcase;office
📁 file folder
📂 open file folder
🗂️ card index dividers
📅 calendar;date
📆 tear-off calendar
🗒️ spiral notepad;pad
🗓️ spiral calendar;pad
📇 card index;old school
📈 chart increasing;upwards trend right
📉 chart decreasing;downwards trend graph
📊 bar chart;graph data
📋 clipboard;notes
📌 pushpin;pin
📍 round pushpin;map pin
📎 paperclip
🖇️ linked paperclips
📏 straight ruler;math angle
📐 triangular ruler;math slide angle
✂️ scissors;tool paper cut
🗃️ card file box
🗄️ file cabinet;paper
🗑️ wastebasket;trashcan can
🔒 locked;closed
🔓 unlocked;open lock
🔏 locked with pen;ink nib
🔐 locked with key;closed bike
🔑 key;lock unlock
🗝️ old key;lock clue
🪍~18 net with handle;catch trap
🔨 hammer;tool home improvement
🪓 axe;chop wood
⛏️ pick;tool hammer
⚒️ hammer and pick;tool
🛠️ hammer and wrench;tool spanner
🗡️ dagger;knife weapon
⚔️ crossed swords;weapon
💣 bomb;comic hot boom
🪃 boomerang;weapon
🏹 bow and arrow;tool zodiac weapon
🛡️ shield;weapon
🪚 carpentry saw;tool cut lumber
🔧 wrench;tool home improvement
🪛 screwdriver;tool
🔩 nut and bolt;tool home improvement
⚙️ gear;tool
🗜️ clamp;compression tool
⚖️ balance scale;tool zodiac justice
🦯 white cane;probing accessibility blind
🔗 link
⛓️‍💥~15.1 broken chain;break
⛓️ chains
🪝 hook;point catch
🧰 toolbox;red box mechanic
🧲 magnet;negative
🪜 ladder;climb
🪏~16 shovel;plant snow garden
⚗️ alembic;tool chemistry
🧪 test tube;science lab chemist
🧫 petri dish;lab biologist bacteria
🧬 dna;double helix biologist
🔬 microscope;tool science lab
🔭 telescope;tool science contact
📡 satellite antenna;science contact aliens
💉 syringe;tool doctor sick
🩸 drop of blood;medicine injury
💊 pill;doctor sick medicine
🩹 adhesive bandage
🩼~14 crutch;cane stick aid
🩺 stethoscope;heart doctor medicine
🩻~14 x-ray;xray doctor medical
🚪 door;back closet front
🛗 elevator;accessibility lift
🪞 mirror;makeup
🪟 window;frame fresh
🛏️ bed;hotel sleep
🛋️ couch and lamp;hotel
🪑 chair
🚽 toilet;bathroom
🪠 plunger;toilet cup plumber
🚿 shower;water
🛁 bathtub
🪤 mouse trap;cheese
🪒 razor;shave
🧴 lotion bottle
🧷 safety pin;rock
🧹 broom;witch cleaning
🧺 basket
🧻 roll of paper;toilet
🪣 bucket;pail
🧼 soap;bar bathing clean
🫧~14 bubbles;clean pearl
🪥 toothbrush;teeth bathroom clean
🧽 sponge;cleaning
🧯 fire extinguisher
🛒 shopping cart;trolley
🚬 cigarette;smoking
⚰️ coffin;dead death vampire
🪦 headstone;dead
⚱️ funeral urn;death
🧿 nazar amulet;eye blue evil
🪬~14 hamsa;hand palm fortune
🗿 moai;moyai travel statue
🪧 placard;card sign
🪪~14 identification card;document`,
  symbols: `🏧 ATM sign;money bank
🚮 litter in bin sign;put place
🚰 potable water;drinking
♿ wheelchair symbol;handicapped
🚹 men’s room;mens man
🚺 women’s room;woman bathroom
🚻 restroom;bathroom toilet
🚼 baby symbol
🚾 water closet;bathroom toilet
🛂 passport control
🛃 customs;packing
🛄 baggage claim;travel plane
🛅 left luggage;baggage case
⚠️ warning
🚸 children crossing;pedestrian traffic
⛔ no entry;forbidden prohibited
🚫 prohibited;entry sign
🚳 no bicycles;forbidden prohibited
🚭 no smoking;forbidden prohibited
🚯 no littering;forbidden prohibited
🚱 non-potable water;prohibited drinking
🚷 no pedestrians;forbidden prohibited
📵 no mobile phones;forbidden prohibited
🔞 no one under eighteen;18 forbidden
☢️ radioactive;sign
☣️ biohazard;sign
⬆️ up arrow;direction cardinal
↗️ up-right arrow;upper direction
➡️ right arrow;direction cardinal
↘️ down-right arrow;lower direction
⬇️ down arrow;direction cardinal
↙️ down-left arrow;lower direction
⬅️ left arrow;direction cardinal
↖️ up-left arrow;upper direction
↕️ up-down arrow
↔️ left-right arrow
↩️ right arrow curving left;hook
↪️ left arrow curving right;hook
⤴️ right arrow curving up;heading
⤵️ right arrow curving down;heading
🔃 clockwise vertical arrows;refresh
🔄 counterclockwise arrows button;again refresh
🔙 BACK arrow
🔚 END arrow
🔛 ON! arrow;mark
🔜 SOON arrow;omw
🔝 TOP arrow;homie
🛐 place of worship;religion pray
⚛️ atom symbol
🕉️ om;symbol religion
✡️ star of David;religion jewish
☸️ wheel of dharma;religion
☯️ yin yang;religion
✝️ latin cross;religion christian
☦️ orthodox cross;religion christian
☪️ star and crescent;religion muslim
☮️ peace symbol
🕎 menorah;nine branches
🔯 dotted six-pointed star;fortune jewish
🪯~15 khanda;religion
♈ Aries;zodiac horoscope
♉ Taurus;zodiac horoscope
♊ Gemini;zodiac horoscope
♋ Cancer;zodiac horoscope
♌ Leo;zodiac horoscope
♍ Virgo;zodiac horoscope
♎ Libra;zodiac horoscope
♏ Scorpio;zodiac horoscope
♐ Sagittarius;zodiac horoscope
♑ Capricorn;zodiac horoscope
♒ Aquarius;zodiac water
♓ Pisces;zodiac horoscope
⛎ Ophiuchus;zodiac bearer
🔀 shuffle tracks button;twisted rightwards
🔁 repeat button;arrow clockwise
🔂 repeat single button;one arrow
▶️ play button;arrow forward
⏩ fast-forward button;arrow double
⏭️ next track button;black right
⏯️ play or pause button;black right
◀️ reverse button;arrow backward
⏪ fast reverse button;rewind arrow
⏮️ last track button;previous black
🔼 upwards button;arrow small
⏫ fast up button;arrow double
🔽 downwards button;arrow small
⏬ fast down button;arrow double
⏸️ pause button;double vertical
⏹️ stop button;black square
⏺️ record button;black circle
⏏️ eject button
🎦 cinema;movie camera
🔅 dim button;low brightness
🔆 bright button;high light
📶 antenna bars;signal strength
🛜~15 wireless;computer internet
📳 vibration mode;communication phone
📴 mobile phone off;telephone cell
♀️ female sign;woman
♂️ male sign;man
⚧️ transgender symbol
✖️ multiply;heavy sign
➕ plus;heavy sign
➖ minus;heavy sign
➗ divide;heavy sign
🟰~14 heavy equals sign;math
♾️ infinity
‼️ double exclamation mark;bangbang punctuation
⁉️ exclamation question mark;interrobang punctuation
❓ red question mark;punctuation
❔ white question mark;grey punctuation
❕ white exclamation mark;grey punctuation
❗ red exclamation mark;heavy punctuation
〰️ wavy dash;punctuation
💱 currency exchange;money bank
💲 heavy dollar sign;money currency
⚕️ medical symbol;staff aesculapius
♻️ recycling symbol
⚜️ fleur-de-lis;knights
🔱 trident emblem;tool ship
📛 name badge
🔰 Japanese symbol for beginner;tool green
⭕ hollow red circle;heavy large
✅ check mark button;white done
☑️ check box with check;ballot done
✔️ check mark;heavy done
❌ cross mark;multiplication cancel
❎ cross mark button;negative squared
➰ curly loop
➿ double curly loop
〽️ part alternation mark
✳️ eight-spoked asterisk
✴️ eight-pointed star;black
❇️ sparkle
©️ copyright
®️ registered
™️ trade mark
🫟~16 splatter;liquid drip
#️⃣ keycap: #;hash number
*️⃣ keycap: *;asterisk star
0️⃣ keycap: 0;zero
1️⃣ keycap: 1;one
2️⃣ keycap: 2;two
3️⃣ keycap: 3;three
4️⃣ keycap: 4;four
5️⃣ keycap: 5;five
6️⃣ keycap: 6;six
7️⃣ keycap: 7;seven
8️⃣ keycap: 8;eight
9️⃣ keycap: 9;nine
🔟 keycap: 10;ten
🔠 input latin uppercase;capital abcd
🔡 input latin lowercase;abcd letters
🔢 input numbers;1234
🔣 input symbols
🔤 input latin letters;abc
🅰️ A button (blood type)
🆎 AB button (blood type)
🅱️ B button (blood type)
🆑 CL button
🆒 COOL button
🆓 FREE button
ℹ️ information;source
🆔 ID button;identity
Ⓜ️ circled M
🆕 NEW button
🆖 NG button
🅾️ O button (blood type)
🆗 OK button;okay
🅿️ P button;parking
🆘 SOS button;help
🆙 UP! button;up2 mark
🆚 VS button
🈁 Japanese “here” button;koko katakana
🈂️ Japanese “service charge” button;katakana
🈷️ Japanese “monthly amount” button;u6708 ideograph
🈶 Japanese “not free of charge” button;u6709 carge
🈯 Japanese “reserved” button;u6307 ideograph
🉐 Japanese “bargain” button;ideograph advantage
🈹 Japanese “discount” button;u5272 ideograph
🈚 Japanese “free of charge” button;u7121 ideograph
🈲 Japanese “prohibited” button;u7981 ideograph
🉑 Japanese “acceptable” button;ideograph
🈸 Japanese “application” button;u7533 ideograph
🈴 Japanese “passing grade” button;u5408 ideograph
🈳 Japanese “vacancy” button;u7a7a ideograph
㊗️ Japanese “congratulations” button;ideograph
㊙️ Japanese “secret” button;ideograph
🈺 Japanese “open for business” button;u55b6 ideograph
🈵 Japanese “no vacancy” button;u6e80 ideograph
🔴 red circle;geometric
🟠 orange circle;large
🟡 yellow circle;large
🟢 green circle;large
🔵 blue circle;large geometric
🟣 purple circle;large
🟤 brown circle;large
⚫ black circle;geometric
⚪ white circle;geometric
🟥 red square;large card
🟧 orange square;large
🟨 yellow square;large card
🟩 green square;large
🟦 blue square;large
🟪 purple square;large
🟫 brown square;large
⬛ black large square;geometric
⬜ white large square;geometric
◼️ black medium square;geometric
◻️ white medium square;geometric
◾ black medium-small square;geometric
◽ white medium-small square;geometric
▪️ black small square;geometric
▫️ white small square;geometric
🔶 large orange diamond;geometric
🔷 large blue diamond;geometric
🔸 small orange diamond;geometric
🔹 small blue diamond;geometric
🔺 red triangle pointed up;small geometric
🔻 red triangle pointed down;small geometric
💠 diamond with a dot;shape inside
🔘 radio button;geometric
🔳 white square button;geometric outlined
🔲 black square button;geometric`,
  flags: `🏁 chequered flag
🚩 triangular flag
🎌 crossed flags
🏴 black flag
🏳️ white flag
🏳️‍🌈 rainbow flag
🏳️‍⚧️ transgender flag
🏴‍☠️ pirate flag
🇦🇨 Ascension Island
🇦🇩 Andorra
🇦🇪 United Arab Emirates
🇦🇫 Afghanistan
🇦🇬 Antigua & Barbuda
🇦🇮 Anguilla
🇦🇱 Albania
🇦🇲 Armenia
🇦🇴 Angola
🇦🇶 Antarctica
🇦🇷 Argentina
🇦🇸 American Samoa
🇦🇹 Austria
🇦🇺 Australia
🇦🇼 Aruba
🇦🇽 Åland Islands
🇦🇿 Azerbaijan
🇧🇦 Bosnia & Herzegovina
🇧🇧 Barbados
🇧🇩 Bangladesh
🇧🇪 Belgium
🇧🇫 Burkina Faso
🇧🇬 Bulgaria
🇧🇭 Bahrain
🇧🇮 Burundi
🇧🇯 Benin
🇧🇱 St. Barthélemy
🇧🇲 Bermuda
🇧🇳 Brunei
🇧🇴 Bolivia
🇧🇶 Caribbean Netherlands
🇧🇷 Brazil
🇧🇸 Bahamas
🇧🇹 Bhutan
🇧🇻 Bouvet Island
🇧🇼 Botswana
🇧🇾 Belarus
🇧🇿 Belize
🇨🇦 Canada
🇨🇨 Cocos (Keeling) Islands
🇨🇩 Congo - Kinshasa
🇨🇫 Central African Republic
🇨🇬 Congo - Brazzaville
🇨🇭 Switzerland
🇨🇮 Côte d’Ivoire
🇨🇰 Cook Islands
🇨🇱 Chile
🇨🇲 Cameroon
🇨🇳 China
🇨🇴 Colombia
🇨🇵 Clipperton Island
🇨🇶~16 Sark
🇨🇷 Costa Rica
🇨🇺 Cuba
🇨🇻 Cape Verde
🇨🇼 Curaçao
🇨🇽 Christmas Island
🇨🇾 Cyprus
🇨🇿 Czechia
🇩🇪 Germany
🇩🇬 Diego Garcia
🇩🇯 Djibouti
🇩🇰 Denmark
🇩🇲 Dominica
🇩🇴 Dominican Republic
🇩🇿 Algeria
🇪🇦 Ceuta & Melilla
🇪🇨 Ecuador
🇪🇪 Estonia
🇪🇬 Egypt
🇪🇭 Western Sahara
🇪🇷 Eritrea
🇪🇸 Spain
🇪🇹 Ethiopia
🇪🇺 European Union
🇫🇮 Finland
🇫🇯 Fiji
🇫🇰 Falkland Islands
🇫🇲 Micronesia
🇫🇴 Faroe Islands
🇫🇷 France
🇬🇦 Gabon
🇬🇧 United Kingdom
🇬🇩 Grenada
🇬🇪 Georgia
🇬🇫 French Guiana
🇬🇬 Guernsey
🇬🇭 Ghana
🇬🇮 Gibraltar
🇬🇱 Greenland
🇬🇲 Gambia
🇬🇳 Guinea
🇬🇵 Guadeloupe
🇬🇶 Equatorial Guinea
🇬🇷 Greece
🇬🇸 South Georgia & South Sandwich Islands
🇬🇹 Guatemala
🇬🇺 Guam
🇬🇼 Guinea-Bissau
🇬🇾 Guyana
🇭🇰 Hong Kong SAR China
🇭🇲 Heard Island & McDonald Islands
🇭🇳 Honduras
🇭🇷 Croatia
🇭🇹 Haiti
🇭🇺 Hungary
🇮🇨 Canary Islands
🇮🇩 Indonesia
🇮🇪 Ireland
🇮🇱 Israel
🇮🇲 Isle of Man
🇮🇳 India
🇮🇴 British Indian Ocean Territory
🇮🇶 Iraq
🇮🇷 Iran
🇮🇸 Iceland
🇮🇹 Italy
🇯🇪 Jersey
🇯🇲 Jamaica
🇯🇴 Jordan
🇯🇵 Japan
🇰🇪 Kenya
🇰🇬 Kyrgyzstan
🇰🇭 Cambodia
🇰🇮 Kiribati
🇰🇲 Comoros
🇰🇳 St. Kitts & Nevis
🇰🇵 North Korea
🇰🇷 South Korea
🇰🇼 Kuwait
🇰🇾 Cayman Islands
🇰🇿 Kazakhstan
🇱🇦 Laos
🇱🇧 Lebanon
🇱🇨 St. Lucia
🇱🇮 Liechtenstein
🇱🇰 Sri Lanka
🇱🇷 Liberia
🇱🇸 Lesotho
🇱🇹 Lithuania
🇱🇺 Luxembourg
🇱🇻 Latvia
🇱🇾 Libya
🇲🇦 Morocco
🇲🇨 Monaco
🇲🇩 Moldova
🇲🇪 Montenegro
🇲🇫 St. Martin
🇲🇬 Madagascar
🇲🇭 Marshall Islands
🇲🇰 North Macedonia
🇲🇱 Mali
🇲🇲 Myanmar (Burma)
🇲🇳 Mongolia
🇲🇴 Macao SAR China
🇲🇵 Northern Mariana Islands
🇲🇶 Martinique
🇲🇷 Mauritania
🇲🇸 Montserrat
🇲🇹 Malta
🇲🇺 Mauritius
🇲🇻 Maldives
🇲🇼 Malawi
🇲🇽 Mexico
🇲🇾 Malaysia
🇲🇿 Mozambique
🇳🇦 Namibia
🇳🇨 New Caledonia
🇳🇪 Niger
🇳🇫 Norfolk Island
🇳🇬 Nigeria
🇳🇮 Nicaragua
🇳🇱 Netherlands
🇳🇴 Norway
🇳🇵 Nepal
🇳🇷 Nauru
🇳🇺 Niue
🇳🇿 New Zealand
🇴🇲 Oman
🇵🇦 Panama
🇵🇪 Peru
🇵🇫 French Polynesia
🇵🇬 Papua New Guinea
🇵🇭 Philippines
🇵🇰 Pakistan
🇵🇱 Poland
🇵🇲 St. Pierre & Miquelon
🇵🇳 Pitcairn Islands
🇵🇷 Puerto Rico
🇵🇸 Palestinian Territories
🇵🇹 Portugal
🇵🇼 Palau
🇵🇾 Paraguay
🇶🇦 Qatar
🇷🇪 Réunion
🇷🇴 Romania
🇷🇸 Serbia
🇷🇺 Russia
🇷🇼 Rwanda
🇸🇦 Saudi Arabia
🇸🇧 Solomon Islands
🇸🇨 Seychelles
🇸🇩 Sudan
🇸🇪 Sweden
🇸🇬 Singapore
🇸🇭 St. Helena, Ascension & Tristan da Cunha
🇸🇮 Slovenia
🇸🇯 Svalbard & Jan Mayen
🇸🇰 Slovakia
🇸🇱 Sierra Leone
🇸🇲 San Marino
🇸🇳 Senegal
🇸🇴 Somalia
🇸🇷 Suriname
🇸🇸 South Sudan
🇸🇹 São Tomé & Príncipe
🇸🇻 El Salvador
🇸🇽 Sint Maarten
🇸🇾 Syria
🇸🇿 Eswatini
🇹🇦 Tristan da Cunha
🇹🇨 Turks & Caicos Islands
🇹🇩 Chad
🇹🇫 French Southern and Antarctic Lands
🇹🇬 Togo
🇹🇭 Thailand
🇹🇯 Tajikistan
🇹🇰 Tokelau
🇹🇱 Timor-Leste
🇹🇲 Turkmenistan
🇹🇳 Tunisia
🇹🇴 Tonga
🇹🇷 Türkiye
🇹🇹 Trinidad & Tobago
🇹🇻 Tuvalu
🇹🇼 Taiwan
🇹🇿 Tanzania
🇺🇦 Ukraine
🇺🇬 Uganda
🇺🇲 U.S. Outlying Islands
🇺🇳 United Nations
🇺🇸 United States
🇺🇾 Uruguay
🇺🇿 Uzbekistan
🇻🇦 Vatican City
🇻🇨 St. Vincent & Grenadines
🇻🇪 Venezuela
🇻🇬 British Virgin Islands
🇻🇮 U.S. Virgin Islands
🇻🇳 Vietnam
🇻🇺 Vanuatu
🇼🇫 Wallis & Futuna
🇼🇸 Samoa
🇽🇰 Kosovo
🇾🇪 Yemen
🇾🇹 Mayotte
🇿🇦 South Africa
🇿🇲 Zambia
🇿🇼 Zimbabwe
🏴󠁧󠁢󠁥󠁮󠁧󠁿 England
🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland
🏴󠁧󠁢󠁷󠁬󠁳󠁿 Wales`,
}

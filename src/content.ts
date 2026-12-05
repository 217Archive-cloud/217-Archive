// ═══════════════════════════════════════════════════════════════
//  2:17 AM — Content File
//
//  This is the only file you need to edit to update the website.
//  Save after any change and the site refreshes automatically.
//
//  POEMS:
//    Each poem has a title and text.
//    Use a template literal (backtick string) for multi-line poems.
//
//  SECTIONS:
//    Group poems into chapters. Each section has an id, title,
//    and an array of poems.
// ═══════════════════════════════════════════════════════════════

// ─── Hero ─────────────────────────────────────────────────────
export const hero = {
  title: "2:17",
  titleAccent: "AM",
  author: "by A.Q.",
  intro: "some thoughts only exist after midnight.",
};

// ─── Featured piece ───────────────────────────────────────────
// Displayed prominently before the archive sections begin.
// Set enabled: false to hide it, or change text/poemId any time.
export const featuredPiece = {
  enabled: true,

  label: "FEATURED",

  title: "Lost In My Thoughts",

  text: `Lost in my thoughts—
  they ask me, what are you thinking of?

  I answer, nothing.

  How can I tell them
  that "nothing" is all I have left?`,
};

// ─── Sections ─────────────────────────────────────────────────
export const sections: Section[] = [
  {
    id: "unsaid",
    title: "things i never said out loud",
    poems: [

      {
        id: "unsaid-1",
        title: "The World Turns, But I Stay Still",
        text: `I was never afraid of silence
      until you filled it with your voice.

      I never feared being alone
      until I knew what it meant to be with you.

      Now—

      every second you're away
      feels like something's missing in me.

      Like a part of my chest is hollow,
      like breath caught in my throat.

      When you are not near,
      nothing quite feels real.

      The air moves, but it doesn't breathe.

      The world turns,
      but I stay still.`,
        align: "left",
        style: "verse",
      },
      {
id: "unsaid-2",
title: "Should I Stop Writing About You?",

text: `Should I stop writing about you?

Am I exposing too much of my heart?

Even though I am, this love is a precarious dance—
One step forward, two steps back—
Fearing it will frighten you.

But how can I hide what’s already carved into my soul?

You linger in my thoughts,
Tracing every moment of my day.

I think of you—
I dream of you—

And with shaking hands, I confess—

I’m in love with you.

Is it reckless?
Too much, too soon?

I’m lost in this feverish affair,
My heart a storm refusing to be calmed.

Yet I know,
In your arms,
It might finally surrender.

I can’t believe I’m awake at night,
Penning these verses,
Promising I wouldn’t fall—
Yet sinking deeper still.

The spell you’ve woven holds me tight.

And now I find myself captive—

Unable,
Unwilling,
To break free.

Not even for a single breath.

Not even for a heartbeat.`,
align: "left",
style: "verse",
},
{
  id: "unsaid-3",
  title: "Words Fall Short",
  text: `I call myself a poet—
Yet my words fall short
Of what I feel for you.

These emotions—so strong—
How do I explain
How much I miss you?

How do I say
I want you to stay—
That I'd keep you, forever—
If I could?

This love runs deep—
Like the ocean—
And I fear
It will never let me go.

My dearest Bubu—
This love—it aches,
It crawls beneath my skin.

So much to give you—
So little time.

Come to me, baby—
Let me give you
All this love I carry.

Let our souls meet—
Mend—
And be one—
Forever and ever.`,
  align: "left",
  style: "verse",
},
      {
  id: "unsaid-4",
  title: "I Breathe You In",

  text: `I breathe you in—your scent remains,
A part of every day—
The sun won’t set—unless I’ve seen
Your eyes light up my way.

Your hair—where all my world belongs,
A place both wild and free—
Oh, my dearest, how do I
Explain what you mean to me?

I only know—I long to stay,
To kiss your face—so near—
So hold me close—don’t let me go,
Our souls belong right here.`,
  align: "left",
  style: "verse",
},
      
{
  id: "unsaid-5",
  title: "To Be Known",

  text: `I crave — to be near someone —
To be known — and still — be loved.
To be held — as if I mattered —
With hands that do not let go.

I have not felt that tether —
That hush between two hearts —
I grew — a house of silence —
With secrets in the dark.

I long — for one companion —
A soul to say — “you’re safe” —
To tell me I may simply be —
And not explain my face.

I yearn — to be a promise —
Not a shadow in the room —
To be chosen — not endured —
To bloom — and not presume.

Perhaps I do not trust —
For trust was never fed —
But still — I ache for someone —
Who sees — and loves — instead.`,
  align: "left",
  style: "verse",
},
{
  id: "unsaid-6",
  title: "Waking to Your Text – My Morning's Bliss",

  text: `Waking to your Text - my Morning's Bliss,
You brighten my World - like Sun's first Kiss -
Goodnight - you whisper - my Dreams take Flight -
In every Thought - you're my soft Light -
Life - serene - a quiet Ecstasy -
We met - it seems - as Fate's decree -
My fellow Virgo - stars aligned -
In your Presence - Joy refined -
I hope - this Feeling - never fades -
For you - I'd give - all my Days -`,
  align: "left",
  style: "verse",
},
{
  id: "unsaid-7",
  title: "Ray of Sunshine",

  text: `Oh ray of sunshine, you grace my world,
With golden curls in swirling whirl.
Your eyes, brown as distant spheres,
Draw me close, like stars that steer.
Your smile, a refuge from life's storm,
With your love, I feel safe and warm.
Gladness fills each passing day,
My love for you in every way.
Oh ray, you illuminate my world,
A source of calm, a treasure so rare.
With you, life's tumult gently fades,
In your smile, my quietude pervades.`,
  align: "left",
  style: "verse",
},
],
},
  {
    id: "leaving",
    title: "you left in smaller ways first",
    poems: [
      {
        id: "leaving-1",
        title: "The World Turned Cold",
        text: `I was abandoned to this selfish world,
      You vanished without a trace—no warnings.

      Now, no one sees me,
      no one tries to understand.

      Your presence was a light in my shadows,
      A voice that called out the parts of me
      hidden from the world.

      With you, I wasn’t invisible—
      You saw me when others turned away,
      Loved me when I doubted my own worth.

      That's why I loved you,
      You made me feel real,
      like I belonged.

      Now, all that’s left is silence,
      An empty space where your warmth once held me.

      You left—
      my sky folded into itself—
      and the world turned cold.

      I wonder—
      will I ever find such light again?`,
        align: "left",
        style: "verse",
      },
     {
id: "leaving-2",
title: "A Hand, Not a Heart",

text: `I loved her like the sky loves stars—
Too far to ever touch—

She smiled, but never quite the way
I needed her to.

She let me near, but not too close,
A hand, but not a heart—

Her world was warm, but not for me.
I played a patient part.

I gave her all the light I had,
She took it like the day—

But kept her own sun hidden deep
And turned her face away.

She wasn't cruel.
She wasn't kind.
She simply wasn't mine.

And loving her began to feel
Like crossing some old line.

So I will go,
Though soft and slow—

Not angry,
Not untrue—

Just quiet as a falling leaf
Who knows what it must do.

I'll keep her in a gentler place—
Where longing cannot grow—

A girl I loved,
Not quite enough,
To ever make her know.`,
align: "left",
style: "verse",
},

{
id: "leaving-3",
title: "In Pieces",

text: `It's strange,
how someone can look at you
like they almost mean it—

and that "almost"
can break you
just the same.

I'll let her go.
Not in one grand goodbye—
but in pieces.

In rewinding old songs
and not reaching for my phone.

In forgetting
what her laugh sounded like
at the end of a long day.

And maybe one day,
I'll remember her
without shaking.`,
align: "left",
style: "verse",
},

{
id: "leaving-4",
title: "Ghost Town",

text: `A ghost town in my head—
our favorite place,
empty—
saved for you and me.

We wander through our favorite spots,
dance to our favorite songs,
watch the sunset sink
into the edge of the world.

We run through quiet streets,
with no one around to pull us back.

We stargaze—
yet somehow,
I end up looking into your eyes all night.

And every night,
I find my way back
to this ghost town.

I think the heart breaks strangely—
still reaching for doors
it knows no longer open.

Back to those moments
we once lived inside—
to that small, forgotten world
that belonged only to us.

Ghost Town.
Real Us.`,
align: "left",
style: "verse",
},

{
id: "leaving-5",
title: "Dream",

text: `It all feels like a dream.

Sometimes I stop
and ask myself—
did any of it really happen?

Were you ever here,
or did I make you
out of all the things
I wished someone would be?

But then I remember your hand.
I remember how easily
mine disappeared inside it.

No dream remembers
that much warmth.

Life doesn't feel
like mine anymore.

The streets are the same.
The sky still opens every morning.
Only you are missing.
And somehow,
that is enough
to change everything.

Sometimes I catch myself
looking for the person
I used to be with you.

I remember her.
I reach for her,
but I can't find her
within me.

I keep looking
for the life I had with you,
the way someone returns
to a house
that is no longer there.

I stand where the door used to be.
I still wait
for it to open.

Tell me—
is this the dream?

Or is the dream
the only place
where I can still
come home to you?`,
align: "left",
style: "verse",
},
{
  id: "leaving-7",
  title: "The Threads I Keep",

  text: `I struggle to release your hold—
Afraid the past will fade—
Haunted by the thought of loss—
A coward, some might say—

Though you are gone, I grasp the threads
Of moments we once shared—
I cannot lose your memory—
A burden I must bear.

They say my poems are stronger now.
Perhaps, because of pain—
Each day—a deeper sorrow bleeds—
In love—and friendship—vain—

Perhaps—'tis loneliness that stings—
And sharpens up my pen—
Who knows, if pain has carved these lines—
From heart—or dark abyss—`,
  align: "left",
  style: "verse",
},
      
{
  id: "leaving-8",
  title: "What a Tragedy",

  text: `What a tragedy  that we must part — one day —
Though my Heart protests , Life has its cruel Way.
The Dream will crumble — as soft as Dust —
And Love will scatter — as all Winds must.

There’ll be no marker for where we stood,
No witness to the ache or the good.
No eyes — to read the love I bore —
No mark upon the world to say,
Here— once, two souls met in silence —
And loved beyond the telling.

Or how I broke — when you closed the door.`,
  align: "left",
  style: "verse",
},
{
  id: "leaving-9",
  title: "No Sound Will Hold the Weight",

  text: `No sound will hold the weight I knew —
When loving you undid me too.

The Love — the Light — the quiet Pain —
Will vanish — softly — like Summer Rain.

No one will know how deep it went,
How I bent beneath the weight of you.

No one will see what it cost to stay,
Or what it breaks in me to leave.

The love, the light, the tender ache —
Will drift into the folds of time,

And I will vanish with it, quiet as a sigh.
And Time — unfeeling — will forget —
But I, my Dear — will not. Not yet.— Not Ever.`,
  align: "left",
  style: "verse",
},
{
  id: "leaving-10",
  title: "Will I Ever Forget You?",

  text: `Will I ever forget you,
when I see you in every beautiful face,
when I look for you in every stranger,
when your feeling appears in everything I touch,
in every road I walk?

This heart is broken.
It repeats the same hours, the scenes,
It is so broken it has forgotten how to leave,
how to step forward and how to move on.

I know this is wrong,
How can it be right
to love another
and still carry you inside me?

I tell myself: I have moved on.
I tell myself: I have forgotten.
But is forgetting you so easy?

Was my love so weak?
My mind tells me to hate you.
I try.
And I do hate you—
not for leaving,
but for not being here right now.

I know that one day
we will be soil,
and no one will know our story.
But even when the body turns to dust,
even if only one thin thread of the heart remains,
it will remember.

I will remember.

I will not forget.`,
  align: "left",
  style: "verse",
},
{
  id: "leaving-11",
  title: "A Flame of Red",

  text: `She was a flame of red—
and I, a hush of blue.
She burned like Summer fields,
while I was Winter’s view.
She carried warmth in her palms,
I held the cold in mine—
Yet opposites, in silence,
made our moments last.
The days have wandered on—
but I have kept her near;
I wear her red upon my hair,
so she is always here.
Her memory lingers,  
like heat after flame.  
Not bright, but lasting,  
Settled deep within.`,
  align: "left",
  style: "verse",
},
    ],
  },

  {
    id: "becoming",
    title: "i became someone i don't recognize",
    poems: [
      {
        id: "becoming-1",
        title: "i buried myself gradually",
        text: `I wasn’t always like this—
      Or was I?

      Was I born this dim—
      without a hue?

      Or did my colors fade—
      By living?

      Was I always solitary—
      Or did I lose my way—
      And all the faces vanished?

      Was I hopeless from the start—
      Or did the years conspire—
      To hollow me?

      I stain my hair with brightness—
      To mask the life that pales inside.

      I wear a smile in daylight—
      While inside—
      I am crumbling to dust.

      Was it always—me?

      Or has Time—
      Been crueler than I knew?`,
        align: "left",
        style: "verse",
      },
      {
id: "becoming-2",
title: "The Ghost Who Breathes in Daylight",

text: `Who am I?
I don't relate to anyone.
The faces pass—
but none quite turn.

What do I feel?
A silence, deep—
too wide for words,
too strange for comfort.

Whom am I becoming?
I cannot tell—
not like the others—
not like the rest.

A riddle—
bound in breath and bone—
A shape that doesn't fit the mold.

Am I a flaw?
A ripple in the cloth—
the thread that wouldn't lie flat?
A question no one's asking?

Am I deviant—
Or just divine—
Too strange for streets the world walks down?

Where do I place this wilderness?
These feelings—
feral—
flickering—
That beg to bloom, but find no Spring?

Where do I go—
with all these hours
filled with thoughts
no one echoes?

Who would understand?
If even stars seem foreign—
And words fall mute in human air?

Who will I tell—
if no one listens
in the way I need?

Must I remain—
Unseen—
A ghost who breathes in daylight?

Is this it?
To live unseen—
and make a home
inside that shadow?`,
align: "left",
style: "verse",
},
      {
id: "becoming-3",
title: "A Quiet, Unseen Ache",

text: `Why do I feel so empty still—
With all this love around?
A thousand voices in the air,
Yet mine makes not a sound.

They smile—
and I pretend to smile—
But something aches inside.
A loneliness that lingers on,
A shadow I can't hide.

Will this be how my story ends—
A quiet, unseen ache?
Or will the hunger in my heart
Refuse my soul to break?

Perhaps—
the longing keeps me here—
When nothing else can stay.
And craving love—
or being known—
Might steal my death away.`,
align: "left",
style: "verse",
},
{
id: "becoming-4",
title: "Stillness",

text: `I am always on the move—
From thought to thought,
One life into another—
As if a pause
might stop my breath.

I hurry—
Not from time,
But from the feeling
that stillness
would erase me.

I don't know
where one is meant to rest—
Nor where this road should end.
Only,
that I must go on.

My mind insists—
"If you sleep,
you won't wake—"
And I have no proof
to argue back.

So I run—
Through streets,
through shadows—

Afraid to be still.
Afraid to know
what a pause
might do to me.

If stopping
is a kind of death—
Or something worse.

But I—
am far too scared
to find out.`,
align: "left",
style: "verse",
},
      {
  id: "becoming-5",
  title: "The Colours Linger",

  text: `But who am I even
without my funky clothes
and coloured hair?

If I washed away
every shade I painted onto myself,
and dress myself in a stranger’s skin—

would I still know
who’s staring back
through the mirror?

The colours linger
even after I leave them behind

like light
caught in the corners
of something
that refuses
to go dark.`,
  align: "left",
  style: "verse",
},
      
{
  id: "becoming-6",
  title: "Perhaps I Came This Way",

  text: `Perhaps I came this way ,
Not shaped by pain or fall ,
Not carved by how the world went on,
No reason, none at all.

I looked for things to blame ,
The people, or the days ,
But maybe I was different
Before I learned their ways.

No wound to mark the moment ,
No sharp or sudden turn ,
Just something always missing
In places others learn.

So now I stop the questions ,
The reaching back to why ,
Perhaps I came this way ,
And that is still the reply.`,
  align: "left",
  style: "verse",
},
{
  id: "becoming-7",
  title: "An Introverted, Quiet Girl",

  text: `An introverted, quiet girl— 

They think she’s a puzzle, half untold.
With headphones pulled across her head,
She walks past, avoiding every eye.

They say she hasn’t much to think,
They say her silence proves it so.
But galaxies turn inside her mind,
thoughts like comets, poems burning.

She tried to speak, but no one heard.
Her words grew tired, and faded away.
She stopped the knocking on closed doors
and chose her solitude instead.

She does not hunger for their gaze,
Nor for a stage, nor borrowed light.
Her kingdom lives within herself,
And that, to her, is infinite might.`,
  align: "left",
  style: "verse",
},
{
  id: "becoming-8",
  title: "The Small Light",

  text: `I once carried a small light
in my pocket.
It did not burn.
It only waited.

Somewhere between
closed doors
and borrowed courage,
it grew tired of me.

I kept trading skies
for roofs.
Kept choosing clocks
over clouds.

I told myself
this was wisdom.
This was growing.

But the light began
to dim.

Now I wake to mornings
that know my name
but not my dreams.

The roads I walk
do not ask
what I wanted.
They only ask
how fast.`,
  align: "left",
  style: "verse",
},
{
  id: "becoming-9",
  title: "There Was a Dream Once",

  text: `There was a dream once,
Now it is lost.

I look back
At how far I have come from it,
And wonder
When I started walking away.

The choices I made
Pulled me from what I always wanted,
Slowly,
Without me knowing.

Going back
Is never an option.

It was taken by this unfair world,
Lost in its noise,
Lost in its rush,
Lost in hurry.

I tell myself—
This is how it is.
This is how life works.
You do not always get
What you hoped for.

I repeat it
until it sounds true.

But this heart—
My heart—
Does not understand.

Oh well.

All shall be fine.
All shall be done.
It is life.

I will move on.
(Or so I say.)`,
  align: "left",
  style: "verse",
},
      {
  id: "unseen-1",
  title: "Why Don't They See?",

  text: `They see the smile—
hear the Laughter—
gather where the Light is kind.

But when the Night leans in—
when Thought becomes a storm—
no Hand steadies mine,
no Ear bends close.

Why don’t they see the Hollow—
the aching Pulse beneath the skin?
Why must I fight the Shadows—
alone—
while the World sleeps?

Why don’t they see it?—
Why don’t they hear the silence between my words?
Why must I stand alone—
fighting a battle no one believes exists?`,
  align: "left",
  style: "verse",
},
    ],
  },

  {
    id: "gentle",
    title: "the world was never gentle with girls like me",
    poems: [
      {
        id: "gentle-1",
        title: "wild, fierce, free",
        text: `Why must I beg for love to see
      The soul that burns, complete, in me?

      Why must I bend to brittle norms,
      A fragile frame in endless storms?

      Why do you hide me in the night,
      Ashamed to hold me in the light?

      Your voice, a cage, your eyes, a chain—
      But I won’t wear your mask of shame.

      You tell me "change," with every breath,
      Yet shrink beside my living depth.

      You cast your doubts like shadows wide,
      But know I stand, with nothing to hide.

      No longer bound by all you seek,
      No need to fit the mold you keep.

      I am whole—fierce, wild, and free—
      And I shall live as only me.`,
        align: "left",
        style: "verse",
      },
      {
id: "gentle-2",
title: "In Love With Open Skies",

text: `They clipped my wings—and kindly smiled,
And said,
"One day, Heaven waits."
But I, in love with open skies,
Felt strangled by their gates.

The bars were built of "should have been,"
The cell of "never dare."

The air itself a silent judge—
I gasped for breath in there.

The stars would call me every night
With quiet silver speech,
But gravity of all their norms
Would pull me from their reach.

When will I scatter like a bird,
Or flutter from this cage?
Just let me steal one breath of free
Before I reach the grave.`,
align: "left",
style: "verse",
},
{
id: "gentle-3",
title: "I Hold Flame",

text: `They ask me—
What do you crave, what do you need?
I say—not much.
Only to be wild.
To be free.

To live without asking,
To fly without fear,
To wander where the path runs out,
To feel it all—

The wind,
The wonder,
The ache.

Is it too much to ask?
To claim the independence
That breathes in my bones?

To take what was never truly given—
Only mine,
And yet withheld?

They hold the key,
But I hold flame.
And someday—

Someday,
I'll burn the sky open.
I'll fly—
No master,
No tethered path.

I'll rise like a hawk at first light—
Cut through the hush with wings in flight.

Far from their hands,
Their chains,
Their frown.
Alive.
Unbroken.
And never come down.`,
align: "left",
style: "verse",
},
      {
  id: "gentle-4",
  title: "Puppet No More",

  text: `I yearn to live by my decree—
Within a cage, I feel confined—
I merit freedom's open sky—
From toxic thoughts, my mind unbinds.

I'll act upon my heart's true call—
I'll pen the truth, both bright and stark—
Your thoughts won't be my cage at all—
Do you presume I lack the spark?

Afraid of what my wings might find—
Suppressing gifts that lie within—
Pointing to my faults, unkind—
To make yourself feel whole again?

Well, mark this moment—puppet no more—
This girl will rise—and you'll be left behind.`,
  align: "left",
  style: "verse",
},

{
  id: "gentle-5",
  title: "Born in a Cage",

  text: `Born in a cage of "don'ts" and "can'ts,"

Every breath a rebellion, every step defiance.

"Don't wear that—it's too tight, too short,"

As if my skin offends.

"Don't go there—it's not safe,"

As if freedom has a curfew.

"Don't say that—it's not appropriate,"

As if my voice is a weapon.

"Don't sit like this, don't eat like that,"

As if my existence must apologize.

"Don't walk like this—don't breathe,"

As if my lungs betray my gender.

Blame me for being born a girl,

But watch me break every rule.

I refuse your shackles, your chains of fear,

In every heartbeat, rebellion draws near.`,
  align: "left",
  style: "verse",
},
{
  id: "gentle-6",
  title: "Do Not Wear That Dress",

  text: `They tell me, "Do not wear that dress —
It clings too close, too short" 
As if my fabric choice confines
The worth of my own heart.

"Do not venture there alone —
The night is not for you" 
As if the stars and moonlight shun
A girl’s courageous view.

"Do not speak those words aloud —
They’re not for ears to hear" 
As if my thoughts must silence keep
To placate their own fear.

"Do not sit or eat like this —
Do not, do not, do not" 
As if my presence must conform
To rules I’ve never sought.

Blame me for the girl I am,
But I will not concede,
I’ll wear, I’ll speak, I’ll walk my path —
Defiant, bold, and freed.`,
  align: "left",
  style: "verse",
},
{
  id: "gentle-7",
  title: "Why Can't You Love Me for Being Me?",

  text: `Why can't you love me for being me? Why must I conform to win your praise? Why can't you respect my decisions? Why can't you value my independent ways?
Why can't I exist as I am? Why does my presence bring you disgrace? Why do you hide me from the light? Am I a disappointment, a lost case?
Why must I change to earn your respect? Why can't your love let me stand erect?`,
  align: "left",
  style: "verse",
},
{
  id: "gentle-8",
  title: "Judged by Those Who Claim My Blood",

  text: `Judged by those who claim my blood,
While strangers offer what you could—
Love without shame, without demand,
Yet you, my own, can’t understand.

What poison seeps into your mind?
What makes you scorn what’s truly mine?
No matter how I bow or break,
Your pride, it hungers, never sates.

My hair, my skin, my every move—
A mirror where you can’t approve.
What have I done? Why do you wound?
But no, I’ll never bend or swoon.

Keep your gaze—I'll walk away.
In their fire, I will not stay.`,
  align: "left",
  style: "verse",
},
    ],
  },
];

// ─── About ────────────────────────────────────────────────────
export const about = {
  paragraphs: [
    "A home for unfinished conversations, lingering memories, and thoughts that arrive after midnight.",

    "These poems were written across different versions of the same life.",

    "Some stayed as fragments.\nSome became wounds.\nSome became poems.",

    "Some of these poems were written years apart. They all arrived at the same place.",

    "There are no answers here.\nOnly memories, questions, and the occasional attempt to make sense of them.",

    "For the ones who stayed too long in their thoughts."
  ],

  closing: "2:17 AM is not a time.\nIt is a place.",
};

// ─── Footer ───────────────────────────────────────────────────
export const footer = {
  title: "Find me at 2:17",
  tagline: "or don't. I'll still be here.",
  colophon: "[ a closing line \u2014 a time, a place, a feeling ]",
  links: [
  
  ],
};

// ─── Types ────────────────────────────────────────────────────
export interface Poem {
  id: string;
  title: string;
  text: string;
}

export interface Section {
  id: string;
  title: string;
  poems: Poem[];
}

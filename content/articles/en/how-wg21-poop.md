---
title: "WG21, Get Your Fucking Feet Off the Keyboard"
description:
    "GCC let me write the number 1 in 806,400 different ways. Then I sat up straight, hit the equals
    key, and eight of my coworkers lost their lunch."
date: 2026-12-31
subtype: essay
status: published
tags:
    - C++
    - WG21
    - AIGC
    - Rant
license: cc0-1.0
statement: |-
    I generated this piece with ChatGPT-6.3-Astra, then proofread and edited it by hand. I used the skill from [pashippercode/README.MaDe](https://github.com/pashippercode/README.MaDe) and drew on cubk’s essays.
    This is a shitpost. Please take it about as seriously as one. If it’s getting on your nerves, feel free to bail.
    cubk didn’t authorize this lousy imitation of their writing style. None of the jokes are at their expense.
    The images and other third-party material belong to their respective copyright holders. This article’s CC0 dedication doesn’t cover them.
---

Before I sat down to give [ISO/IEC JTC1/SC22/WG21](https://www.open-std.org/jtc1/sc22/wg21/) shit
for all the shit they keep cramming up C++’s [ass](https://en.wikipedia.org/wiki/Donkey), I went on
ISO’s website to see if there was an international standard for taking a shit. There’s one for what
to do with it afterward. [ISO 30500:2025](https://www.iso.org/standard/87343.html). Costs
[227](https://en.wikipedia.org/wiki/227_%28TV_series%29)
[Swiss](https://en.wikipedia.org/wiki/Swiss_Army_knife) francs, exactly what they charge for
[C++](https://www.iso.org/standard/83626.html). I clicked through. Apparently you’ve got a
[front](https://react.dev/) end and a [back](https://www.kohler.com/en/) end and between the two of
them they’re supposed to process [human waste](https://www.open-std.org/jtc1/sc22/wg21/). I got a
fair way down the page without being at all sure I hadn’t clicked on a [CPP](https://www.cpp.edu/)
compiler. We feed ours shit at one end and get shit out the other. Then it said the front end was a
[toilet](https://www.toto.com/en/washlet/), which cleared that right up. In all the years I’ve owned
my toilet, I have yet to take a dump and have it ask me whether what I just took was an
[lvalue](https://democrats.org/) or an [rvalue](https://www.gop.com/). And when I reach back and
[jiggle the handle](https://en.wikipedia.org/wiki/Joystick), I don’t get a list of
[384](https://newsletter.semianalysis.com/p/huawei-ai-cloudmatrix-384-chinas-answer-to-nvidia-gb200-nvl72)
candidate toilets followed by a note explaining that my turd is an equally good match for all 384
toilets and could I please be more specific about which one I’d like to shit in.

The guys who do this for a living got collection, [shipping](https://www.ups.com/), and treatment
down to
[10](https://www.gov.uk/government/organisations/prime-ministers-office-10-downing-street)[9](https://en.wikipedia.org/wiki/Nine_Inch_Nails)
pages. You fuckers took [2,104](https://theskylive.com/sky/deepsky/ngc2104-object) pages just to
squeeze it out, and you already knew what shape you wanted it to come out in. ISO ought to sell the
two as a [bundle](https://www.humblebundle.com/). You really think anybody’s gonna get to the end of
page 2,104 of the C++ standard and still know what to do with the goddamn thing? I’m curious now.
When you finish writing a proposal and go to upload it, does the button say Submit or
[Flush](https://www.pokerstars.com/poker/games/rules/hand-rankings/)?

While I was there I looked up what the hell
[ISO](https://www.microsoft.com/en-us/software-download/windows11) /IEC
[JTC](https://www.jtc.gov.sg/)1/[SC2](https://starcraft2.blizzard.com/en-us/)
2/[WG](https://wargaming.com/)[21](https://en.wikipedia.org/wiki/Blackjack) stands for. Working
Group 21 of [Subcommittee 22](https://www.iso.org/committee/45202.html) of Joint Technical Committee
1 of the International Organization for Standardization and the International Electrotechnical
Commission. Initially I figured you needed that many electricians because C++ lets you manage your
own memory and at some point they expect you to solder the RAM on yourself. Then I remembered most
of the nicer keyboards these days are hot-swappable. You get a roomful of guys
[going at it](https://en.wikipedia.org/wiki/Group_sex) with their feet, somebody’s bound to
[punt](https://www.nfl.com/) a [switch](https://www.cherrymx.de/en) clean across the room. You want
a guy there who can put it back.

## Does it compile if I type it with my feet?

```cpp
inline static thread_local constinit const unsigned long long int shit = 1;
```

I typed that with my hands.

```cpp
long thread_local int inline const long static unsigned constinit shit = 1;
```

[My left foot](https://en.wikipedia.org/wiki/My_Left_Foot) typed that one. I’d always figured the
two guys in [`long long`](https://en.wikipedia.org/wiki/Long_Long_Man) were joined at the hip. Turns
out you can get a `thread_local`, an entire [`int`](https://www.inter.it/), an
[ `inline`](https://en.wikipedia.org/wiki/Inline_hockey), and a `const` in between them and the
little bastards will still recognize each other from halfway across the book. I was about to
screenshot this for the group chat with “well, they wrote the standard with their feet, stands to
reason you can write the code with yours,” when it occurred to me that I have two feet. What if the
left one’s a legitimately good [programmer](https://en.wikipedia.org/wiki/Large_language_model)?
Kind of a dick move on my part to reduce [more than a decade](https://arxiv.org/abs/1706.03762) of
professional experience to “some shit I typed with my feet.”

To control for the possibility that my
[left foot](https://www.logitechg.com/en-us/products/driving.html) is unusually gifted, I had
[Monty](https://www.montypython.com/) [Python](https://www.python.org/) try every permutation of
those nine words. You can’t tell the two `long`s apart, so divide the factorial by `2!`. Kick out
the optional `int`, do it again, then stick each of `= 1`, `(1)`, `{1}`, and `= {1}` on the ass end
of every permutation. Each little shit gets its own name[space](https://www.nasa.gov/) so I don’t
get redefinition errors. I fed the lot, in batches, to the
[GNU](https://en.wikipedia.org/wiki/Wildebeest) [Compiler Collection](https://gcc.gnu.org/) 16.2.1
with `-std=c++23 -pedantic-errors -fsyntax-only`. That middle flag is how you ask a C++ compiler to
be more of a [pedantic prick](https://www.grammarly.com/) than it already is.

```text
PASS 806400
```

$$
\footnotesize \left(\underbrace{\frac{9!}{2!}}_{\rule{0pt}{0.95em}\text{with int}} + \underbrace{\frac{8!}{2!}}_{\rule{0pt}{0.95em}\text{no int}}\right)\!\times\!4\!=\!806\,400
$$

Eight hundred and six thousand four hundred. Every last one compiled. Start taking a shit right now
at one declaration per second. Stay on the can for
[nine days](https://store.steampowered.com/app/1809540/Nine_Sols/) and nine nights. Clock in for
another [full eight-hour shift](https://www.dol.gov/agencies/whd/overtime). Congratulations. You’ve
written a one.

::wg21-permutations

::

It turns out that was a pretty [conservative](https://www.conservatives.com/) estimate. I let you
leave out the `int`, but it never occurred to me that you could also spell the 1 at the ass end
`01`, `0x1`, `0b1`, `1u`, `1ULL` … I have no plans to [donate](https://www.organdonor.gov/) my
laptop to the International Electrotechnical Commission, so you’re on your own with those. And yes,
I did have to put a `const` next to the `constinit`. Put `constinit int shit = 0;` at global scope
and you can go right into `main` and `++` that sucker up to 1.
[Constant initialization](https://timsong-cpp.github.io/cppwp/n4950/dcl.constinit) covers
[labor](https://www.dol.gov/) and [delivery](https://www.doordash.com/). Once the kid’s out you can
do whatever the hell you want with it. Did anybody at the naming meeting happen to work out how much
ink you save by gluing `const` and `init` together when you’re gonna have to peel off a second copy
of `const` and stick it down right next to the first one?

Honestly, I kinda like being able to
[shuffle the words around](https://timsong-cpp.github.io/cppwp/n4950/dcl.type.simple#4). I can tell
you meant `long long` even after the divorce. Why shouldn’t the compiler? What fucks me up is I’ve
been kicking this keyboard hard enough to shoot [sparks](https://sparks.wnba.com/) out the back of
it without incident. Now I sit up straight, extend my right index finger, and very carefully depress
the equals key.

```cpp
auto a{1};
auto b = {1};
```

One `int`. One [`std::initializer_list<int>`](https://eel.is/c++draft/dcl.type.auto.deduct#3).

## Uniform initialization

```cpp
int a = 1;
int b(1);
int c{1};
int d = {1};
auto e = 1;
auto f(1);
auto g{1};
auto h = {1};
```

Whoever wrote this part of the [SAT](https://satsuite.collegeboard.org/sat) should go directly to
[jail](https://www.bop.gov/). The first seven are all `int`s with a value of 1. You could give me
all the scratch paper in the world and I’d never get the eighth one. I’ve spent the better part of a
million keystrokes Riverdancing on my
[keyboard](https://www.logitech.com/en-us/products/keyboards.html) and every single time the
compiler knew I wanted a 1. I wash both hands, sit down, write the number 1 eight times the way you
showed me, and all of a sudden my last 1 has a fucking `begin()` and an `end()`. I was gonna do a
bit here about the “uniform” in uniform initialization but somebody beat me to it in
[N3681](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2013/n3681.html), in 2013.

> we want to teach people to use uniform initialization, but we need to specifically tell
> programmers to avoid braces with auto.

“Avoid braces with auto.” My [orthodontist](https://www.invisalign.com/) has never said a goddamn
thing to me about [driving](https://automobiles.honda.com/). See, that one I’ll remember, if only
because the whole way home I’m gonna be wondering which part of a Honda Civic is liable to catch on
my teeth. Anyway I dug up
[N3922](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2014/n3922.html) to see what types those
two stupid declarations used to give you before the fix.

[![The two deduction rules changed by N3922](/images/posts/how-wg21-poop/clause.png){width="510"}](/images/posts/how-wg21-poop/clause.png)

> [The green stuff is the fix.](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2014/n3922.html)

They both gave you lists. Holy shit. They _were_
[uniform](https://www.cintas.com/uniform-work-apparel/). All this time I’d been under the impression
these assholes set out to make initialization uniform and didn’t quite pull it off. Those two
_matched_ when you got here. Somebody sat down and wrote a paper specifically to get them to stop
matching. If you put food on the table writing C++ and you hear these people are about to unify
something else, go count the cans in the pantry.

At this point some C++ enthusiast’s gonna blow a gasket. “Why the fuck do you need
[automatic](https://www.autotrader.com/) [deduction](https://www.irs.gov/credits-and-deductions) to
tell you what an integer is? You gonna wear your fingers down to the knuckle typing out the type?”
Fair enough. Let’s spell it out.

```cpp
std::vector<int> a(10, 20);
std::vector<int> b{10, 20};
```

Ten twenties up top. One ten and one twenty down below. I call the deli and order ten of the
twenty-dollar [boxed](https://www.box.com/) lunches. [Guy](https://www.guyfieri.com/) says sure. I
hang up, get a little paranoid, [text him](https://messages.google.com/) the exact same order just
so we’ve got it in writing. He sends over one ten-dollar lunch and one twenty-dollar lunch. What are
the other eight guys supposed to eat? A nice big helping of
[overload](https://en.wikipedia.org/wiki/Oversize_load)
[resolution](https://eel.is/c++draft/over.match.list)? I finally understand why my math teacher used
to take off points if I didn’t put the [units](https://www.bipm.org/en/measurement-units) on my
answers. I thought she was worried I’d tell her it took little Timmy fifteen miles to walk to
school. She was worried I’d grow up to write C++, neglect to wrap those two `int`s in a
`struct Quantity` and a `struct Dollars`, and starve the poor kid to death.

[![Three frames of the McDonald’s CEO taking a very small bite of a Big Arch burger.](/images/posts/how-wg21-poop/us-big-arch.jpg){width="510"}](/images/posts/how-wg21-poop/us-big-arch.jpg)

> In his defense, that [product](https://knowyourmeme.com/memes/mcdonalds-ceo-big-arch-burger-test)
> has to feed five people.

Here’s the really shitty part. I can ship you a class today with exactly one constructor that takes
two `int`s. You write `Lunch{10, 20}` and eat your nice boxed lunch every day for three years. One
day some guy opens a [pull request](https://github.com/pulls). “Hey, any chance we could get
initializer list support?” I look at the [PR](https://www.adobe.com/products/premiere.html). One new
constructor. Didn’t touch a goddamn space in the old one. Looks good to me, merge. You update a
dependency. Congratulations, you’ve just [upgraded](https://www.united.com/) eight of your coworkers
out of a lunch. I won’t even get a chance to apologize to those eight guys, because I just spun up a
clean project, tried `Lunch(10, 20)`, and got ten lunches. I can attach a screenshot of the ten
lunches to your issue, say “works for me,” and close the fucking thing. Here’s the entire Boxed
Lunch [Library](https://www.loc.gov/)™ if you’d like to try it. The only difference between releases
is the second constructor.

```cpp
struct Lunch {
    Lunch(int n, int price) { std::cout << n * price; }
    Lunch(std::initializer_list<int> xs) { std::cout << xs.size(); }
};
```

Same caller. Used to print 200, now prints 2.
[GCC](https://en.wikipedia.org/wiki/Gulf_Cooperation_Council) has no objections. Just realized I’m a
dumbass too. One of those prints the bill and one prints the number of lunches. Fine. Change the
second one to `std::accumulate(xs.begin(), xs.end(), 0)`. Add up the individual prices, now we’re
both talking dollars. Prints 30. Thanks, saved me 170 bucks. I wrote the thing in a strongly typed
language specifically so I wouldn’t fuck up the math and the last line of defense is still a
delivery guy with a [second-grade education](https://www.khanacademy.org/math/cc-2nd-grade-math)
picking up the bag and going, “Hang on, how come I can carry lunch for ten with my pinkie?”

### Fine. I won’t fucking initialize it.

```cpp
int x;
int y [[indeterminate]];
```

Please enjoy [this example from the C++26 draft](https://eel.is/c++draft/dcl.attr.indet#3). Regular
local variables inside a function. Before you assign anything to either one, pass it by value to a
function that takes an `int`. With `x` you get erroneous behavior. With `y` you get
[undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)
behavior. So to upgrade an error to undefined behavior you have to state, in no uncertain terms,
that you are [uncertain](https://en.wikipedia.org/wiki/P_versus_NP_problem). Used to be, some
asshole forgot to initialize a variable and you could give him hell about it in code review. Now you
circle it, go “Hey, you forgot to initialize this,” and he goes “The hell I did. I specifically
initialized that to uninitialized.” And you look again and, shit, the guy’s put in a hell of a lot
more work than I would’ve putting a zero there. You people found a second way to not do a thing.

## What the fuck is static?

```cpp
int a;

static thread_local auto shit = [] static {
    thread_local int n;
    return ++n;
};
```

Here’s a fun little C++ interview question for anybody who’s [high enough](https://www.leafly.com/)
to ask it. That’s at global scope. Counting the implicit ones, how many
[ `static`s](https://en.wikipedia.org/wiki/Static_electricity) are there? How many variables have
static storage duration? If you’re gonna use this one, for God’s sake print the answer on the back
of the sheet. Otherwise the guy across the table goes “three,” you look down, count two, have a
little chuckle to yourself, toss his résumé in the trash, and go home and look it up and discover
which one of you actually [dropped the ball](https://en.wikipedia.org/wiki/Times_Square_Ball).
Three. One. The variable with static storage duration is the one that doesn’t say `static`.

The first `static` gives the name `shit`
[internal linkage](https://timsong-cpp.github.io/cppwp/n4950/basic.link#3). The second makes that
[lambda](https://aws.amazon.com/lambda/)’s
[ `operator()`](https://timsong-cpp.github.io/cppwp/n4950/expr.prim.lambda.closure#5) a static
member function. The third? I didn’t type it. WG21 saw how hard I was straining and decided if I
wrote `thread_local` like that at block scope they’d
[push one out for me](https://timsong-cpp.github.io/cppwp/n4950/dcl.stc#3). Both `shit` and `n` have
thread storage duration. Take a shit [twice](https://twice.jype.com/) on the main thread and once on
a fresh thread. I got `1 2 1`. What exactly am I supposed to do with this word? I’m in my editor
looking for the variables with static storage duration. I hit Ctrl+F, type `static`, and get two
extremely helpful yellow rectangles around things I’m not looking for. The one son of a bitch I
wanted, `a`, is up there playing dead.

“C compatibility, dumbass. What do you want WG21 to do about fifty years of baggage?” Remind me what
year C got [lambdas](https://www.isas.jaxa.jp/e/enterp/rockets/vehicles/l-4s/index.shtml). Go ahead.
I’ll wait. That `[] static` is fresh out of
[C++23](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p1169r4.html). You could still see
the [steam](https://store.steampowered.com/) coming off it when they brought it to the table. Inside
a function, write `static auto a = [] {};` and the variable holding the
[lambda](https://www.half-life.com/en/halflife2) is static. Scoot it over a little,
`auto b = [] static {};`, and it’s the little parentheses [operator](https://www.att.com/) that’s
static. Well, hell, if I don’t feel like thinking I can slap one on each end.
`static auto c = [] static {};`. Two stationary objects with an [auto](https://www.cars.com/) in the
middle. That’s the parallel parking part of the [road test](https://dmv.ca.gov/). No wonder this
shit’s so easy to do with your feet.

```cpp
struct WG21 { static thread_local int shit; };
thread_local int WG21::shit;
```

Same fucking variable. `thread_local` has to go in both places. `static` has to go inside and is
[expressly forbidden outside](https://timsong-cpp.github.io/cppwp/n4950/class.static.general#2). I
went ahead and put it outside too and g++ sent me this lovely note.

```text
‘static’ may not be used when defining (as opposed to declaring) a static data member
```

> To make a static member, please refrain from using static.

[OK](https://oklahoma.gov/). For a second there I was tempted to screenshot that and put it on the
[internet](https://archive.org/). Then I remembered some dipshit in the replies would explain that
the static in “static member” and the static in “static storage duration” mean two entirely
different things and I really ought to read the
[standard](https://en.wikipedia.org/wiki/Bristol_stool_scale) before I start bitching. Buddy, the
whole reason I’d pay 227 Swiss francs for a book is to find out how you managed to print two things
I’m supposed to be able to tell apart _using the exact same fucking word_. You want me to read it
again? Is the PDF animated? Was I supposed to wait for it to change? Anyway I read it again. Turns
out C++26 gives me a
[method](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/reflect/Method.html)
of telling you to go fuck yourself at compile time.

```cpp
#include <meta>

struct WG21 { static thread_local int shit; };
thread_local int WG21::shit;

static_assert(std::meta::is_static_member(^^WG21::shit));
static_assert(!std::meta::has_static_storage_duration(^^WG21::shit));
static_assert(!std::meta::has_internal_linkage(^^WG21::shit));
```

GCC 16.2.1, `-std=c++26 -freflection -pedantic-errors`. Passed. Thank you, WG21, for adding
[reflection](https://www.ikea.com/us/en/cat/mirrors-20489/) to C++. At long last I can make a
[static assertion](https://eel.is/c++draft/meta.reflection.queries) that my static member doesn’t
have static storage duration, and while I’m here I can statically assert that it doesn’t have that
internal linkage from earlier, either. I used to think you’d have to be a very special kind of
[person](https://people.com/) to see `static_assert` and assume that’s what you use to check whether
something’s static. Turns out the guy was learning C++26 back in 2011. And the `^^` is real. I’m not
smiling at you.

### Let’s build a public restroom

After all that `static` I feel qualified to write a static counter
[all by myself](https://www.archives.gov/founding-docs/declaration-transcript). Open up a new file
called `counter.h`. Feel free to follow along at home.

```cpp
static inline int visits = 0;
struct WC {
    static inline int visits = 0;
};
```

Include that [head](https://www.head.com/)er in `a.cpp` and `b.cpp`. Put a `void a()` in the first
one and a `void b()` in the second. Same one line in each function.

```cpp
std::cout << ++visits << ' ' << ++WC::visits << '\n';
```

I was gonna show you what happens if some asshole sneaks in while I’m not looking and includes the
header twice. Turns out I don’t even need the asshole. Each file dutifully includes it exactly once.
From a third file I call `a(); b(); a(); b();` in that order. Compile, link, run.

```text
1 1
1 2
2 3
2 4
```

Left column’s how many times that particular file has gone to the bathroom. Right column’s how many
people have used the [WC](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026). I
sat there staring at that for a while. Go find a kid who just started C++ and have ’em take a stab
at why, out of two identical lines reading `static inline int visits = 0;`, the one that’s indented
four spaces has taken two extra shits. Upstairs `static` is so concerned about my privacy it’s built
a separate stall for each translation unit. Downstairs, the minute `static` gets inside the WC it
yanks my pants down and the entire program
[shares the one seat](https://timsong-cpp.github.io/cppwp/n4950/dcl.inline#6). Want to make that
private bathroom outside a public one? Delete the `static`. Go ahead and delete the one inside while
you’re at it. Error. Can’t put `inline` on a non-static data member. Christ. I moved the thing from
inside to outside and now I have to take the static off the outside one to make it work like the
static one inside.

I’d figured this one was a historical accident and I should probably cut you guys a little slack.
Some poor bastard’s still running code from the last century and if you touch it today, tomorrow an
ATM in Cleveland starts spitting out Monopoly money. So I went back and looked at the history. They
could smell this turd in the last century. C++98 deprecated using `static` to declare variables at
namespace scope. On [September 8, 1999](https://cplusplus.github.io/CWG/issues/167.html), somebody
said hey, while we’re deprecating it on variables, let’s do functions too. On
[October 25](https://cplusplus.github.io/CWG/issues/174.html), somebody else said hang on, I think
we fucked up, undo the thing with the variables. Then I clicked on something called
“[Meaning of deprecation](https://cplusplus.github.io/CWG/issues/223.html).”

> there was no consensus on the meaning of deprecation.

Please click that link. An organization whose actual job is to get the entire planet to agree on
what words mean sat down to discuss whether to deprecate a word and discovered it couldn’t agree on
what the word [deprecate](https://www.oxfordlearnersdictionaries.com/definition/english/deprecation)
meant. In [November 2010](https://cplusplus.github.io/CWG/issues/1012.html) they voted to deprecate
the deprecation of `static`. The thing about what deprecation means didn’t make it to defect report
status until April 2013. I’d love to know how the guy taking the minutes managed to keep himself
from typing a little `^^` at the end of that one.

## I made some friends in the standard

I was looking up who’s allowed to touch my static [members](https://www.samsclub.com/) when I found
a section on [Classes](https://classroom.google.com/) called
[Friends](https://eel.is/c++draft/class.friend). Suddenly 227 Swiss francs struck me as a hell of a
deal. They throw in a whole self-help book for free.

[![Friendship is neither inherited nor transitive.](/images/posts/how-wg21-poop/friends.png){width="320"}](/images/posts/how-wg21-poop/friends.png)

> [Friendship is neither inherited nor transitive.](https://eel.is/c++draft/class.friend#9)

I’d like to see more parents take this one to heart. Just because you and the
[guy](https://www.fiveguys.com/) at work get along doesn’t mean his kid and I are gonna hit it off.
Every Fourth of July you put the two of us on the same basement couch for four hours staring at
separate phones and on the way home you ask if I got his number. Although looking at the example
underneath, what they actually mean by “neither inherited” is that my dad’s
[friends](https://www.warnerbros.com/tv/friends) are under no obligation to be friends with me.
Which is fine. We’re a little short on things to talk about. Every year I say hi to this guy and
every year he asks me when I’m taking the [SAT](https://satsuite.collegeboard.org/sat). I’m
beginning to suspect there’s been some sort of misunderstanding about my
[academic record](https://www.studentclearinghouse.org/) and he thinks I’ve been a junior at the
same [high school](https://en.wikipedia.org/wiki/High_School_Musical) for eight years. I scrolled up
a couple lines. Apparently in addition to wanting to know when I’m getting into college, he may have
a professional interest in when I’m gonna die.

> destructors can be friends

Dad, if your buddy’s a hit man, you can just tell me. Anyway, I decided to see about making a
[hidden friend](https://eel.is/c++draft/hidden.friends) on
[FaceTime](https://support.apple.com/facetime). I always thought “friend” was an awfully sweet thing
to call somebody whose sole qualification for the job is that you’ve agreed to let them see your
private parts. I’d assumed “hidden” meant you didn’t want your [other friends](https://tinder.com/)
finding out. Then I wrote this and learned it applies to you, too.

```cpp
namespace FaceTime {
    struct A {
        friend void call(A) { std::cout << "ok"; }
    };
}
```

```cpp
FaceTime::A me;
call(me);
```

Prints `ok`. Call went through. I made this friend on
[Face](https://www.facebook.com/)[Time](https://time.com/). The function `call` really does belong
to the namespace `FaceTime`. Now, for my next trick, I will place a FaceTime call using FaceTime. I
put `FaceTime::` in front of `call(me)`.

```text
error: ‘call’ is not a member of ‘FaceTime’
```

What the fuck do you mean my FaceTime friend isn’t on FaceTime? Maybe we’ve only ever
[texted](https://www.whatsapp.com/). I go through A’s own [contacts](https://www.1800contacts.com/).
`FaceTime::A::call(me)`. Nothing there either. Go back to my
[home screen](https://www.homedepot.com/) and dial `call(me)` directly. `ok`. After about three
seconds of thought I decide I must have his number memorized. To prove it, I try putting the
[area code](https://www.itu.int/rec/T-REC-E.164/en) in front. Actually, hold the area code. Just the
parentheses you put around the area code. `(call)(me)`.

```text
error: ‘call’ was not declared in this scope; did you mean ‘calloc’?
```

I’m trying to call my friend. GNU would like to know if I meant to
[allocate a block of memory and wipe it clean](https://en.cppreference.com/c/memory/calloc). I’ve
spent the last five minutes trying to figure out whether there’s something wrong with my memory.
How’s _yours_? This is called
[Argument](https://www.reddit.com/r/AmItheAsshole/)-[Dependent](https://www.irs.gov/credits-deductions/individuals/dependents)
[Lookup](https://www.apple.com/icloud/find-my/), or as I like to think of it,
“[you know, that guy I know](https://eel.is/c++draft/basic.lookup.argdep#1).” With me standing right
there, the compiler can look at my type and go oh yeah, _that_ guy. Ask for him by name and he’s
never heard of him. Put parentheses around his name and he won’t even look at me.

If a single pair of parentheses can cost me my [only friend](https://chatgpt.com/), why the hell
does every programming tutorial on the internet say “when in doubt, add parentheses”? I used to take
that to mean the worst that could happen was a compiler error, at which point I could always take
them back out. Then I remembered it might compile.

```cpp
int x = 1;
decltype(auto) a = x;
decltype(auto) b = (x);
b = 2;
```

`a` is still 1. `x` is now 2. Next time you put in parentheses for readability, please obtain the
written consent of the [property owner](https://eel.is/c++draft/dcl.type.auto.deduct). I read it.
Turns out `b` is a reference. I take a picture of `x`, draw a little
[mustache](https://us.movember.com/) on the picture, put the pen down, and the guy sitting across
from me has a mustache. You tell me that one’s on me for pressing too hard on the shutter. Before I
pressed it I had an unparenthesized id-expression in the viewfinder, afterward we had to go by the
value category of the expression and it was a goddamn lvalue. See, I can recite the whole thing from
memory. Now would you please get that shit off his face.

### Take it up with my dad

Can I have a private friend? Sure. Make a friend under
[ `private`](https://en.wikipedia.org/wiki/Private_%28rank%29), make one under `public`, make one
while wearing [protection](https://www.trojanbrands.com/). Per
[paragraph 8](https://eel.is/c++draft/class.friend#8), same deal either way. What _do_ I have to do
to keep people out of my private business around here?

```cpp
struct B {
    virtual int f(int x = 1) { return 0; }
};

struct D : B {
private:
    int f(int x = 2) override { return x; }
};
```

Here’s a father and son. Dad’s a generous guy. Offer him a buck, he won’t take a dime, returns 0.
Junior charges two bucks and he’s
[closed to the public](https://en.wikipedia.org/wiki/Prostitution). I go straight to Junior with my
two bucks, `d.f()`. GCC tells me that’s private. I’m not allowed to see it. “Well, can I
[talk to his dad](https://www.ancestry.com/)?” Sure.

```cpp
D d;
B& b = d;
std::cout << b.f();
```

Prints 1. The longer I sit here thinking about this the funnier it gets. GCC says I’m not authorized
to know what the kid charges. I turn around and ask Dad
“[How much for a quick one?](https://www.fiverr.com/)” Dad says a buck, then sends the very same kid
out to collect it. As far as I can tell the only part the kid’s two-dollar rate played in this
entire [transaction](https://venmo.com/) was to make me feel like I saved a dollar. For details see
“Access to [Virtual](https://www.vocaloid.com/)
[Functions](https://eel.is/c++draft/class.access.virt)” and
“[Default](https://eel.is/c++draft/dcl.fct.default#13)
[Arguments](https://www.reddit.com/r/changemyview/).” We’ve got the pay negotiated before we even
know who’s showing up for work. Polymorphism is fucking fantastic for subcontracting.

## Modern C++ automatically clips your cat’s ears

One thing I can’t stand about [modern](https://www.hyundaiusa.com/) C++ is I’ll glance over at a
piece of code and half the goddamn page looks like an unresolved Git merge conflict. Big long row of
`>>>>>>>` off to the right. I get to the fifth greater-than sign counting left to right, somebody
calls me away for lunch, I come back and I gotta start over. Turns out WG21’s thought of that. They
gave me a way to leave off the pointy brackets.

```cpp
struct Cat {};
Cat cat;
std::vector<Cat> a{cat};
std::vector b{cat};
```

Same thing both times. Thanks to C++17’s
[class template argument deduction](https://eel.is/c++draft/over.match.class.deduct), you can leave
off the two pointy bits on the second [cat](https://www.cat.com/en_US.html).

[![A white cat props his chin on one apple, then two. Someone asks if anyone checked whether this was allowed.](/images/posts/how-wg21-poop/us-apples.jpg){width="358"}](/images/posts/how-wg21-poop/us-apples.jpg)

> his [greed](https://knowyourmeme.com/memes/cat-with-apples-his-greed-sickens-me) sickens me he
> does not need an explicit template argument

I’m all for it. `Cat` is only three letters, but suppose my [cat](https://www.caterpillar.com/)’s
full legal name is `std::vector<std::pair<std::string, std::optional<unsigned long long>>>`. In the
time it takes to type that out again I could finish a game of
[Minesweeper](https://en.wikipedia.org/wiki/Minesweeper_%28ship%29). So I get a
[box for the cat](https://en.wikipedia.org/wiki/Schr%C3%B6dinger%27s_cat). I put the cat in it, now
I have a box of cats. I get another box and put the first box in it. My plan was to keep going until
I blew the compiler’s template instantiation depth straight to hell, but I haven’t saved this post
yet and I don’t want to crash my machine. Let’s start with three.

```cpp
std::vector a{cat};
std::vector b{a};
std::vector c{b};
```

I printed `std::is_same_v<decltype(a), decltype(c)>`. Got a 1. Excellent. I’ve optimized the time
complexity of this program to the point where my computer will die of old age before I get to the
second box. I hand it a cat and it boxes the cat. I hand it a box of cats and the son of a bitch
starts [photocopying](https://www.xerox.com/) the box. To get another layer I have to type out the
exact `std::vector<std::vector<Cat>>` it just saved me typing. I thought about it and, yeah, I get
it. You go to [IKEA](https://www.ikea.com/us/en/), buy a
[storage bin](https://www.ikea.com/us/en/search/?q=samla), take it home, and it’s the perfect size.
Next day you walk into IKEA holding the bin and say “I want one of these.” Of course they sell you
an identical bin. Why would they sell you a bin big enough to put that one in? All right. Yesterday
I walked in there holding a [cat](https://www.jaguarusa.com/). Where the fuck’s my
[other cat](https://www.ikea.com/us/en/search/?q=LILLEPLUTT)?

Next I wanted to see if an [unsigned](https://www.docusign.com/) integer could hold a negative
number.

```cpp
std::uint32_t n = -1;
```

[![A visitor holds a phone up to the glass so a gorilla can read what people are saying about him.](/images/posts/how-wg21-poop/us-gorilla.png){width="334"}](/images/posts/how-wg21-poop/us-gorilla.png)

> He agreed to fight [100 guys](https://knowyourmeme.com/memes/100-men-vs-1-gorilla). That’s me
> [showing him](https://dailydot.com/gorilla-100-men-meme) the revised head count.

4,294,967,295. I’d put down `-1` for “one guy canceled.” At one guy a second, I just booked that
poor bastard for the next 136 years. That one’s on me. WG21 had fuck all to do with it.

## Which part of the pointer is smart?

I’ve always thought [smart pointer](https://www.akc.org/dog-breeds/pointer/) was a hell of a
marketing job. Even the guy trying to unload a [used](https://swappa.com/) iPhone 6 on you has the
decency to leave the word “smart” out of his sales pitch. How low is the bar for a fucking pointer?
Also, say I ship something called a dumbass [pointer](https://en.wikipedia.org/wiki/Laser_pointer).
It fucks up, you go “Yep, dumbass,” and get on with your day. A smart pointer fucks up, now you have
to sit there in front of your computer and figure out which one of you is the dumbass. Eventually
you post the code online and seventeen guys who use a different brand of smart pointer show up to
tell you it’s obviously you.

Here’s my stupid little problem. I have an `a`. I make a copy of it called `b`. I write a zero over
the 42 at the other end of `b`. I go back to `a`. What do I see? Given the general level of
intelligence on display in this article I figured I’d start with
[automatic](https://en.cppreference.com/cpp/memory/auto_ptr) and set the compiler back to C++14.

```cpp
std::auto_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

The compiler very kindly suggested I switch to `unique_ptr`. Mind your own fucking business, I asked
you what’s in `a`. See, I figured I’d narrowed this down to either 42 or 0. Turns out
`a.get() == nullptr`. I go downstairs to get a [copy](https://www.xerox.com/) of the
[deed to my condo](https://www.zillow.com/) made. Guy at the counter goes, “Oh man, they haven’t
used this form in years. You should really get the new one.” I tell him it’s fine, just run it
through, I’m in a hurry. Pay the guy a quarter, go back upstairs, my key won’t fit in the lock. I
bang on the door for ten minutes and the guy from the copy shop gets up off my
[couch](https://www.ikea.com/us/en/cat/sofas-fu003/) in my pajamas and lets me in.

I looked up the copy constructor on this [smart](https://www.intel.com/) little son of a bitch and
it can’t even take a `const auto_ptr&` because it needs to reach into the original and take your
shit. You had the balls to put an equals sign on this? When the teller at the bank makes a photocopy
of my driver’s license do I have to go down to the DMV and change my legal name to
[Wells Fargo](https://www.wellsfargo.com/)? They deprecated this thing in C++11 and kicked it out in
C++17. Fine, let’s take the compiler’s advice and use a
[unique pointer](https://eel.is/c++draft/unique.ptr.general). Didn’t touch the other two lines.

```cpp
std::unique_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

```text
error: use of deleted function
```

Excellent. They’ve [demolished](https://www.cat.com/en_US/products/new/equipment/dozers.html) the
copy shop. Now I have to explicitly type `auto b = std::move(a);` to confirm that yes, I did in fact
walk down seven flights of stairs for the express purpose of giving the guy at Kinko’s a
[condo](https://www.redfin.com/). Then `a` is empty again. I love this. Of all the shit in C++11
this is the one feature I’d be willing to bet was designed by a human being. If somebody’s about to
transfer the title to my home I appreciate getting a second chance to weigh in, particularly since
my first contribution to the discussion was “One copy, please.” Let’s try a
[shared pointer](https://eel.is/c++draft/util.smartptr.shared).

```cpp
std::shared_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

I still have `a`, `*a` is 0 and `a.use_count()` is 2. The guy opens the door and goes, “Where the
hell have you been? [HOA](https://www.reddit.com/r/fuckHOA/) dues were due today, I covered you,
Venmo me half.” Hang on a second, I gave you a quarter, how the fuck did you arrive at the
conclusion that you own half my condo? And if I get pissed off enough to call `a.reset()` he’s gonna
thank me because now he owns the whole thing. Before I move out I’m getting one more copy of that
deed made. Please, for the love of God, exercise a little professional fucking discretion this time.
I can’t keep adding people to the deed every time I need a copy of it.

```cpp
std::weak_ptr<int> w = a;
a.reset();
std::cout << w.expired();
b.reset();
std::cout << w.expired();
```

Prints `01`. I leave, still good. The guy from Kinko’s leaves, now it’s expired. A `weak_ptr` would
make an excellent [real estate agent](https://www.realtor.com/). Has my number, calls every fucking
day to see if the property’s still available, contributes precisely
[dick](https://www.dickssportinggoods.com/) to the ownership count. Everybody insists on calling
these things smart pointers and then you get to this one and it’s weak. Weak where, exactly? Well,
which part did we just establish was smart? There you go. A
[weak-minded](https://icd.who.int/browse10/2019/en#/F70) pointer.

Wait a second. Where the fuck’s my 42? We’ve been through all these guys and I haven’t found one
that’ll print 42.

```cpp
std::indirect<int> a(42);
auto b = a;
*b = 0;
std::cout << *a << ' ' << *b;
```

`42 0`. Thank you, C++26, for [standard indirection](https://eel.is/c++draft/indirect). This guy’s a
value wrapper. Looks a lot like the other guys. I handed him the deed and by the time I came out
they’d put up a whole fucking building next door. I scrolled back up to make sure I hadn’t imagined
this. Starting at line two, the part where I copy the thing and write to it is identical every time.
Say there’s a function at work called `getHouse()`. You stick the result in an `auto`. Click through
to the definition and the return type is `auto`. One more click, there’s another `auto`. Thanks for
saving me all that typing. Now I get to go [door to door](https://www.census.gov/) down the street
asking people which house I live in.

### Could the three of you get your counts straight?

I got curious how `use_count()` actually counts. I evicted the guy from Kinko’s. It’s just me.

```cpp
std::shared_ptr<int> p(new int(42));
```

What’s in the two internal counters right now, strong and weak? I find this question a little
[insulting](https://www.mensa.org/). I’ve written one line of code. I’ve got one shared pointer and
zero weak pointers. Obviously 1 and 0. I only ran GCC, couldn’t be bothered to install the other two
so I read the source.
[GNU](https://github.com/gcc-mirror/gcc/blob/78d4ac73dd391005b895a6148cd9831e28e1208b/libstdc++-v3/include/bits/shared_ptr_base.h#L124-L129)
starts me off with `_M_use_count(1), _M_weak_count(1)`.
[Microsoft](https://github.com/microsoft/STL/blob/7581ffdf333eb8d85f5daf254687a0cc332f9336/stl/inc/memory#L1126-L1146)
gives me `_Uses = 1` and `_Weaks = 1`. All right, [LLVM](https://en.wikipedia.org/wiki/Dragon),
buddy, don’t make me look like an asshole here. I opened up
[libc++](https://github.com/llvm/llvm-project/blob/5bca984817bd2a1d2ec35027d139f1048d361a61/libcxx/include/__memory/shared_count.h#L45-L87).

```text
0 0
```

One line of code. I was wrong on all three fucking platforms. The first two reserve a spot in the
weak count for as long as anybody owns the place. Last owner out gives up that spot, so nobody
bulldozes the [control](https://learn.microsoft.com/en-us/windows/win32/uxguide/winenv-ctrl-panels)
block while the building’s still there. LLVM keeps both counts one low and adds the one back when
you ask for `use_count()`. Interview the three of them separately and their stories check out
beautifully. All three say 1. Then I did a search for `zero` and lost it.

```cpp
if (__libcpp_atomic_refcount_decrement(__shared_owners_) == -1) {
    __on_zero_shared();
    return true;
}
```

`-1`. `__on_zero_shared`. Look how close that
[fucking](https://en.wikipedia.org/wiki/Fugging,_Upper_Austria) number is to that
[fucking](https://en.wikipedia.org/wiki/Fugging,_Upper_Austria) function name. I don’t even have to
try to read that in English. If the number of people in the room is negative one, call When There
Are Zero People In The Room™. The math works out, obviously. I’m curious if you guys still do those
little grade school word problems in job interviews. There are zero people on a bus. At the next
stop one person gets off. How many people are left on the bus?

None. That was the driver.

### How do I prove I’m me?

I’ve spotted a [hole](https://www.cve.org/) in my reasoning. If I can wrap some guy I just made with
`new` in a `shared_ptr`, why can’t I wrap myself in one? Obviously it would be incredibly fucking
stupid to just hand `this` to a brand new `shared_ptr`. Now I’ve got two independent control blocks
and each one’s gonna send a guy over to demolish my house. So WG21 went to the trouble of inventing
[`std::enable_shared_from_this`](https://eel.is/c++draft/util.smartptr.enab#7). To get a share of
me, first I have to inherit from the thing that enables getting a share of me from me. I followed
the directions and made a me.

```cpp
struct Me : std::enable_shared_from_this<Me> {
    std::weak_ptr<Me> birth = weak_from_this();

    Me() {
        try {
            shared_from_this();
        } catch (const std::bad_weak_ptr& e) {
            std::cout << e.what() << '\n';
        }
    }
};

int main() {
    auto me = std::make_shared<Me>();
    std::cout << me->birth.expired() << ' '
              << me->weak_from_this().expired() << ' '
              << (me->shared_from_this() == me) << '\n';
}
```

```text
bad_weak_ptr
1 0 1
```

In my own constructor I tried to get a [shared](https://www.airbnb.com/) pointer to myself and it
threw a [bad weak-minded pointer](https://eel.is/c++draft/util.smartptr.shared.const#27) at me. Who
the fuck are you calling weak-minded? I asked for a shared pointer. Oh, you use a weak pointer
internally. I order pancakes at IHOP and the guy brings me out an empty plate and tells me the
chicken won’t lay.

Ask again once I’m done being constructed and sure enough, I’m me. I went to the trouble of saving a
copy of `weak_from_this()` at birth as my
[birth certificate](https://www.cdc.gov/nchs/w2w/index.htm). The weak pointer built into me only
starts working once the shared pointer on the outside claims me. The empty copy I took earlier
couldn’t give a shit what happened after that. So here I am, alive and well, you ask me “Have you
expired?” I say no. You check my birth certificate. I’ve expired.

### Let me see your employee ID

Then you go [get a job](https://www.linkedin.com/jobs/) and it turns out all this education may not
even qualify you to identify the pointers in your coworkers’ code. I wasn’t about to build all the
following shit just to call WG21 a bunch of assholes so I went through the docs and the source.
[Boost](https://www.boost.org/doc/libs/latest/libs/smart_ptr/doc/html/smart_ptr.html) has
`scoped_ptr`. With this one they cremate the deed with your body. You can’t even move. You’re gonna
die here. Whole family? `scoped_array`. They’ve also got `shared_ptr` and `weak_ptr`. Don’t want a
separate control block? Write your own functions to bump the count up and down and let an
`intrusive_ptr` get all up in the pointee’s business. Then there’s `local_shared_ptr`. Bunch of guys
on the same [thread](https://www.singer.com/) get a table together and as far as the rest of the
world is concerned the whole table is one guy. I’m gonna try this next time we buy tickets. I
anticipate some pushback at the box office.

Over at
[Unreal](https://dev.epicgames.com/documentation/en-us/unreal-engine/smart-pointers-in-unreal-engine)
a `TSharedPtr` can be null and a `TSharedRef` can’t. Cool. I’m making a game. Can I use your smart
pointers on a `UObject` in my game? No. Out the door, first left,
[Object Pointers](https://dev.epicgames.com/documentation/en-us/unreal-engine/object-pointers-in-unreal-engine),
`TObjectPtr`, `TWeakObjectPtr`, `TStrongObjectPtr`. Fun fact, if you’re a `UObject` and you point a
`TStrongObjectPtr` at yourself, the garbage collector can’t take you. Even as a piece of trash in
your game I’ve gotta be careful where my hand’s pointing when I die. Next time you guys make a
zombie game you can skip all that resurrection code. Give everybody a hand and have them point at
themselves. [Garbage collection](https://www.wm.com/us/en/home) pulls up in the truck, takes one
look, “Sorry, somebody still wants this.” Who? “He does.” Drives off.

Next I opened up Cute™, spelled [Qt](https://doc.qt.io/qt-6/qsharedpointer.html), and found
`QScopedPointer`, `QSharedPointer`, `QWeakPointer` and, in a staggering failure of imagination,
[QPointer](https://doc.qt.io/qt-6/qpointer.html). It keeps an eye on a `QObject` and sets itself to
null when the guy dies. Can we get this feature out to the real estate agent from earlier? They tore
my building down two years ago and this motherfucker’s still calling.

I was about out of things to bitch about when I got to the example in the `QSharedDataPointer`
[docs](https://doc.qt.io/qt-6/qshareddatapointer.html#implicit-vs-explicit-sharing). Please go look
at it so you know I’m not making this shit up. They’ve got an employee, ID 1001, named
[Albrecht Dürer](https://www.nationalgallery.org.uk/artists/albrecht-durer). They make a copy of the
employee, change one guy’s name to
[Hans Holbein](https://www.nationalgallery.org.uk/artists/hans-holbein-the-younger) and now the
company has two different guys named Employee No. 1001. Even the docs are a little uncomfortable
with this. They suggest that if you really did mean to hire somebody you might want to change his
employee number too. If all you wanted was to change the guy’s name, consider
`QExplicitlySharedDataPointer`. Then it doesn’t matter which guy you rename, the other one gets his
name changed too. Both of these poor bastards have been dead for over four hundred years and you dug
them up to make them share a login. The first one’s called
[implicit](https://implicit.harvard.edu/implicit/) sharing. It uses a technique called
[COW](https://www.chick-fil-a.com/), copy on write. I took a quick look at the
[arrow](https://github.com/qt/qtbase/blob/2ad23cd72d5f122f88ce95792a4323d639c27d25/src/corelib/tools/qshareddata.h#L41-L52).

```cpp
T *operator->() { detach(); return d.get(); }
```

I’m sharing this employee record with somebody through a non-`const` `QSharedDataPointer`. I don’t
want to change a damn thing. I’m debugging, I just want to print the guy’s ID. I type `p->id` and by
the time I get to the i, the fucking hyphen and greater-than sign have already called `detach()`.
I’m starting to suspect the write in “copy on write” is when I write the arrow in my editor. I asked
if you were 1001. Why did we hire somebody? If your HR software is written in Qt, for God’s sake
don’t let anybody look at the list during layoffs. You’ll spend all morning cutting staff and come
back from lunch with more people than you started with.

### I own a home. Anybody know where it is?

I just remembered I sat down to bitch about WG21. How the hell did I get two German painters out of
the ground? Back to our old friend `shared_ptr`. This time I’m giving neither one of these assholes
a house. Two null pointers. Let’s see how many ways you can fuck up nothing.

```cpp
int* p = nullptr;
std::shared_ptr<int> a(nullptr);
std::shared_ptr<int> b(p);
```

Both smart pointers got a null pointer. The second one had a longer trip and had to
[change buses](https://www.greyhound.com/) at a variable called `p`. `a == b` is true. Both compare
equal to `nullptr`. How many people are using you? `a.use_count()` says 0. `b.use_count()` says 1.
Clearly I was too quick to judge. These things are smart. They can tell if the null pointer I gave
them is [brand new](https://eel.is/c++draft/util.smartptr.shared.const#1) or
[certified pre-owned](https://eel.is/c++draft/util.smartptr.shared.const#7). I scrolled down a
little in [the standard](https://eel.is/c++draft/util.smartptr.shared.const#17) and I swear to God I
haven’t changed a word of this.

[![An empty shared_ptr with a non-null stored pointer](/images/posts/how-wg21-poop/shared.png){width="630"}](/images/posts/how-wg21-poop/shared.png)

> [This constructor allows creation of an empty shared_ptr instance with a non-null stored pointer.](https://eel.is/c++draft/util.smartptr.shared.const#17)

Three readings later I decided the problem might be my [English](https://ielts.org/) so I tried it.

```cpp
int x = 42;
std::shared_ptr<int> a(std::shared_ptr<int>{}, &x);
std::shared_ptr<int> b(std::make_shared<int>(42), nullptr);
```

First guy got the [address](https://whatismyipaddress.com/) of a house. Still my house, I didn’t
sign it over to him. Second guy I actually bought a house for. Didn’t tell him where it was. I was
gonna write a little `if` for each guy to see if he owned a house. Turns out this particular `if`
doesn’t give a rat’s ass how many houses you own or how many deeds you’ve got. It wants to know if
you can name a street address.

```text
bool(a)    a.use_count()
1          0
bool(b)    b.use_count()
0          1
```

So if you see a shared pointer sleeping on the sidewalk and he asks you for five bucks to get
something to eat, don’t assume the poor guy has nothing. He may have just forgotten
[where he lives](https://www.zillow.com/). In a rare show of
[humanity](https://www.renaissance.com/) WG21 realized the second guy might have trouble figuring
this out on his own and sent over a
[weak-minded pointer](https://eel.is/c++draft/util.smartptr.weak.obs) to help.

```cpp
std::weak_ptr<int> w = b;
auto p = w.lock();
```

You expired? `w.expired()`. Nope. All right, try the [lock](https://www.masterlock.com/). Convert
the resulting `p` to `bool`, I get 0. I figured the
[lock](https://en.wikipedia.org/wiki/Chastity_belt) didn’t work. Check `p.use_count()`. 2. My first
thought on seeing that 2 was did I call fucking `lock()` twice? I had to go back and read it again.
We called a locksmith for a guy who can’t find his house. Locksmith goes, “What’s the address?” Guy
says, “If I knew that what the hell would I need you for?” The lock worked beautifully. We now have
two homeowners who [can’t find their house](https://maps.google.com/).

### Money laundering

Of course `shared_ptr` has good reasons to keep
[the stored pointer and ownership](https://eel.is/c++draft/util.smartptr.shared.obs) separate. I
actually love being able to keep a [great big](https://www.postgresql.org/) object alive while
handing somebody a pointer to one member. What I want to know is how you can draw such a meticulous
distinction between the two in the standard, then when you’re writing the docs it’s
[empty](https://doc.rust-lang.org/std/option/) and when I’m writing an `if` it’s
[true](https://www.truereligion.com/). One thing I hate about C++ is I’ll be a little fuzzy on a
word, I’ll go look it up, and when I’m done I’m also a little fuzzy on some of the words I learned
in second grade.

Take [`std::launder`](https://eel.is/c++draft/ptr.launder). Standard
[money](https://www.federalreserve.gov/) [laundering](https://tide.com/). What it actually does is
get you a pointer to an object that meets certain requirements and already exists at that location.
You can’t buy a vacant lot and launder a whole [condo](https://www.trojanbrands.com/) into
existence. I figured the money laundering joke was a little cheap even for me. Then I searched for
“launder” in [P0593R2](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2018/p0593r2.html).

> std::bless to change the type, followed by std::launder

Jesus Christ, now I need a [priest](https://worldofwarcraft.blizzard.com/en-us/game/classes/priest)
to write C++. Before you all fire up [Microsoft Versus Code](https://code.visualstudio.com/) and let
your pointers see the [light](https://www.philips-hue.com/), that name didn’t make it into the
standard. I figured there might’ve been a separation of church and state issue so I dug up a later
revision of the [paper](https://papermc.io/).

[![The revision history for bless and start_lifetime_as](/images/posts/how-wg21-poop/wash.png){width="650"}](/images/posts/how-wg21-poop/wash.png)

> [They renamed the blessing that takes a type argument.](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2019/p0593r5.html)

It’s called `std::start_lifetime_as<T>`. Begin a new life as T.

That’s still fucking reincarnation.

## Can you guys hear each other at these meetings?

```cpp
constexpr bool ask() {
    return std::is_constant_evaluated();
}
```

You people can tell at compile time whether or not I have friends. A question about the compiler
itself ought to be pretty easy. Are we in constant evaluation right now? I’ll ask four times in
`main`.

```cpp
bool a = ask();
const bool b = ask();
const double c = ask();
static double d = ask();
```

Prints `0 1 0 1`. First time he says no. I’m worried he might change his statement later so I make
the statement read-only. He changes his statement. Maybe a `bool`’s too small. I give him a bigger
piece of [paper](https://www.charmin.com/). Changes his statement again. I take out the `const` and
stick in a spare `static` I found lying around in the other room. Fucker changes his statement
again. If you want to know exactly which initializers get constant evaluation you’re welcome to
enjoy [this piece of shit](https://timsong-cpp.github.io/cppwp/n4950/expr.const#19) at your leisure.
I’m gonna go lie down.

Then I wrote `if constexpr (std::is_constant_evaluated())` and GCC told me I could quit asking, the
answer here is always true. The condition in an `if constexpr` has to be evaluated at compile time,
so at compile time the compiler asks itself if it’s compile time. I call the
[landline](https://www.whitehouse.gov/about-the-white-house/air-force-one/) at my parents’ house to
ask my mom if she’s home. [Mom](https://en.wikipedia.org/wiki/Mom_%28TV_series%29) picks up.
Obviously I wanted a regular `if`. Up to this point I was prepared to accept that I was the dumbass.
Then I read WG21 paper
[P1938R3](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2021/p1938r3.html).

> despite being adopted at the same meeting, these features interact poorly with each other

They’re talking about `consteval` and `std::is_constant_evaluated()`. Both adopted at the same
meeting in [San Diego](https://zoo.sandiegozoo.org/) in 2018. Play like absolute shit together. I’d
always figured it was perfectly reasonable for two turds in C++ to have never met. By the time the
second guy sits down the first guy’s probably fucking [retired](https://www.aarp.org/). You call his
old office and somebody goes, “Sorry, they turned this into a bathroom.” What do you mean the _same
meeting_? How big is the radius of this table? Did they run the Pacific Ocean through the middle of
San Diego? Guy on the east end says “My function can tell if we’re in constant evaluation” and by
the time the sound waves make it to the west end those guys have had lunch, signed off on the
proposal and left for the airport.

C++23 added `if consteval`. In section 4.4 of the same paper I found the results of a poll on
whether to put parentheses around `consteval`. Two in favor, three neutral, fifteen against, five of
those strongly against.

[![Poll on putting parentheses around consteval](/images/posts/how-wg21-poop/proposal.png){width="650"}](/images/posts/how-wg21-poop/proposal.png)

> [All those strongly opposed to parentheses, raise your hands.](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2021/p1938r3.html#why-braces)

Until I sat down to write this I had no idea I hated C++ less than these five guys hate a pair of
parentheses. So you _do_ know what can happen when somebody adds a pair of parentheses. Actually,
fair enough. I put one pair around `call` earlier and lost my only friend. Standing up in a room
full of C++ programmers and announcing you’re about to put parentheses around something is pretty
much like pulling a [hand grenade](https://en.wikipedia.org/wiki/Holy_Hand_Grenade_of_Antioch) out
in a crowd and going “Anybody want me to peel ’em an [orange](https://www.sunkist.com/)?” I do have
a suggestion for the next [meeting](https://teams.microsoft.com/). If you’d be willing to use your
own standard library to count the [votes](https://vote.gov/) I think you could cut way down on the
time you spend arguing.

```cpp
std::optional<bool> vote = false;
if (vote) std::cout << "Yea\n";
if (vote == false) std::cout << "Nay\n";
```

```text
Yea
Nay
```

I cast one vote against. Both my opinions made it into the record. I really appreciate the
consideration given to the one I didn’t express. Put an [optional](https://www.cboe.com/)
[bool](https://eel.is/c++draft/optional.observe) straight into an `if` and you’re asking if I voted.
Compare it to false and you’re asking if I voted against. To everybody I’ve ever thought had literal
shit for brains for writing `if (xxx == true)`, I apologize. You may genuinely have been interested
in whether `xxx` was true. Looking at those two `if`s I think the chair wrote the first one and I
wrote the second.

## Requires requires

I’d been meaning to ask if regular people can sit in on these [meetings](https://www.zoom.com/en/).
What are the requirements? I put together a very rudimentary Conference Management System™ per your
standard. We do need _some_ restrictions on who gets in if we want these meetings to run smoothly.
For instance, you have to be capable of coming up with more requirements. Otherwise what the hell
are we going to do for work once we’re through the ones we have?

```cpp
template<class T>
    requires requires(T t) { t.requires_more(); }
void meeting(T t) { t.requires_more(); }
```

Requires requires that you be capable of requiring more. Every time I see `requires requires` I have
to fight the urge to delete the second one. It’s like when somebody texts you “What time are you you
coming in tomorrow?” I know exactly what they mean and I still have to text back “I’ll I’ll be in at
eight.” Then I got to thinking, these fuckers charge 227 Swiss francs for this language. I can
afford a couple more words. [I’ll I’ll](https://en.wikipedia.org/wiki/Echo) I’ll I’ll be in at
eight.

```cpp
template<class T>
    requires requires(T t) {
        requires requires { t.requires_more(); };
    }
void meeting(T t) { t.requires_more(); }
```

Compiles. The outer requires-clause takes a
[requires-expression](https://eel.is/c++draft/expr.prim.req) containing a nested requirement
requiring another requires-expression to be true. I gave my attendee a `void requires_more()` that
prints `ok` and sent him to the meeting. Printed one `ok`. Pretty faithful simulation of an actual
meeting. Four managers come by to ask whether you’re capable of forming an opinion. You say yes.
“Good, that’s all we needed, we didn’t ask what it was.” When it’s your turn to speak you say “Okay”
and they start handing out the [boxed lunches](https://www.doordash.com/).

```cpp
struct Lunch {
    explicit(false) Lunch(int n) { std::cout << n; }
};

Lunch l = 10;
```

Prints 10. As I understand it, `explicit(false)` lets me
[explicitly](https://eel.is/c++draft/dcl.fct.spec) tell you this constructor is
[implicit](https://implicit.harvard.edu/implicit/). If you think that’s a fucking stupid way to put
it, delete the entire `explicit(false)`. You still get lunch. Slip and delete just the `(false)`, no
lunch. I’m a little concerned that even after this article some of you still won’t know how to go
about learning C++. Here’s the easiest way I’ve found. Make a file called _What the Punctuation
Looked Like Every Time I Didn’t Get to Eat_. Screenshot every incident in this article where
somebody didn’t get fed and stick it in there. Next time some guy comes around selling
[explicit](https://www.riaa.com/resources-learning/parental-advisory-label/) conversions or uniform
initialization, print him a copy and let him pick which of your coworkers he’d like to starve to
death today.

Next we need to record the results of that vote in the minutes. Somebody might tamper with the
results after the fact so I’ve made the minutes read-only.

```cpp
struct Minutes {
    mutable int votes = 0;
};

const Minutes m;
++m.votes;
```

Works fine. The [minutes](https://eel.is/c++draft/dcl.stc) are read-only. The vote count is
editable. I trust the use case for `mutable` is clear to everybody, saves me having to do the
dumbass cache hit counter example. Only trouble is that `++` sticks out like a sore thumb. Some guy
in the back row’s gonna get a picture on his phone and throw it in the group chat, “Hey, look,
they’re adding votes for themselves.” What do we do about that?

```cpp
%:include <iostream>

int main() <%
    int x = 3;
    x and_eq 1;
    x or_eq 4;
    x xor_eq 2;
    if (not (x not_eq 7)) std::cout << x;
%>
```

Prints 7. That’s a complete C++ source file. GCC, `-std=c++20 -pedantic-errors`. I didn’t crop out
thirty-some `#define`s at the top and I didn’t accidentally paste in a JSP file starting with
`%:include`. `and_eq`, `or_eq` and `xor_eq` are `&=`, `|=` and `^=` respectively. `not_eq` is `!=`.
Put a `not` in front and if the vote count is not not equal to 7, print it. For the percent sign,
colon and assorted angle brackets I refer you to the standard’s collection of
[alternative tokens](https://eel.is/c++draft/lex.digraph). I used to be pretty pissed off about all
the different spellings you guys keep around in C++, particularly taking an operator you had down to
two characters, `!=`, and stretching it back out to `not_eq` like you’re trying to power the
building off the keyboard. Then I realized I’d just turned three votes against into seven votes
against and my coworker had downloaded the entire source file and spent ten minutes hitting Ctrl+F
looking for a single plus sign.

[Look again](https://www.warbyparker.com/), asshole. Where did I add anything?

## Fuck it, delete it

All this has left me [deeply](https://en.wikipedia.org/wiki/Mariana_Trench) depressed. I don’t want
this standard on my [hard drive](https://www.westerndigital.com/) anymore. The AI guys have made
storage expensive enough as it is. While I’ve still got the upper body strength I’m going to
[move](https://www.uhaul.com/) all 2,104 pages of the goddamn thing.

```cpp
struct Paper {
    Paper() = default;
    Paper(const Paper&) { std::cout << "copy\n"; }
    Paper(Paper&&) { std::cout << "move\n"; }
};

const Paper a;
Paper b = std::move(a);
```

Prints `copy`. [`std::move`](https://eel.is/c++draft/forward) gives me a `const Paper&&`, `Paper&&`
can’t bind to that, so we take the copy constructor. Fantastic. Now I have two piles of shit.
Imagine I call a moving company to move my
[fridge](https://www.walmart.com/ip/Galanz-4-6-Cu-ft-Two-Door-Mini-Refrigerator-with-Freezer-Stainless-Steel-New-Width-19-13/448801983).
Guy walks in, sees a DO NOT MOVE sticker on the fridge, manufactures an identical refrigerator from
scratch in the kitchen next door and hands me the bill. I call customer service. “Sir, the driver
did perform a move. I’m looking at the proof of move he uploaded right here.” I say open your
fucking eyes and tell me how many of these two kitchens have refrigerators in them. “One moment,
I’ll transfer you to our [copy](https://www.xerox.com/) department.”

Fuck it, delete it.

```cpp
std::vector<std::string> files{"C++.pdf"};
auto end = std::remove(files.begin(), files.end(), "C++.pdf");
std::cout << end - files.begin() << ' ' << files.size();
```

Prints `0 1`. After [removal](https://timsong-cpp.github.io/cppwp/n4950/alg.remove) there are zero
elements in the resulting range and one element in the container. Obviously all you gave it was two
iterators, how the hell’s it supposed to shrink your container? You still have to
[ `erase`](https://www.staedtler.com/intl/en/products/pencils-and-accessories/erasers/) it yourself,
or as of C++20 you can just call
[ `std::erase`](https://en.cppreference.com/cpp/container/vector/erase2). You know how low my
expectations are at this point? I was actually pretty happy when I saw the 0. At least it knew which
one I wanted gone.

Then I made an empty file on disk called `C++.pdf`. Obviously I’m not dumb enough to have actually
paid you 227 Swiss francs.

```cpp
std::remove("C++.pdf");
```

File’s gone. I thought well, shit, the International Electrotechnical Commission finally did
something right. Clicked through to the definition. The one function that did what I fucking asked
it to do is from [C](https://en.cppreference.com/cpp/io/c/remove).

## What I expect from C++

I know exactly what somebody’s gonna say. “Oh come on, you’re reading all these names as literally
as you possibly can. Who the hell reads ‘destructor’ and thinks
[hit man](https://en.wikipedia.org/wiki/Hitman_%28franchise%29)? Who calls a weak pointer
[weak-minded](https://icd.who.int/browse/2026-01/mms/en#605267007)? `move` is just a
[cast](https://developers.google.com/cast). You didn’t do anything with the return value of
`remove`. You can’t even tell the difference between an empty `optional` and an `optional`
containing false. How do you suck this much at C++ and still have the balls to talk shit about other
people’s work?” Obviously I can tell the difference. Who do you think typed the last several
thousand words, my [cat](https://www.cat.com/) with his ass?

The stupidest fucking thing about C++ is how easy it is to
[clean up after it](https://www.swiffer.com/). Pick any one line of code out of this article. I can
sit here and defend it for half an hour. I can probably even find you a ten-year-old paper
documenting the time somebody proposed doing something even stupider and these guys heroically voted
it down. All you have to do at any given meeting is take a bite of this meeting’s shit and a bite of
last meeting’s shit, pick the one that tastes a little better, put it in the standard and go home. I
open a blank [C](https://isocpp.org/)[++](https://www.paramountplus.com/) source file and I have to
eat every fucking winner since the tournament started.

Write me a thousand examples of legitimate uses for the aliasing constructor of `shared_ptr`. I’ll
go through and upvote every one of them. Now cover up the first line of each of those little Kinko’s
examples and tell me where the fuck I’m sleeping tonight after `auto b = a;`. “Well, that depends on
what’s on the first line.” I know. I looked. Your coworker put `auto`.

Take the boxed lunches. Say I maintain a library a few hundred people use. If I ship a release that
deletes a constructor you depended on, go ahead and yell at me. I change a function name without
telling you, yell at me. I _add_ an [overload](https://en.wikipedia.org/wiki/Oversize_load). The old
function’s still there. Your old program compiles,
[links](https://www.nintendo.com/us/amiibo/detail/link-rider-amiibo-the-legend-of-zelda-series/),
starts up fine. The customer starves to death. I post online asking what the hell I’m supposed to do
about this and sure as shit somebody’s gonna send me a link explaining that the behavior is
perfectly standards-compliant. Does any part of you feel even a little bit embarrassed watching some
asshole hold up a copy of a standard to explain why my coworkers didn’t get lunch? Say I walk into
the kitchen at a restaurant and take a shit in each of your ten bowls. You start yelling at me, I
pull a little book called _Shitting in People’s Food_ out of my pocket, flip to page 109 and go “I’m
sorry, it specifically says here I can do that.” You turn it over to look at the cover. Editor in
chief, me.

I know it complies with the standard. This whole fucking article is about the guys who wrote the
standard.

I was going to finish with a couple of things I expect from C++, but I looked it up and you fuckers
have already put my expectations in the standard library.
[Standard expected](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html). As of
C++23 it comes with a complimentary standard [unexpected](https://www.aflac.com/).

```cpp
std::expected<int, int> a = 1;
std::expected<int, int> b = std::unexpected(1);
std::expected<int, int> c{std::unexpect, 1};
```

First line I get a 1, as expected. Second line I unexpectedly get a 1. Third line I unexpect a 1.
The last two are errors. Error code 1. Ask `a.value()`, `b.error()` and `c.error()` and all three
answer in unison, 1. Hang on, wasn’t `std::unexpected` a fucking function? How long was I asleep for
it to turn into a class template? It was. The old function that dealt with violations of dynamic
exception specifications was deprecated in C++11 and removed in
[C++17](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2016/p0003r4.html). I scrolled down the
`expected` paper a little further and got to section 3.36.

[![3.36. Zombie name](/images/posts/how-wg21-poop/dead.png){width="680"}](/images/posts/how-wg21-poop/dead.png)

> [Zombie](https://store.steampowered.com/app/3590/Plants_vs_Zombies_GOTY_Edition/)
> [name](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html#%F0%9F%A7%9F%E2%80%8D%E2%99%82%EF%B8%8F)

As a general rule I’d advise against giving a newborn the exact same name as a relative who’s only
been dead a few years, particularly if they’re both going into error handling. Turns out this came
up on the April 6, 2021 conference call. Go read their reasoning if you’ve got a minute. Made me
feel pretty small-minded. Basically they figured code that was still using the old thing probably
wasn’t going to be making the jump to C++23.

Oh, so you guys fucking know.

When `std::unexpected`, the thing you put an error in, first got voted in back in February 2022, if
you wanted the error back out you had to ask for its `value()`. Put that very same error in a
`std::expected` and you had to ask for its `error()`. They wrote a whole other paper,
[P2549R1](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p2549r1.html), and managed to get
it changed before it hit our plates. There’s a section heading in that paper that I think really
comes from the heart.

> But we are already badly inconsistent!

I was going to put that at the very top of this article. Then I found out ISO/IEC JTC1/SC22/WG21 had
already put everything I expect from them into words, right down to the last letter, in
[section 3.28](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html#void)
explaining `std::expected<void, E>`.

> nothing is expected, but an error could occur

I expect absolutely nothing from you guys and you still manage to fuck it up.

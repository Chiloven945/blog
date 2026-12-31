---
title: WG21，你们他妈能不能把脚从键盘上拿下来
description: 给一个 1 写了 806400 种写法，编译器屁都没放。我坐直了按了一下等号，八个同事的午饭没了。
date: 2026-12-31
subtype: essay
status: published
tags:
    - C++
    - WG21
    - AIGC
    - 吐槽
license: cc0-1.0
statement: |-
    本文使用 ChatGPT-6.3-Astra 生成并人工校对修改，并使用了 [pashippercode/README.MaDe](https://github.com/pashippercode/README.MaDe) 提供的 Skill 与对 cubk 的文章进行了参考。
    浏览文章时如有不适，您可以随时退出。请勿认真对待此文章。
    本文未经过 cubk 本人授权，仅为对其文章语言风格的拙劣模仿，不构成对其本人任何意义上的嘲讽。
    对于本文所引用到的图片与资源，其著作权属于对应版权拥有者，不受本文章的许可证授权影响。
---

为了骂 [ISO/IEC JTC1/SC22/WG21](https://www.open-std.org/jtc1/sc22/wg21/)
天天往[操屁屁](https://zh.wikipedia.org/wiki/%E8%82%9B%E4%BA%A4)里拉屎，笔者特地上了一下国际标准化组织的官网，想看看拉屎有没有国际标准。还真有个管拉完以后怎么办的，叫
[ISO 30500:2025](https://www.iso.org/standard/87343.html)，售价
[227](https://zh.wikipedia.org/wiki/227%E4%BA%8B%E4%BB%B6)
[瑞士](https://zh.wikipedia.org/wiki/%E7%91%9E%E5%A3%AB%E8%BB%8D%E5%88%80)法郎，跟
[C艹 标准](https://www.iso.org/standard/83626.html)一分钱不差。点进去看了一眼，这个东西由一个
[Front](https://react.dev/)end 和一个
[Back](https://www.hegii.com/product/toilet/)end 组成，主要用来处理人拉出来的[屎](https://www.open-std.org/jtc1/sc22/wg21/)。我往下翻了半天都没敢确定我点进来的是不是个
[CPP](https://zh.wikipedia.org/wiki/%E5%8A%A0%E5%B7%9E%E5%B7%9E%E7%AB%8B%E7%90%86%E5%B7%A5%E5%A4%A7%E5%AD%B8%E6%B3%A2%E8%8E%AB%E7%B4%8D%E5%88%86%E6%A0%A1)
编译器，毕竟我这边也是前端吃屎后端出了一坨屎，直到人家告诉我前端是个[马桶](https://www.toto.com/en/washlet/)，这就很明显了，我家马桶用了这么多年没出现过哪一次我往里面拉了一坨屎他反过来问我你这个屎是一个[左](https://zh.wikipedia.org/wiki/%E5%B7%A6%E6%B4%BE)值还是一个[右值](https://www.caq.org.cn/)，更没有出现过我给[冲](https://zh.wikipedia.org/wiki/%E8%87%AA%E6%85%B0)水按钮按下去他给我列出来
[384](https://newsletter.semianalysis.com/p/huawei-ai-cloudmatrix-384-chinas-answer-to-nvidia-gb200-nvl72)
个候选马桶然后说你这坨屎跟这 384 个马桶的匹配程度都差不多我不知道该往哪个马桶里冲的情况。

很显然人家在处理屎这方面比你们专业多了，连收集带[运输](https://www.sf-express.com/)带处理一共写了
[10](https://zh.wikipedia.org/wiki/%E7%94%B7%E5%90%8C%E6%80%A7%E6%88%80%E8%89%B2%E6%83%85%E7%89%87)[9](https://www.moutai.com.cn/)
页，你们他妈光拉就拉了 [2104](https://zh.wikipedia.org/wiki/NGC_2104)
页。这还是你们知道自己这坨屎最后要拉成什么逼样的情况下写的，我建议 ISO 给这两个东西[捆绑](https://www.2345.com/)销售一下，毕竟你能指望一个人通读完 2104 页塞嘉嘉标准以后自己还知道怎么处理这个东西吗。笔者现在甚至有点好奇你们那个提交提案的系统的按钮上写的是 Submit 还是[冲水](https://www.toto.com.cn/)。

笔者一直有一个疑问，[ISO](https://www.microsoft.com/zh-cn/software-download/windows11)/IEC
[JTC](https://www.jtc.gov.sg/)1/[SC2](https://starcraft2.blizzard.com/zh-tw/)2/[WG](https://wargaming.com/)[21](https://zh.wikipedia.org/wiki/%E4%BA%8C%E5%8D%81%E4%B8%80%E7%82%B9)
这么长一个逼名字到底是什么意思，趁着写这篇文章我也去查了一下，大概就是国际标准化组织和国际电工委员会第一联合技术委员会[第二十二分技术委员会](https://www.iso.org/committee/45202.html)第二十一工作组。我最开始以为写个 C++ 需要这么多电工是因为 C操。！能亲自管理内存，可能有一部分内存是需要他们拿电烙铁焊上去的，后来笔者想了一下应该是现在新出的键盘大部分支持热插拔，他们一边[开会](https://zh.wikipedia.org/wiki/%E7%BE%A4%E4%BA%A4)一边拿脚写标准容易给[轴](https://www.cherrymx.de/en)[踹飞了](https://www.thecfa.cn/)，得有个人会修。

## 拿脚写能不能过编译

```cpp
inline static thread_local constinit const unsigned long long int shit = 1;
```

这是笔者用手写的。

```cpp
long thread_local int inline const long static unsigned constinit shit = 1;
```

这是笔者的[左脚](https://en.wikipedia.org/wiki/My_Left_Foot)写的。我本来觉得
[`long long`](https://www.quanzhou.gov.cn/zfb/xxgk/bmgg/jtcx/202312/t20231227_2986135.htm)
怎么说也得是个连体婴吧，没想到给他俩中间塞进去一个 `thread_local`、一整个
[`int`](https://www.inter.it/)、一个 [`inline`](https://en.wikipedia.org/wiki/Inline_hockey) 和一个
`const`，哥俩隔着他妈半本书还能认亲。我本来想给这两行代码截个图往群里一发说你看 丸睾21 用脚写的东西用脚写还真能过编译，然后仔细想了一下人都是有两只脚的，万一我左脚是个很牛逼的[程序员](https://en.wikipedia.org/wiki/Large_language_model)呢，我给人家[十几年](https://arxiv.org/abs/1706.03762)的编程生涯压缩成一句拿脚写的属实是有点不尊重人。

为了防止出现笔者的[左脚](https://pcsensor.cn/product/pcsensor-universal-custom-usb-three-pedal-switch-game-programming-picture-capture-can-replace-any-key-of-the-keyboard-and-mouse/)比较有编程天赋这种偶然情况，我请来了一条[蒙提](https://www.montypython.com/)[蟒蛇](https://www.python.org/)给前面九个单词全排列了一下，两个
`long` 长得一模一样，所以阶乘完了得除以 `2!`，再给 `int`
这个可以省略的玩意踹出去重排一次，然后分别给屁股后面接上 `= 1`、`(1)`、`{1}` 和
`= {1}`。为了防止重定义每坨屎单独分配一个命名[空间](https://qzone.qq.com/)，分批喂给
[GNU](https://zh.wikipedia.org/wiki/%E8%A7%92%E9%A6%AC) [编译器大合集](https://gcc.gnu.org/)
16.2.1，开了 `-std=c++23 -pedantic-errors -fsyntax-only`，其中 `-pedantic-errors`
是让编译器尽量[迂腐](https://zh.wikisource.org/wiki/%E5%AD%94%E4%B9%99%E5%B7%B1)一点。

```text
PASS 806400
```

$$
\small \left(\underbrace{\frac{9!}{2!}}_{\rule{0pt}{0.95em}\text{include int}} + \underbrace{\frac{8!}{2!}}_{\rule{0pt}{0.95em}\text{no int}}\right) \times 4 = 806\,400
$$

八十万六千四百种写法。全过了。你现在开始一秒钟换一种写法，连续拉[九天](https://store.steampowered.com/app/1809540/Nine_Sols/)九夜再上[八个小时](https://www.un.org/zh/documents/treaty/ICRC-1949)的班，终于给这个 1 写完了。

::wg21-permutations

::

然后我发现我还是太[保守](https://www.conservatives.com/)了，因为我假设这九个单词只有里面的 `int`
可以省略，实际上屁股后面那个 1 还可以是
`01`、`0x1`、`0b1`、`1u`、`1ULL`，由于笔者不打算把我的电脑[捐献](https://www.codac.org.cn/)给国际电工委员会，剩下的懒得跑了。至于为什么写了
`constinit` 还要写 `const`，因为你在全局写个 `constinit int shit = 0;`，进了 `main` 照样能给它 `++`
到 1。这个[常量初始化](https://timsong-cpp.github.io/cppwp/n4950/dcl.constinit)只管[投](https://www.wjx.cn/Help/Help.aspx?helpid=173)[胎](https://www.michelin.com.cn/auto/product/detail/pattern-series/index.html)，生下来以后管你去死。我比较好奇的是当初讨论这个东西名字的时候有没有人发现给
`const` 和 `init` 这俩词粘一块并不能节省多少墨水，因为你他妈粘完了还得给 `const`
撕一份下来往旁边再贴一次。

说实话笔者还挺喜欢[随便排](https://timsong-cpp.github.io/cppwp/n4950/dcl.type.simple#4)的，我看到两个
`long` 离婚了都知道你要写个
`long long`，编译器凭什么不知道。令我比较蒙古的是刚才我脚丫子在键盘上都蹬出[火星](https://www.cnsa.gov.cn/n6758824/n6759009/n6760412/c6840460/content.html)子了屁事没有，现在我坐直了，拿右手食指规规矩矩按一下等号。

```cpp
auto a{1};
auto b = {1};
```

一个 `int`，一个 [`std::initializer_list<int>`](https://eel.is/c++draft/dcl.type.auto.deduct#3)。

## 统一初始化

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

我觉得出这道找规律的题的人应该去[坐牢](https://zh.wikipedia.org/wiki/%E5%90%B3%E4%BA%A6%E5%87%A1)。前七个全是值为 1 的
`int`，第八个我就算给草稿纸算着火了也他妈推不出来。我在[键盘](https://www.logitech.com/zh-cn/products/keyboards.html)上随便蹬了八十多万脚编译器都知道我想要一个 1，我给两只手洗干净坐在这里照着你教我的方法给 1 写了八遍，最后这个 1 突然他妈有了一个
`begin()` 和一个 `end()`。笔者本来想在这里阴阳怪气一下校服初始化，后来我翻了一下 2013 年的
[N3681](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2013/n3681.html)，发现人家自己已经写完了。

> we want to teach people to use uniform initialization, but we need to specifically tell
> programmers to avoid braces with auto.
>
> 我们想教大家使用统一初始化，但是我们得特意告诉程序员，使用 auto 的时候别用花括号。

这个 `avoid braces with auto`
笔者翻译了一下叫做开[汽车](https://www.autohome.com.cn/)的时候别戴[牙套](https://www.invisalign.com.cn/)，说实话这条建议可能会比上面那条好记一点，毕竟汽车跟牙套这两个东西按理来讲八竿子打不着，我看到这个东西会稍微思考一下我他妈开车怎么就不能戴牙套了。然后我又翻了一下
[N3922](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2014/n3922.html)，想看看这两个弱智东西在修改之前分别推导出什么。

[![N3922 改动的两条推导规则](/images/posts/how-wg21-poop/clause.png){width="510"}](/images/posts/how-wg21-poop/clause.png)

> [绿色的是改完以后的](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2014/n3922.html)

改之前他俩都是列表。我操，原来是[统一](https://www.uni-president.com.cn/products-tongyimian.asp)的。我之前一直觉得这帮傻逼是想弄个统一初始化，一不小心没弄统一，搞了半天人家动手之前我这两个东西是统一的，后来专门有人写了篇论文来给他们拆散了。我建议各位还在拿 C操。！当饭吃的看见他们哪天又要统一什么东西的时候赶紧去翻一下自己家里还有没有米。

可能有的操屁屁爱好者看到这已经急眼了，你他妈写个整数也要自动[推](https://zh.wikipedia.org/wiki/%E6%8E%A8%E9%80%81%E6%8A%80%E6%9C%AF)[导](https://zh.wikipedia.org/wiki/%E5%AF%BC%E6%95%B0)，给类型写明白能给你手指头磨秃噜皮吗。我觉得他说的有道理，我们写明白点。

```cpp
std::vector<int> a(10, 20);
std::vector<int> b{10, 20};
```

上面十个 20，下面一个 10 一个 20。你给饭店打电话说来十份二十块钱的[盒](https://zh.wikipedia.org/wiki/%E4%BA%BA%E8%82%89%E6%90%9C%E7%B4%A2)饭，[老板](https://www.robam.com/)说行，你挂了电话不放心又给他发了条[微信](https://zh.wikipedia.org/wiki/%E5%BC%B5%E5%B0%8F%E9%BE%8D)，他给你送过来一份十块的一份二十的。剩下八个人吃什么，吃你妈的[重载](https://www.nra.gov.cn/tlfc/tpsy/202411/t20241104_347167.shtml)[决议](https://eel.is/c++draft/over.match.list)吗。我他妈算是知道为什么上学的时候数学老师一再强调要给[单位](https://www.bipm.org/en/measurement-units)带上了，我以前以为他担心我最后答出来小明从他家走到学校一共用了 15 千米，很显然他担心的是哪天我去写 C++ 没给这俩
`int` 分别套个 `struct 份` 和 `struct 元` 给小明饿死了。

[![戴头盔的美团袋鼠](/images/posts/how-wg21-poop/delivery.jpg){width="220"}](/images/posts/how-wg21-poop/delivery.jpg)

> [您的骑手已接单，正在为您决议午饭](https://p0.ssl.qhimgs1.com/t0415e96492ed0d8b8e.jpg)

我觉得这个事情最恶心的地方在于我可以今天给你写一个班级，只有一个收两个 `int`
的构造函数，你在自己的项目里高高兴兴 `Lunch{10, 20}`
吃了三年盒饭，然后有一天有个傻子给我提了个[拉取请求](https://github.com/pulls)，说能不能支持一下初始化器列表，我看了眼这个
[PR](https://www.adobe.com/cn/products/premiere.html)
就加了一个构造函数，原来那个构造函数我连他妈空格都没动，我就给他合了。然后你升级了一下依赖。恭喜你，[雷霆](https://www.leiting.com/)更新，八个同事的午饭给我更新没了。我连给你们八个人赔礼道歉的机会都没有，因为我拉了个全新项目试了一下，`Lunch(10, 20)`
还是能买十份盒饭，我甚至可以截个图回复你的发布说你看我这里是好的然后非常傻逼地给你关掉。嫌我在这放屁的可以自己编译一下这个极其简陋的盒饭[库](https://www.nlc.cn/)™，两个版本只差下面那个构造函数。

```cpp
struct Lunch {
    Lunch(int n, int price) { std::cout << n * price; }
    Lunch(std::initializer_list<int> xs) { std::cout << xs.size(); }
};
```

调用方完全不动，原来打印 200，加完打印 2，[GCC](https://zh.wikipedia.org/wiki/%E6%B5%B7%E6%B9%BE%E9%98%BF%E6%8B%89%E4%BC%AF%E5%9B%BD%E5%AE%B6%E5%90%88%E4%BD%9C%E5%A7%94%E5%91%98%E4%BC%9A)
没有任何意见。写到这我发现我自己也他妈是个傻逼，一个打印总价一个打印份数，这能一样吗。遂给第二个换成
`std::accumulate(xs.begin(), xs.end(), 0)`，每份多少钱加起来，大家都算钱。现在打印 30。谢谢，省了 170。我操，我在这用强类型语言写了个防止自己算错账的程序，最后还得靠外卖小哥他妈有[小学二年级](https://space.bilibili.com/254463269)的文化水平，掂一下觉得不对，十个人的饭怎么单手就能给他提起来了。

### 那我他妈不初始化了

```cpp
int x;
int y [[indeterminate]];
```

建议各位欣赏一下
[C艹26 草案自己举的例子](https://eel.is/c++draft/dcl.attr.indet#3)，这俩是函数里的普通局部变量，分别在赋值前拿去给一个收
`int` 的函数传参，前者是 erroneous behavior，后者是 undefined
behavior。我为了不把这两个东西弄混专门去学了一下英语，前一个是错误行为，后一个是[未定义](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/undefined)行为。如果我要从错误行为升级到未定义行为，只需要在变量屁股后面非常确定地写上一个[不确定](https://en.wikipedia.org/wiki/P_versus_NP_problem)。搁以前一个傻逼在项目里忘记初始化变量出了问题你能在代码评审里骂他，现在你给这个地方圈出来问他你怎么没初始化，他说我初始化了很显然我给他初始化成不初始化了，你再仔细看一眼确实还他妈敲了十几个字母，工作量比我直接给他写个 0 大多了。连他妈不初始化你们都要再发明一种写法。

## static 是你妈个什么东西

```cpp
int a;

static thread_local auto shit = [] static {
    thread_local int n;
    return ++n;
};
```

笔者出一道非常傻逼的吹泡泡面试题，以上代码放在全局作用域，算[上隐](https://zh.wikipedia.org/wiki/%E7%94%B2%E5%9F%BA%E8%8B%AF%E4%B8%99%E8%83%BA)含的有几个
[`static`](https://zh.wikipedia.org/wiki/%E9%9D%99%E7%94%B5)，有几个变量具有静态存储期。我建议各位拿这个东西出去面试别人的时候一定记得给答案印在纸背面，省得对面说了第三个以后你低下头去数发现只有俩，笑嘻嘻地给人家简历扔了，回头你自己打开标准看了一眼发现该滚[蛋](https://zh.wikipedia.org/wiki/%E7%9D%BE%E4%B8%B8)的是你。答案是三个，一个，具有静态存储期的是没写
`static` 的那个。

第一个 `static` 给 `shit`
的名字搞了个[内部链接](https://timsong-cpp.github.io/cppwp/n4950/basic.link#3)，第二个 `static`
给这个 [Lambda](https://aws.amazon.com/cn/lambda/) 的
[`operator()`](https://timsong-cpp.github.io/cppwp/n4950/expr.prim.lambda.closure#5)
搞成了静态成员函数。第三个呢，第三个我没写，丸睾21 看我拉屎拉得太辛苦，规定在块作用域里这么写
`thread_local` 就给我[自动拉一个](https://timsong-cpp.github.io/cppwp/n4950/dcl.stc#3)。`shit` 和
`n` 都是线程存储期。主线程拉[两次](https://twice.jype.com/)，开个新线程再拉一次，实测输出
`1 2 1`。你跟我说这个词到底是拿来干什么的，我在代码里搜一下 `static`
想给用到静态存储期的几个变量挑出来看看，你给我高亮了俩不相干的东西，唯一一个该亮的 `a`
在上面跟他妈死了一样一点反应都没有。

很显然这时候就会有人告诉我啊你这个傻逼，磁盘片要兼容 C 啊，这么多年的历史包袱你让 丸睾21 怎么办啊。你家 C 语言哪年加的
[Lambda](https://www.isas.jaxa.jp/e/enterp/rockets/vehicles/l-4s/index.shtml)，你给我找出来。这个
`[] static` 是他妈 [C++23](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p1169r4.html)
新鲜拉的，端上来的时候我甚至能看见上面飘的[蒸汽](https://store.steampowered.com/?l=schinese)。你在一个函数里写个
`static auto a = [] {};` 静态的是装这个 [Lambda](https://www.half-life.com/en/halflife2)
的变量，挪一下写成 `auto b = [] static {};`
静态的是那个小括号[运营商](https://www.10086.cn/)，那么很显然我如果不愿意动脑子可以直接两头都给他糊上，`static auto c = [] static {};`，两个静态的中间还夹着一个[自动](https://www.autohome.com.cn/)，翻译过来静止自动静止，疑似这个语言是给驾校开发的。你他妈给这玩意接上三个踏板就是[科目二](https://m.jxedt.com/km2/)了，怪不得拿脚写这么方便。

```cpp
struct WG21 { static thread_local int shit; };
thread_local int WG21::shit;
```

同一个傻逼变量，`thread_local` 两处都得写，`static`
里面得写，[外面不许写](https://timsong-cpp.github.io/cppwp/n4950/class.static.general#2)。我不信邪，在外面又写了一遍，搞操操给我发来贺电。

```text
‘static’ may not be used when defining (as opposed to declaring) a static data member
```

> 在定义（而非声明）一个静态数据成员的时候，不得使用静态。

好的[。](https://www.circlek.hk/)有那么一瞬间笔者非常想给这个报错截个图发到[网](http://netease.com/)上，后来想了一下，底下肯定会有个傻逼告诉我静态成员的静态和静态存储期的静态是两回事，建议先去读一下[标准](https://zh.wikipedia.org/wiki/%E6%8E%92%E4%BE%BF)再来黑。我他妈花 227 瑞士法郎买本书就是来看看你怎么能给两个需要我区分的东西印成同一个单词的，你让我回去再读一遍，怎么了你这个便携式文档格式是个动图我第一遍看的时候他还没来得及变吗。遂读了一下标准，发现 C++26 给我提供了一种在编译的时候骂人的[方法](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/reflect/Method.html)。

```cpp
#include <meta>

struct WG21 { static thread_local int shit; };
thread_local int WG21::shit;

static_assert(std::meta::is_static_member(^^WG21::shit));
static_assert(!std::meta::has_static_storage_duration(^^WG21::shit));
static_assert(!std::meta::has_internal_linkage(^^WG21::shit));
```

给曹操 16.2.1，`-std=c++26 -freflection -pedantic-errors`，过了。感谢 丸睾21 给草坪派加入[反射](https://www.ikea.com/us/en/cat/mirrors-20489/)，现在笔者终于可以写一条[静态断言](https://eel.is/c++draft/meta.reflection.queries)，断言我的静态成员没有静态存储期，顺便再静态地断言一下刚才那个内部链接也没有。我以前觉得假如有人看见
`static_assert`
这两个单词连在一起就以为这东西是拿来判断一个东西是不是静态的那这人多少有点[弱智](https://zh.wikipedia.org/wiki/%E4%BA%BA)。很显然人家在 C++11 的时候就已经在学 C++26 了。还有中间那个
`^^` 是真的，我没在冲你乐。

### 我写个公厕试试

既然已经写了这么多
`static`，很显然我现在应该已经可以[独立自主](https://www.archives.gov/founding-docs/declaration-transcript)地开发一个静态计数器了。各位可以跟我一起新建一个
`counter.h`。

```cpp
static inline int visits = 0;
struct WC {
    static inline int visits = 0;
};
```

`a.cpp` 和 `b.cpp` 分别包含这个[头](https://zh.wikipedia.org/wiki/%E9%BE%9F%E5%A4%B4)文件，一个写个
`void a()`，一个写个 `void b()`，函数里面都只有同一行代码。

```cpp
std::cout << ++visits << ' ' << ++WC::visits << '\n';
```

笔者本来打算跟各位演示一下要是一个人趁我不注意把这个头文件包含两次会发生什么，后来发现我连包含两次都他妈不用，我让这两个文件一人老老实实包含一次，然后在第三个文件里按顺序
`a(); b(); a(); b();`，编译，链接，运行。

```text
1 1
1 2
2 3
2 4
```

左边记录了每个文件分别上了几次厕所，右边记录了这个[厕所](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026)一共被上了几次。我盯着这个输出看了半天，你现在让一个刚学 C++ 的人猜一下为什么这两行
`static inline int visits = 0;` 里面那个缩进了四个空格的比上面那个多拉了两次屎。上面这个 `static`
生怕别人看见我上厕所，给每个翻译单元盖了个单间，下面那个 `static` 一进 `WC`
就迫不及待给我裤子扒了，整个程序[共用一个](https://timsong-cpp.github.io/cppwp/n4950/dcl.inline#6)。你要给外面的私厕改成公厕只需要给
`static` 删了，你他妈顺手也给里面那个删了试试，报错，非静态数据成员不能这么
`inline`。我操。？我给他从里面挪到了外面，结果需要我从外面给他删掉一个静态，他才能跟里面那个静态一样。

我原本以为这坨东西归历史遗留问题管，笔者应该体谅一下你们毕竟人家上世纪的程序真的有可能还在跑，你今天动一下说不定明天哪个银行的 ATM 往外吐两张纸钱。然后我去翻了一下历史，发现人家上世纪已经开始嫌这坨屎臭了。C++98 不建议再用
`static`
声明命名空间作用域的变量。[1999 年 9 月 8 日](https://cplusplus.github.io/CWG/issues/167.html)有人说既然变量都弃用了，函数也给他弃用了吧。[10 月 25 日](https://cplusplus.github.io/CWG/issues/174.html)又来了一个人，说我觉得这个事情不对，变量那个你们给我撤了。然后笔者点进去了一个叫做《[弃用的含义](https://cplusplus.github.io/CWG/issues/223.html)》的东西。

> there was no consensus on the meaning of deprecation.

两拨人吵了一下发现大家对弃用是什么意思没有达成共识。我建议各位给这个链接点进去看一眼，他妈的有个专门负责给全世界规定词是什么意思的组织在讨论要不要弃用一个词的时候发现组织内部对[弃用](https://www.oxfordlearnersdictionaries.com/definition/english/deprecation)这个词是什么意思有异议。[2010 年 11 月](https://cplusplus.github.io/CWG/issues/1012.html)他们投票给弃用
`static`
这件事情弃用了。上面那个研究弃用是什么意思的东西 2013 年 4 月才转成了缺陷报告。我突然很想知道当时记录会议纪要的人是怎么忍住没在这个地方敲一个
`^^` 的。

## 笔者在标准里交到了一些朋友

我本来还想接着往下翻翻静态[成员](https://www.samsclub.cn/)的访问控制，结果我在这个叫做[班级](https://www.classin.com/)的章节里看见了一个叫做[朋友](https://eel.is/c++draft/class.friend)的章节，点进去看了两眼发现这 227 瑞士法郎花得非常值，还赠送了一本教你为人处世的书。

[![Friendship is neither inherited nor transitive.](/images/posts/how-wg21-poop/friends.png){width="320"}](/images/posts/how-wg21-poop/friends.png)

> [友谊既不能继承，也不能传递](https://eel.is/c++draft/class.friend#9)

我觉得这句话写得相当好，很多家长都应该认真学习一下这句话，你和你[同](https://zh.wikipedia.org/wiki/%E7%94%B7%E5%90%8C%E6%80%A7%E6%88%80)事关系好不代表我和你同事家小孩就他妈能玩到一起去，每年过年两个人在一个屋里坐着玩四个小时手机，然后你回家路上还问我加没加他微信。不过我看了一下底下的例子发现这里的不能继承指的是我爸的[朋友](https://www.warnerbros.com/tv/friends)没有义务跟我做朋友。只能说我跟我爸的朋友确实没有什么共同话题，每年给他打一次招呼他就问我一次什么时候[高考](https://gaokao.neea.edu.cn/)，以至于我怀疑这人可能对我的[学历](https://www.chsi.com.cn/)有什么误解，认为我在一个[县](http://www.caoxian.gov.cn/)中复读了七八年。我又往上翻了一点，发现这个人除了关心我什么时候能考上大学以外可能还对我什么时候能死有一定的兴趣。

> destructors can be friends
>
> 破坏者也可以是朋友。

不知道这句话是谁写的，笔者决定试试在[微信](https://weixin.qq.com/)里交一个[隐藏的朋友](https://eel.is/c++draft/hidden.friends)。学过串匹配的应该都听说过一个非常好听的名字叫做[友元](https://www.zhenai.com/)，我一直以为翻译成这个逼样是因为翻译的人语文水平比较好，有缘千里来相会什么的。写完下面这几行我明白了，能不能找到你这个朋友确实得看缘分。

```cpp
namespace WeChat {
    struct A {
        friend void call(A) { std::cout << "ok"; }
    };
}
```

```cpp
WeChat::A me;
call(me);
```

打印了个 `ok`，打通了。这位朋友是我在 [We](https://www.wegame.com.cn/)[Chat](https://chatgpt.com/)
里交的，`call` 这个函数也确实是 `WeChat`
这个命名空间里的函数，接下来笔者将演示一下怎么样在微信里面拨打微信电话，我给 `call(me)` 前面加了个
`WeChat::`。

```text
error: ‘call’ is not a member of ‘WeChat’
```

我操，什么意味，微信说我这个微信好友没有微信。笔者又寻思有没有可能我给他设置成了仅[聊天](https://gemini.google.com/)，在 A 自己的[通讯录](https://zh.wikipedia.org/wiki/%E7%94%B7%E5%90%8C%E6%80%A7%E6%88%80)里找了一下，`WeChat::A::call(me)`，也没有。退回[桌面](https://en.wikipedia.org/wiki/Desktop_Window_Manager)直接拨
`call(me)`，`ok`。我想了得有三秒钟我觉得我可能是给这个人的手机号背下来了，为了证明我确实记住了我给他前面加了个[区号](https://www.itu.int/rec/T-REC-E.164/en)，好吧没加区号，光加了个放区号用的括号，`(call)(me)`。

```text
error: ‘call’ was not declared in this scope; did you mean ‘calloc’?
```

我想给朋友打个电话，GNU 问我是不是想[分配一块清零的内存](https://en.cppreference.com/c/memory/calloc)。我他妈在这编了半天我记不记得我朋友的电话号，有没有一种可能需要检查一下记忆力的是你。其实这个东西叫 Argument-Dependent
Lookup，依赖[实](https://www.zhangzidao.cn/)[参](https://zh.wikipedia.org/wiki/%E6%B5%B7%E5%8F%82%E7%BA%B2)的[查找](https://www.apple.com.cn/icloud/find-my/)，笔者给他简称为[看人下菜碟](https://eel.is/c++draft/basic.lookup.argdep#1)。有我在场编译器能顺着我的类型找到这位朋友，直接搜他的名字搜不到，给名字套个括号连看我一眼都懒得看了。

我实在无法理解哪怕你加一对括号有可能给我[唯一的朋友](https://www.zhenai.com/)弄丢，为什么各个教人写代码的傻逼教程还在建议大家拿不准的时候可以多加一对括号。我以前对这个建议的理解一直是加错了最多报个错，大不了我给他删了，然后我想起来能过编译。

```cpp
int x = 1;
decltype(auto) a = x;
decltype(auto) b = (x);
b = 2;
```

`a` 还是 1，`x`
变成了 2。建议各位以后往代码里加括号增强可读性的时候先征求一下[产权人](https://eel.is/c++draft/dcl.type.auto.deduct)的同意。说是增强可读性，读完发现
`b` 是个引用。我给 `x`
拍了张照片，在照片上给他画了两撇[胡子](https://en.wikipedia.org/wiki/Adolf_Hitler)，放下笔一看坐我对面那个人脸上长了两撇胡子。现在你跟我说这个事情不能怪你因为我拍的时候给快门按得有点重，我按下去以前取景框里那个叫不带括号的标识表达式，我按下去以后那个他妈得按左值推导，我都能给你背下来了，麻烦你给人家胡子擦了。

### 你跟我爸说去

既然有隐藏的朋友那么是不是也有私人的朋友，当然有，你可以在
[`private`](https://en.wikipedia.org/wiki/Private_%28rank%29) 下面交朋友，也可以在 `public`
下面交朋友，或者打开[保护](https://www.durex.com.cn/)交朋友。根据[第 8 段](https://eel.is/c++draft/class.friend#8)，效果完全一致。那么到底在 C++ 里怎么样才能不让别人访问我的隐私。

```cpp
struct B {
    virtual int f(int x = 1) { return 0; }
};

struct D : B {
private:
    int f(int x = 2) override { return x; }
};
```

笔者写了一个父亲一个儿子，父亲非常地大方给他一块钱他一分钱都不要直接返回 0，儿子不一样，儿子管你要两块钱，并且不对外[营业](https://en.wikipedia.org/wiki/Prostitution)。我本来拿着两块钱直接找他儿子
`d.f()`，GCC 说这是人家的隐私不允许我看，我就问了一句那我[能不能找他爹](https://zh.wikipedia.org/wiki/%E8%BF%91%E8%A6%AA%E6%80%A7%E4%BA%A4)，GCC 说行。

```cpp
D d;
B& b = d;
std::cout << b.f();
```

输出 1。这个事笔者真的越想越他妈好笑，GCC 跟我说我没资格知道人家收多少钱，转过身我问了一下他爹你们这里[多少钱一次](https://zh.wikipedia.org/wiki/%E6%80%A7%E4%BA%A4%E6%98%93)，他爹说一块，然后还是派他儿子出来收钱，儿子自己定的两块钱在这个[交](https://www.taylorswift.com/)易过程中唯一的作用可能是让我觉得我赚了一块。具体业务流程请参阅《对[虚拟](https://www.vocaloid.com/)[功能的访问](https://eel.is/c++draft/class.access.virt)》和《[默认](https://eel.is/c++draft/dcl.fct.default#13)[论点](https://www.zhihu.com/)》，在知道谁来上班以前就已经给工资谈好了。很显然多态非常适合用来做外包。

## 现代 C++ 会自动给猫去耳朵

笔者对[现代](https://www.hyundai.com.cn/)
C++ 有个非常不满意的地方就是有些代码我一眼扫过去长得跟他妈半页没解决的基特冲突一样，往右边拉一排
`>>>>>>>`，我对着这排大于号从左往右数到第五个的时候突然被人叫去吃饭了，回来还得重头数。后来发现这个事情 丸睾21 已经考虑到了，给我提供了一个少写尖括号的功能。

```cpp
struct Cat {};
Cat cat;
std::vector<Cat> a{cat};
std::vector b{cat};
```

两行代码效果一样，得益于 C++17 的[类模板实参推导](https://eel.is/c++draft/over.match.class.deduct)，第二只[猫](https://www.cat.com/zh_CN.html)两边的尖括号可以省略了。

[![没了尖耳朵的小猫](/images/posts/how-wg21-poop/cat.webp){width="236"}](/images/posts/how-wg21-poop/cat.webp)

> [被生活磨平了尖括号](https://ts1.mm.bing.net/th?id=OIP.y34fZc_yjg3G8JLKCNYTlwAAAA&pid=15.1)

说实话我觉得这个东西挺好的，毕竟 `Cat`
这个名字只有三个字母，如果我这个[猫](https://zh.wikipedia.org/zh-hans/%E8%B0%83%E5%88%B6%E8%A7%A3%E8%B0%83%E5%99%A8)叫做
`std::vector<std::pair<std::string, std::optional<unsigned long long>>>`，我少写一遍够我打完一把[扫雷](https://zh.wikipedia.org/wiki/%E6%89%AB%E9%9B%B7%E8%88%B0)了。那我要一个[装猫的箱子](https://zh.wikipedia.org/wiki/%E8%96%9B%E4%B8%81%E6%A0%BC%E8%B2%93)，我在里面放一只猫得到了一箱猫，我又要了一个箱子，给刚才那个箱子放进去。笔者原本打算这么一直套下去，看看我要套几个才能给编译器的模板实例化深度操飞了，为了防止我等下死机这篇文章没保存我决定先套三个试一下。

```cpp
std::vector a{cat};
std::vector b{a};
std::vector c{b};
```

我给 `std::is_same_v<decltype(a), decltype(c)>`
打出来看了一眼，1。很显然我已经成功地给这个程序的时间复杂度优化到了我电脑用烂了也套不上第二层，我往箱子里放一只猫给我装了一箱猫，我往箱子里放一箱猫他开始给我[复印](https://www.canon.com.cn/)箱子，想套一层得我自己亲手给那个刚给我省略掉的
`std::vector<std::vector<Cat>>`
再写回去。我想了下这个事情也好理解，你去[宜家](https://www.ikea.com/)买了一个[收纳箱](https://www.ikea.cn/cn/zh/p/samla-box-transparent-70180941/)，回家一量这个收纳箱大小正好合适，第二天你拿这个收纳箱去宜家说我要个这样的，人家当然卖给你一个一模一样的，不会卖给你一个能装下它的。问题是我昨天也是这么去的，我昨天手里抱的是只[猫](https://zh.wikipedia.org/zh-hans/%E8%B0%83%E5%88%B6%E8%A7%A3%E8%B0%83%E5%99%A8)，怎么没给我一只[猫](https://www.ikea.cn/cn/zh/p/lilleplutt-li-le-pu-lu-mao-rong-wan-ju-mao-hui-se-bai-se-80260452/)呢。

然后笔者打算测一下[无符号](https://www.docusign.com/)整数能不能装负数。

```cpp
std::uint32_t n = -1;
```

[![背手负鼠说我做事你不必放心](/images/posts/how-wg21-poop/possum.jpg){width="316"}](/images/posts/how-wg21-poop/possum.jpg)

> [不好意思](https://ts3.mm.bing.net/th?id=OIP.WoKles5NvTeVMuuqLBlyzAHaHW&pid=15.1)，贴成[负](https://zh.wikipedia.org/wiki/%E8%B4%9F%E6%95%B0)鼠了

结果是 4294967295，这个是我自己傻逼，跟 丸睾21 没什么关系。

## 智能指针的智能主要体现在哪里

我一直觉得[智能指针](https://www.garmin.com.cn/news/garmin/garmin-news-instinct-crossover-amoled/)这个翻译非常的炒作，毕竟就连现在随便一个[二手](https://www.goofish.com/)手机贩子卖一台 iPhone
6 都不好意思反复跟你强调这是一款智能手机，你们对一个指针的要求究竟低到了什么程度。而且这个名字有个非常大的问题，假如我今天把我手里这个东西叫做蠢逼[指针](https://zh.wikipedia.org/wiki/%E7%AE%AD%E5%8F%B7)，用户发现了我这个东西出了问题那人家最多骂一句确实蠢逼，用户发现智能指针出了问题就得坐在电脑前面考虑一下我们俩之间谁是蠢逼，考虑了半天他拿着代码上网去问，又会有十几个用过别的牌子的智能指针的人过来告诉他很显然是你。

笔者现在有一个非常傻逼的需求，我有个 `a`，我给他拷贝一下叫 `b`，然后给 `b`
指着的那个 42 改成 0，我想知道我回头看 `a`
能看见什么。考虑到这篇文章本身就不太聪明笔者决定先从[自动指针](https://en.cppreference.com/cpp/memory/auto_ptr)开始，给编译器往回拧到了 C++14。

```cpp
std::auto_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

编译器警告我说建议换成 `unique_ptr`，我说关你屁事我问你 `a`
是多少。然后我就有点蒙古，我以为这个问题的答案无非是 42 或者 0，结果
`a.get() == nullptr`。这就相当于我拿着我家[房产证](https://www.mohurd.gov.cn/)去楼下[复印](https://www.xerox.com/)店去复印，老板在那跟我讲小伙子你这个本子太老了建议你去换个新本，我说没事你给我印我赶时间，花五毛钱印完上楼钥匙插不进去了，我在门口砸了半天门，复印店老板穿着我的睡衣从我家[沙发](https://www.ikea.com/us/en/cat/sofas-fu003/)上爬起来给我开的门。

最令我蒙古的是我去翻了一下这个[智能](https://www.intel.cn/content/www/cn/zh/homepage.html)指针的拷贝构造，人家连参数都不敢收个
`const auto_ptr&`，因为他得给你原来那个指针里面的东西掏出来拎走。你他妈是怎么好意思在这个地方写个等号的，按这个设计思路我去银行复印一下身份证是不是还得给我户口本上户主那栏改成[中国工商银行](https://www.icbc.com.cn/column/1438058313303867398.html)。C++11 给这个东西弃用了，C++17 给踢出了标准，遂听从编译器的建议换成[唯一指针](https://eel.is/c++draft/unique.ptr.general)，下面两行一个字没动。

```cpp
std::unique_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

```text
error: use of deleted function
```

非常好，复印店给[拆了](https://www.163.com/dy/article/LF7UMIBB05497CHS.html)。你得非常明确地写个
`auto b = std::move(a);`
表示啊我确实是吃饱了撑的我他妈从七楼走下来这趟就是为了给开复印店的送套[房](https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%B6%E5%8D%B0)，`a`
才会再空一次。这个我相当满意，我甚至觉得 C++11 这么多东西就这个最像个人写的，毕竟我手里要是有套房我他妈肯定希望给我房子过户的时候能多征求一下我的意见，虽然我刚说了我就想复印一下。我们试试[共享指针](https://eel.is/c++draft/util.smartptr.shared)。

```cpp
std::shared_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

这次 `a` 还在，`*a` 是 0，`a.use_count()`
是 2。老板给我开门了，说你怎么才回来，[物业](https://www.bilibili.com/video/BV1xrWEz6EcX/)刚来收钱我给交了，转我一半。我说你等一下我只给了你五毛钱你他妈凭什么觉得这套房子有你一半，我要是一气之下给
`a.reset()`
一调那他还得跟我说声谢谢，因为现在整套房都是他的了。笔者决定在我滚蛋之前再给房产证送去复印一下，这次我希望对方可以具备一点职业操。！守，别他妈我每去复印一次我户口本上就多个人。

```cpp
std::weak_ptr<int> w = a;
a.reset();
std::cout << w.expired();
b.reset();
std::cout << w.expired();
```

打印 `01`，我滚蛋的时候他没过期，老板也滚蛋了他才过期。`weak_ptr`
非常适合拿来当[房产中介](https://www.ke.com/)，天天拿着我的电话号给我打电话问你这套房子还在不在，房子总共几个人持有跟他一个[鸡巴](https://zh.wikipedia.org/wiki/%E9%98%B4%E8%8C%8E)关系没有。这个东西一般翻译成弱指针，我觉得既然你们给上面这几位翻译成智能指针，现在这个明确告诉你他比较弱，那他很显然应该叫[弱智](https://icd.who.int/browse10/2019/en#/F70)针。然后我才发现我一开始问的那个 42 呢，怎么讨论了一圈一个能给我打印 42 的都没有。

```cpp
std::indirect<int> a(42);
auto b = a;
*b = 0;
std::cout << *a << ' ' << *b;
```

`42 0`。感谢 C++26 的[标准间接](https://eel.is/c++draft/indirect)，这位是个按值拷贝的包装，跟上面那几位长得差不多，我给他递了张房产证，出来一看隔壁又他妈盖了一栋。笔者特意又往上翻了一下，这几坨代码从第二行开始长得一模一样，如果你们公司有个函数叫做
`getHouse()`，返回值用 `auto` 接了，点进去看返回类型发现也是 `auto`，再往里面点一层一个
`auto`，感谢你为我节省了拼写类型的时间，现在我需要沿着这条街[挨家挨户敲门](https://www.stats.gov.cn/sj/pcsj/rkpc/7rp/indexch.htm)问一下哪一户住的是我。

### 你们三位能不能对一下表

然后我就很好奇上面那个 `use_count()` 到底怎么数的。我给复印店老板撵出去，就剩下我自己。

```cpp
std::shared_ptr<int> p(new int(42));
```

请问这玩意内部那两个数，强引用计数和弱引用计数，现在分别是多少。笔者觉得这个东西有点[侮辱](https://zh.moegirl.org.cn/RNM%E9%80%80%E9%92%B1)人了，我就写了一行代码，一个共享指针，一个弱指针都没写，很显然是 1 和 0。我只跑了 GCC，另外两家懒得装了直接翻的源码，[GNU](https://github.com/gcc-mirror/gcc/blob/78d4ac73dd391005b895a6148cd9831e28e1208b/libstdc++-v3/include/bits/shared_ptr_base.h#L124-L129)
给这两个东西初始化成
`_M_use_count(1), _M_weak_count(1)`，[微软](https://github.com/microsoft/STL/blob/7581ffdf333eb8d85f5daf254687a0cc332f9336/stl/inc/memory#L1126-L1146)
给他初始化成 `_Uses = 1` 和 `_Weaks = 1`，我刚准备去看看
[LLVM](<https://zh.wikipedia.org/wiki/%E9%BE%99_(%E8%A5%BF%E6%96%B9)>) 的
[libc++](https://github.com/llvm/llvm-project/blob/5bca984817bd2a1d2ec35027d139f1048d361a61/libcxx/include/__memory/shared_count.h#L45-L87)
能不能给我争口气，点进去一看。

```text
0 0
```

我操，我写了一行代码给三家的答案全猜错了。前两家只要还有人持有这个东西就顺手给弱计数占个位置，等最后一位业主滚蛋了才把这个位置让出来，免得房子还在呢[控制](https://learn.microsoft.com/zh-cn/windows/win32/uxguide/winenv-ctrl-panels)块先给人拆了。LLVM 给两个数各少存了个 1，等你管他要
`use_count()`
的时候他再给你加回去，所以你从外面问这三位他仨口供出奇地一致，都是 1。令我实在有点绷不住的是我在这里面搜了个
`zero`。

```cpp
if (__libcpp_atomic_refcount_decrement(__shared_owners_) == -1) {
    __on_zero_shared();
    return true;
}
```

`-1`，`__on_zero_shared`。这个[逼](https://zh.wikipedia.org/wiki/%E9%98%B4%E9%81%93)函数名和这个[逼](https://zh.wikipedia.org/wiki/%E9%98%B4%E9%81%93)数字离得实在是太近了，我就算原本没打算给他俩翻译一下我的眼睛也会自动给我翻译成如果屋里的人数等于负一人就调用当屋里有零个人的时候™。很显然你们这个计数方法完全正确，我现在比较好奇你们面试的时候做不做小学数学题，一辆公交车上有零个人，到站下去一个人，问车上还有几个人，答没了，刚才下去那个是司机。

### 怎么证明我是我

写到这里笔者发现了一个逻辑[漏洞](https://www.cve.org/)，既然我可以给一个刚 `new` 出来的东西套一层
`shared_ptr` 那么我为什么不能给我自己套一层呢。很显然我给 `this` 直接塞给一个新的 `shared_ptr`
是个非常傻逼的行为，两个独立的控制块到时候一个人来拆一遍我家，所以 丸睾21 专门给我发明了
[`std::enable_shared_from_this`](https://eel.is/c++draft/util.smartptr.enab#7)，标准启用从这个共享。你要共享一个我你得先让我继承一个启用从我共享的我，我照着他文档写了一个我。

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

我在我自己的构造函数里尝试获取一个指向我自己的[共享](https://www.hello-inc.com/)指针，他给我扔出来一个[坏的弱智针](https://eel.is/c++draft/util.smartptr.shared.const#27)，我心想你骂谁呢我从头到尾明明都是要一个共享指针，你说你内部是用弱指针实现的，我他妈去吃个煎饼你做不出来你端个盘子过来告诉我鸡不下蛋。然后给我构造完了再问一次，我确实是我。这里我特地在出生的时候给自己留了一份
`weak_from_this()`
当[出生证明](https://zwfw.nhc.gov.cn/)，可惜得等外面那个共享指针认领完了我自己身上这份弱指针才有用，先前拷贝出去那个空的可不管你后来怎么了。导致现在我活得好好的，问我你过期了吗，我说没有，你找我出生证明，过期了。

### 查了一下工号

轮到出去[找工作](https://www.zhipin.com/)才发现上面学的这些东西还不一定能让你在同事的代码里认出来哪个是指针。我懒得为了写一篇骂 丸睾21 的文章给下面这几个玩意全编一遍，就翻了翻文档和源码。[增强](https://www.boost.org/doc/libs/latest/libs/smart_ptr/doc/html/smart_ptr.html)有个
`scoped_ptr`，这个属于房产证跟尸体一起火化的，你连搬走都不行，你得死这。你们家有一排人可以用
`scoped_array`，除此之外还有 `shared_ptr` 和
`weak_ptr`，不愿意单独弄个计数器你可以自己给加减引用的函数写了然后上个 `intrusive_ptr`
入侵一下被指的东西，还有个 `local_shared_ptr`
本地共享指针，同一条[线](https://www.singer.com/)上几个人凑一桌，这一桌子人对外算一个。很显然这个东西可以用来买团体票，虽然我觉得售票员不一定同意。

[虚幻](https://dev.epicgames.com/documentation/zh-cn/unreal-engine/smart-pointers-in-unreal-engine)的
`TSharedPtr` 可以空，`TSharedRef` 不许空。那我开发游戏，给游戏里一个 `UObject`
用一下你这个智能指针行吗。不行，出门左拐，[对象指针](https://dev.epicgames.com/documentation/en-us/unreal-engine/object-pointers-in-unreal-engine)，`TObjectPtr`、`TWeakObjectPtr`、`TStrongObjectPtr`。有个很好玩的事情，你在一个
`UObject` 里面用 `TStrongObjectPtr`
指一下自己，垃圾回收器就收不走你了。我在你这个游戏里当个垃圾还得注意一下我临死以前手往哪指，我建议下次你们做什么僵尸题材的游戏的时候别费劲写那一大坨复活逻辑了，给每人配一只手让他指着自己，[垃圾回收](https://www.wm.com/us/en/home)开着车来了看了一眼说不好意思这个东西还有人要，谁要，他自己要，然后开着车走了。

然后我打开了可爱™，也就是 [Qt](https://doc.qt.io/qt-6/qsharedpointer.html)，看到了
`QScopedPointer`、`QSharedPointer`、`QWeakPointer`，还有一个名字起得特别弱智的
[QPointer](https://doc.qt.io/qt-6/qpointer.html)。人家监视着一个
`QObject`，人死了他就给自己置空。我寻思能不能给这个功能提供给上面那个房产中介，我家房子都拆了两年了他还在给我打电话。

笔者原本看到这已经有点懒得喷了，直到我看见了 `QSharedDataPointer`
[文档](https://doc.qt.io/qt-6/qshareddatapointer.html#implicit-vs-explicit-sharing)里面举的例子，你们可以点进去看一眼免得觉得我在这放屁。人家写了一个员工类，工号 1001 的员工叫
[Albrecht Durer](https://www.nationalgallery.org.uk/artists/albrecht-durer)，给这个员工拷贝了一下，给其中一个改名叫
[Hans Holbein](https://www.nationalgallery.org.uk/artists/hans-holbein-the-younger)，然后公司里出现了两个名字不一样的 1001 号员工。文档也觉得不太合适，说你要是真想新招个人可以给他工号也改一下，你如果就想给这个人改个名，建议换成
`QExplicitlySharedDataPointer`，这么一来随便挑一个改名另外一个也跟着改了。我操这两个人都死了四百多年了还得让你们薅出来演示一下什么叫同工同号。前面那个叫做[隐式](https://www.xiachufang.com/)共享，使用了一个叫做
[COW](https://www.mengniu.com.cn/)
的技术，写的时候才给你复制一份，我顺手翻了一下他的[箭头](https://github.com/qt/qtbase/blob/2ad23cd72d5f122f88ce95792a4323d639c27d25/src/corelib/tools/qshareddata.h#L41-L52)。

```cpp
T *operator->() { detach(); return d.get(); }
```

我拿个非 `const` 的 `QSharedDataPointer`
跟别人共享着这份员工数据，什么也没想改我就想在调试的时候给他工号打出来看看，我写了个
`p->id`，他妈的光那个横杠大于号就已经给他 `detach()`
了，说是写时复制，我怀疑这个写指的是我在编辑器里写了个箭头。我他妈就问了一下你是不是 1001，你怎么还新招了个人。建议使用可爱开发的人事系统一律禁止在裁员的时候查看裁员名单，我怕你们公司划拉一上午人比早上的还多。

### 有房，但是不知道在哪

写到这想起来我最开始是想骂 丸睾21 的，怎么给两位德国画家从坟里刨出来了。我们接着看标准库这个死老冯
`shared_ptr`。我现在一套房子都不给他，两位都是空指针，我倒想看看你他妈还能给我空出来个什么花样。

```cpp
int* p = nullptr;
std::shared_ptr<int> a(nullptr);
std::shared_ptr<int> b(p);
```

笔者给甲乙两位智能指针各喂了一个空指针，乙的由于路途比较遥远，中间在一个叫做 `p`
的变量里倒了一趟[车](https://www.zhuanzhuan.com/)。`a == b` 为真，两位跟 `nullptr`
也都相等，问一下两位有几个人在用，`a.use_count()` 是 0，`b.use_count()`
是 1。很显然我有点以貌取人了，这东西确实具备一定的智能，他甚至知道我给他的这个空指针是[一手的](https://eel.is/c++draft/util.smartptr.shared.const#1)还是[二手的](https://eel.is/c++draft/util.smartptr.shared.const#7)。然后我往下翻了一下[标准原文](https://eel.is/c++draft/util.smartptr.shared.const#17)，笔者保证我接下来这句话一个字也没瞎编。

[![标准允许空的共享指针存储非空指针](/images/posts/how-wg21-poop/shared.png){width="630"}](/images/posts/how-wg21-poop/shared.png)

> [此构造函数允许创建一个空的共享指针实例，里面存着一个非空指针。](https://eel.is/c++draft/util.smartptr.shared.const#17)

我阅读了三遍以后觉得可能是笔者[英语水平](https://ielts.org/)有限，所以决定直接试试。

```cpp
int x = 42;
std::shared_ptr<int> a(std::shared_ptr<int>{}, &x);
std::shared_ptr<int> b(std::make_shared<int>(42), nullptr);
```

第一个我给他了一套房子的[地址](https://whatismyipaddress.com/)，房子是我的，没过户给他。第二个我真给他买了套房，没告诉他在哪。本来这两个东西我还想再给他俩各写一行
`if` 判断一下有没有房子，后来我发现这个 `if`
挺有意思，他既不管你有几套房子也不管你有几本房产证，他光管你知不知道一个门牌号。

```text
bool(a)    a.use_count()
1          0
bool(b)    b.use_count()
0          1
```

所以如果你在大街上看见一个共享指针躺在地上，问你能不能给他五块钱吃饭，你千万不要以为他真的一无所有。他有可能只是忘了自己[家住哪](https://www.anjuke.com/)了。不过 丸睾21 在这里做得非常[人性化](https://www.renaissance.com/)，考虑到乙一个人可能没办法解决这个问题，又给他安排了一个[弱智针](https://eel.is/c++draft/util.smartptr.weak.obs)。

```cpp
std::weak_ptr<int> w = b;
auto p = w.lock();
```

现在问一下弱智针，你过期了吗，`w.expired()`，没有。那你[锁](https://www.kaadas.com/)一下试试，锁完的
`p` 转成 `bool`
是 0，笔者以为是没[锁](https://zh.wikipedia.org/wiki/%E8%B2%9E%E6%93%8D%E5%B8%B6)上，一看
`p.use_count()`。2。我一开始看到这个 2 的时候下意识以为我他妈 `lock()`
调了两次，回头看完才想起来一个人找不到家的时候给他请了个开锁的，开锁的问你家在哪，他说我不知道啊我知道我还叫你来。只能说这个锁开的相当成功。现在有两个业主[找不着家](https://map.baidu.com/)了。

### 洗钱

很显然 `shared_ptr`
分开管理[存储的指针和所有权](https://eel.is/c++draft/util.smartptr.shared.obs)有他的用处，我甚至觉得拿着一个大对[象](<https://zh.wikipedia.org/wiki/%E8%B1%A1_(%E4%B8%AD%E5%9C%8B%E8%B1%A1%E6%A3%8B)>)的所有权给别人发他其中一个成员的地址是一个非常好用的功能。我不理解的是你写标准的时候能给这两个概念区分得这么清楚，轮到给我写文档了你管这个东西叫[空](https://doc.rust-lang.org/std/option/)的，轮到要我写
`if`
了，你又管这个东西叫[真](https://www.realme.com/cn/)的。我不喜欢 C++ 有一点就是我本来拿不准一个词是什么意思，我去查一下这个词的定义，查完了我小学学的那部分也拿不准了。

比如
[`std::launder`](https://eel.is/c++draft/ptr.launder)，标准[洗](https://www.haier.com/laundry/)[钱](https://www.pbc.gov.cn/)。实际上这个东西要求那儿已经有个符合条件的对象了，用来拿到指向这个对象的指针，不能拿着一块地直接给你洗出一[套](https://www.jissbon.com/)房来。我原本以为我拿洗钱这个翻译说事有点太低级了，后来笔者在
[P0593R2](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2018/p0593r2.html)
里搜了一下 launder。

> std::bless to change the type, followed by std::launder
>
> 使用标准祝福改变类型，随后进行标准洗钱。

我操，写 C++ 还得找个[牧师](https://hearthstone.blizzard.com/zh-tw/news/13154925)。各位先别急着打开[微软大战代码](https://code.visualstudio.com/)给自己的指针开[光](https://www.lighting.philips.com.cn/)，这个名字没进标准，考虑到它有可能是个宗教敏感功能，我赶紧又翻了一下这个提案的后续版本。

[![提案修订记录中的 bless 和 start_lifetime_as](/images/posts/how-wg21-poop/wash.png){width="650"}](/images/posts/how-wg21-poop/wash.png)

> [有类型参数的祝福被改名了](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2019/p0593r5.html)

叫 `std::start_lifetime_as<T>`，以 T 的身份开始一生。这他妈不还是投胎吗。

## 你们开会的时候互相之间能听到对方说话吗

```cpp
constexpr bool ask() {
    return std::is_constant_evaluated();
}
```

笔者觉得既然你们这帮人能在编译的时候给我判断我有没有朋友，那么问一个有关编译器自己的问题应该不会太难。请问我现在是不是在做常量求值。然后在
`main` 里问四遍。

```cpp
bool a = ask();
const bool b = ask();
const double c = ask();
static double d = ask();
```

输出 `0 1 0 1`。第一次他说没有，我担心他给口供改了，给口供设成只读的，口供变了。嫌 `bool`
太小给他换了一张大点的[纸](https://www.vinda.com/)，口供又变了。最后我给 `const` 换成刚才从隔壁捡的
`static`，口供又他妈变了。具体哪些初始化要做常量求值建议自行欣赏[这坨屎](https://timsong-cpp.github.io/cppwp/n4950/expr.const#19)，笔者暂时蒙古。

然后我写了个
`if constexpr (std::is_constant_evaluated())`，工程车告诉我你不用问了，这个地方永远是 true。因为
`if constexpr`
要求在编译期把条件算出来，于是编译器在编译期问自己现在是不是编译期。我给家里打[座机](https://www.whitehouse.gov/about-the-white-house/air-force-one/)问我妈在不在家，接电话的是[我妈](https://store.steampowered.com/app/4147820/%E4%BD%A0%E5%A6%88/)。很显然这里应该用普通的
`if`，到此为止我觉得是我傻逼。然后我去看了 丸睾21 的
[P1938R3](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2021/p1938r3.html)。

> despite being adopted at the same meeting, these features interact poorly with each other
>
> 尽管在同一次会议上被采纳，这些特性互相配合得很差。

这里说的是 `consteval` 和
`std::is_constant_evaluated()`，2018 年在[圣迭戈](https://zoo.sandiegozoo.org/)同一次会上通过的两个东西，配合起来一坨屎。我本来以为操屁屁里面两坨屎互相不认识非常正常，前面拉屎那个人可能现在都他妈[退休](https://www.gjxfj.gov.cn/gjxfj/fgwj/flfg/webinfo/2014/05/1601761496677679.htm)了，后面的人打他原来办公室的电话人家说不好意思这间办公室已经改成厕所了，你们这个同一次会议是什么意味。？我寻思你们开会坐的桌子半径得有多少，圣迭戈是不是中间隔了一个太平洋，坐东边那个人说我这个函数可以判断你是不是在常量求值，等声波传到西边的时候西边这几位已经吃完饭签完字收拾东西去机场了。

C++23 又加了 `if consteval`。笔者还在这份提案的 4.4 节里找到了他们讨论要不要给 `consteval`
外面套一对圆括号的表决结果，2 人赞成，3 人中立，15 人反对，其中 5 人强烈反对。

[![要不要加圆括号的意向表决结果](/images/posts/how-wg21-poop/proposal.png){width="650"}](/images/posts/how-wg21-poop/proposal.png)

> [强烈反对加括号的请举手](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2021/p1938r3.html#why-braces)

我他妈写这篇文章之前都没想到我对 C艹 的恨意还没有这五个人对一对圆括号的恨意大。你们也知道多一对括号有可能出事啊。我想了一下好像也确实是这么个道理，我在外面给
`call`
套一个括号我朋友都能没了，你在一个里面全是 C操。！程序员的会议室里当着这么多人的面说我现在准备给这个东西加个括号那他妈跟在人群中间掏出来个[手榴弹](https://zh.wikipedia.org/wiki/86%E5%BC%8F%E6%89%8B%E6%A6%B4%E5%BD%88)然后说我给大家剥个[橘子](https://zh.wikisource.org/wiki/%E8%83%8C%E5%BD%B1)有什么区别。关于这个[投票](https://meeting.tencent.com/)笔者也有个建议，你们要是愿意用自己写的标准库统计一下[投票](https://vote.gov/)结果，很可能以后开会的时候就不用打这么长时间的嘴炮了。

```cpp
std::optional<bool> vote = false;
if (vote) std::cout << "同意\n";
if (vote == false) std::cout << "反对\n";
```

```text
同意
反对
```

我就投了一票反对，两个意见全给我采纳了，充分尊重了我没发表过的那一个意见。这个叫做[可选的](https://www.sse.com.cn/assortment/options/)[布尔](https://eel.is/c++draft/optional.observe)的东西，直接放进
`if` 里是问你投没投票，等于假是问你投的是不是反对票。以前我一直觉得写 `if (xxx == true)`
的人纯粹是脑袋进屎了，现在我向他们道歉，说不定他写代码的时候真的很想知道 `xxx`
是不是 true。我看了一眼我这两个 `if`，第一个应该是主持会议的人写的，第二个应该是我写的。

## 要求要求

笔者本来还想问问普通人能不能去旁听一下你们这个[会](https://www.zoom.com/zh-cn/)，有什么要求。我照着你们这个标准写了个非常简陋的会议系统™，为了保证会议能够正常地召开需要对参会人员做一定的限制，比如这个人他得有能力提出更多的要求，否则大家给手上这几个要求处理完了以后没活干了怎么办。

```cpp
template<class T>
    requires requires(T t) { t.requires_more(); }
void meeting(T t) { t.requires_more(); }
```

要求要求你能提出更多的要求。我之前每次看到 `requires requires`
都有一种给后面那个删掉的欲望，跟我在聊天的时候对方发了一句你你明天几点来差不多，虽然我知道他在问我明天几点来但是我忍不住要跟着他回一句我我明天八点来。后来想了一下你们这个语言他妈敢卖 227 瑞士法郎我多写两个字怎么了，[我我](https://baike.baidu.com/item/%E6%88%91%E6%88%91/20261161)我我明天八点来。

```cpp
template<class T>
    requires requires(T t) {
        requires requires { t.requires_more(); };
    }
void meeting(T t) { t.requires_more(); }
```

过了。外面那个要求后面跟了个[要求表达式](https://eel.is/c++draft/expr.prim.req)，在要求表达式里面又写了一个嵌套要求要求另外一个要求表达式成立。笔者给参会人员写了一个
`void requires_more()`，进去打印 `ok`，给这个人送进去开会，打印了一个
`ok`。这倒是跟现实中的会议非常相似，四个领导过来问你有没有能力提出自己的意见，你说有，领导说有就行没问你什么意见，轮到你发言的时候你说了个好的然后开始发[盒饭](https://www.meituan.com/)。

```cpp
struct Lunch {
    explicit(false) Lunch(int n) { std::cout << n; }
};

Lunch l = 10;
```

打印 10。这个 `explicit(false)`
按照我的理解就叫做[显式](https://eel.is/c++draft/dcl.fct.spec)地告诉你我这个构造函数是[隐式](https://www.xiachufang.com/)的。你如果觉得笔者这个逼翻译比较傻逼可以给
`explicit(false)` 整个删掉，饭照吃，如果你手抖只给后面那个 `(false)`
删了，饭没了。我现在有点担心各位看完这篇文章还是不知道 C++ 到底怎么学，笔者在这里提供一个我个人认为比较轮椅的方法，新建一个文件叫做《我每次没吃上饭的时候括号长什么样》，给这篇文章里面所有没吃上饭的地方都截个图贴上去，下次见到有人来推销什么[显式](https://www.aocmonitor.com.cn/)转换或者统一初始化的时候给他打印一份让他挑，今天你打算饿死我哪几个同事。

然后要给刚才的投票结果写一份会议纪要，考虑到有人可能会事后篡改投票结果，笔者决定给这个东西设成只读。

```cpp
struct Minutes {
    mutable int votes = 0;
};

const Minutes m;
++m.votes;
```

没问题，[会议纪要](https://eel.is/c++draft/dcl.stc)是只读的，票数是可以改的。我觉得 `mutable`
的使用场景说到这里各位应该已经非常清楚了，笔者也懒得举什么缓存命中次数这种傻逼例子了。这里唯一美中不足的地方是
`++` 太扎眼，你想想一个人坐在最后一排拿手机给你拍下来发到群里，哎你看他们在这给自己加票呢，怎么办。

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

打印 7。以上是一份用 GNU 编译器大合集开 `-std=c++20 -pedantic-errors`
编译通过的操啪啪源文件，笔者没有给上面藏了三十多个 `#define` 的部分截掉，开头那个 `%:include`
也不是我给一个 JSP 文件贴上来了。`and_eq`、`or_eq`、`xor_eq` 分别是 `&=`、`|=`、`^=`，`not_eq` 是
`!=`，前面再加个
`not`，如果票数不不等于 7。至于这个百分号冒号和两边的尖括号建议各位自行欣赏一下标准的[替代代币](https://eel.is/c++draft/lex.digraph)。我原本一直对你们在 C++ 里养了这么多写法非常有意见，尤其是给已经短到只剩两个字符的
`!=` 拉长成 `not_eq`
这种疑似靠敲键盘发电的行为，直到我发现我现在给 3 票反对改成了 7 票反对，我的同事给整份源代码下载下来按了半天 啃臭+F 连个加号都搜不到。

你他妈[看清楚点](https://www.zeiss.com.cn/vision-care/home.html)，哪里加票了。

## 删了

看完以上内容笔者心情十分[沉重](https://zh.wikipedia.org/wiki/%E9%A9%AC%E9%87%8C%E4%BA%9A%E7%BA%B3%E6%B5%B7%E6%B2%9F)，觉得这个标准不应该继续放在我的[硬盘](https://www.westerndigital.com/)上，毕竟因为溜溜梅的影响储存是十分昂贵的，于是决定趁还有力气先给这两千多页纸[搬走](https://s-www.huolala.cn/house_move.html)。

```cpp
struct Paper {
    Paper() = default;
    Paper(const Paper&) { std::cout << "copy\n"; }
    Paper(Paper&&) { std::cout << "move\n"; }
};

const Paper a;
Paper b = std::move(a);
```

打印 `copy`。这个 [`std::move`](https://eel.is/c++draft/forward) 给我转出来一个
`const Paper&&`，`Paper&&`
接不了，走了拷贝构造。非常好，现在我有两坨屎了。我猜想假如我现在给搬家公司打个电话叫他来帮我搬一下[冰箱](https://www.walmart.com/ip/Galanz-4-6-Cu-ft-Two-Door-Mini-Refrigerator-with-Freezer-Stainless-Steel-New-Width-19-13/448801983)，人家一进门看见冰箱上面贴了个禁止挪动，直接在隔壁厨房给我照着生产了一台冰箱，然后还得我去给他结账。你去平台投诉客服跟你说师傅确实执行了移动，这里有师傅给你上传的移动记录，我说你他妈睁开眼看看这两个厨房里面是不是各有一个冰箱，客服说您稍等我给您转一下我们这边负责[拷贝](https://www.xerox.com/)的师傅。算了，删了吧。

```cpp
std::vector<std::string> files{"C++.pdf"};
auto end = std::remove(files.begin(), files.end(), "C++.pdf");
std::cout << end - files.begin() << ' ' << files.size();
```

输出
`0 1`。[删完](https://timsong-cpp.github.io/cppwp/n4950/alg.remove)以后有效范围里剩零个元素，容器大小是 1。很显然你只给他俩迭代器他也不知道怎么给你的容器缩短，你还得自己
[`erase`](https://www.staedtler.com/intl/en/products/pencils-and-accessories/erasers/)
一下，或者从 C++20 开始直接用
[`std::erase`](https://en.cppreference.com/cpp/container/vector/erase2)。我现在对这个东西的期望已经低到什么程度了呢，我一看见那个 0 的时候还挺高兴的，起码他还知道我要删哪个。然后我在硬盘上新建了个空文件叫
`C++.pdf`，毕竟我又没傻逼到真给你们交 227 瑞士法郎。

```cpp
std::remove("C++.pdf");
```

文件没了。我寻思国际电工委员会终于干了件人事，点进去一看，这个我让他干什么他就给我干什么的函数是
[C 语言](https://en.cppreference.com/cpp/io/c/remove)的。

## 笔者对 C++ 的期望

我知道肯定有人要说，啊你这是强行翻译英文，谁他妈会给 destructor 翻译成[破坏者](https://www.imdb.com/title/tt1742334/)，谁会给 weak
pointer 叫[弱智](https://icd.who.int/browse/2026-01/mms/en#605267007)针，`move` 就是一个
[cast](https://developers.google.com/cast?hl=zh-CN)，`remove` 的返回值你自己没用，`optional`
没值和有个值为假你也分不清，你他妈 C操。！写得这么屎还好意思出来喷人。很显然我分得清，不然上面这一万多个字是我家[猫](https://www.ibm.com/docs/zh/aix/7.3.0?topic=communications-modems)拿屁股打的吗。

我觉得 C艹 最傻逼的地方恰好就是特别容易给自己[洗地](https://www.dreame.tech/product/5325)。你给我拎出来其中任何一行代码，我都能坐在这给他辩护半个小时，甚至能给你找一篇十几年前的论文证明当时有一群人想到了一个比现在还要傻逼的解决方案，被这群人英勇地否决了。问题是你们这群人每次开会只需要看这次拉的屎和上次拉的屎哪个更难吃，挑个相对好吃的加进去，散会各回各家。我他妈开一个空白的
[C](https://isocpp.org/)
[加加](https://www.jiajiagroup.com/page.html?id=28)源文件需要吃历届冠军。你给我打字告诉我一千个使用
`shared_ptr`
别名构造的场景我都能给你点个赞，你现在给我刚才复印房产证的那几坨代码各挡住第一行，告诉我
`auto b = a;` 执行完以后我他妈晚上睡哪。你说那得看第一行是什么，我知道啊，我看了一眼，你同事写了个
`auto`。

就拿盒饭这个东西来说，如果我是一个几百个人都在用的库的作者，我发新版的时候给以前的构造函数删了，用户来喷我我认了，我给函数名字改了没告诉你，你来喷我我也认了。我给你加了个[重载](https://www.nra.gov.cn/xxgk/gkml/ztjg/gfzd/zcjd/202204/t20220405_280597.shtml)，原来的函数还在，老程序编译通过，[链接](https://www.nintendo.com/us/amiibo/detail/link-rider-amiibo-the-legend-of-zelda-series/)通过，启动成功，顾客饿死了。这个时候我去发个帖子问怎么办，底下八成会有人给我发一个链接告诉我这是完全符合标准的行为。我最好奇的是你们这些人看见一个傻逼举着一份标准给我解释为什么我同事没吃上饭的时候会不会产生一点点羞耻感，我今天跑到饭店后厨给你们十个人一人碗里拉一坨屎，你们骂我我从兜里摸出来一本《往饭里拉屎》给你们翻到第 109 页说不好意思啊这一页写了我可以拉，你们再一看封面，主编也是我。

我知道符合标准啊，我他妈这篇文章骂的就是写标准的。

然后我本来准备在这里写一下我对 C++ 的期望，搜了一下发现你们连期望都已经写进标准库了。[标准期望](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html)，随 C++23 附赠一个标准[意外](https://www.pingan.com/insure/accident.shtml)。

```cpp
std::expected<int, int> a = 1;
std::expected<int, int> b = std::unexpected(1);
std::expected<int, int> c{std::unexpect, 1};
```

第一行我如愿以偿地获得了 1，第二行我意外地获得了 1，第三行我不期望获得 1。后两行都是错误，错误码是 1。你去问
`a.value()`、`b.error()`、`c.error()`，三位异口同声地告诉你 1。我寻思这个叫 `std::unexpected`
的东西以前他妈是个函数吧，怎么睡了一觉起来变成类模板了。结果还真是，那个处理违反动态异常规范的老函数在 C++11 里就不建议使用了，到了
[C++17](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2016/p0003r4.html)
给删了。我往下划了一下这篇期望的提案，看到第 3.36 节。

[![3.36. Zombie name](/images/posts/how-wg21-poop/dead.png){width="680"}](/images/posts/how-wg21-poop/dead.png)

> [僵尸](https://store.steampowered.com/app/3590/Plants_vs_Zombies_GOTY_Edition/)[名字](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html#%F0%9F%A7%9F%E2%80%8D%E2%99%82%EF%B8%8F)

我一般会建议大家不要给新生儿起一个跟刚死了没几年的亲戚一模一样的名字，尤其新东西和老东西还都跟错误处理有关系。很显然 2021 年 4 月 6 日开电话会议的时候他们也讨论过这个问题，我建议各位有空可以去看看他们写的理由，笔者读完感觉自己非常狭隘。他们大致认为还在用老东西的代码多半不会升级到 C++23。

你们他妈居然也知道。

然后这个用来装错误的标准意外在 2022 年 2 月刚通过的时候，你想取出里面的错误，你得管他要
`value()`。同一个错误给他装进标准期望里，你得管他要 `error()`。为此他们又专门写了篇
[P2549R1](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p2549r1.html)，趁着还没端给我们吃给它改了。这篇论文里面有一节的标题写得非常真情实感。

> But we are already badly inconsistent!
>
> 但是我们已经非常不一致了。！

我本来想给这个标题挂到文章最上面，后来想了想没有必要，因为我发现我对 ISO/IEC
JTC1/SC22/WG21 的全部期望早就被他们自己一字不差地写在了[第 3.28 节](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html#void)，用来解释一个叫做
`std::expected<void, E>` 的东西。

> nothing is expected, but an error could occur

我他妈已经什么都不指望了，居然还能出错。

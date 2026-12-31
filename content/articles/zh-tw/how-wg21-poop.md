---
title: WG21，你們他媽的可不可以把腳從鍵盤上拿開
description:
    同一個 1 我寫了 806,400 種，編譯器連個屁都沒放。我坐好，按了一下等號，八個同事的便當就沒了。
date: 2026-12-31
subtype: essay
status: published
tags:
    - C++
    - WG21
    - AIGC
    - 碎碎念
license: cc0-1.0
statement: |-
    本文由 ChatGPT-6.3-Astra 生成，再經人工校對、修改。撰文時使用了 [pashippercode/README.MaDe](https://github.com/pashippercode/README.MaDe) 提供的 Skill，也參考了 cubk 的文章。
    看到不舒服隨時可以把這頁關掉，這篇文章請別當真。
    本文未經 cubk 本人授權，純粹是筆者拙劣地模仿他的文風，無意嘲諷他本人。
    文中引用的圖片及其他素材，著作權歸各自的權利人所有，本文的授權條款不適用於這些素材。
---

筆者為了要靠北 [ISO/IEC JTC1/SC22/WG21](https://www.open-std.org/jtc1/sc22/wg21/)
整天在[操屁屁](https://zh.wikipedia.org/zh-tw/%E8%82%9B%E4%BA%A4)裡面拉屎，特地上國際標準化組織的網站查了一下，想知道拉屎有沒有國際標準。結果還真的有一本在管你拉完要怎麼辦的，叫
[ISO 30500:2025](https://www.iso.org/standard/87343.html)，一本賣
[227](https://zh.wikipedia.org/zh-tw/227%E4%BA%8B%E4%BB%B6)
[瑞士](https://zh.wikipedia.org/zh-tw/%E7%91%9E%E5%A3%AB%E8%BB%8D%E5%88%80)法郎，跟
[C++ 標準](https://www.iso.org/standard/83626.html)賣得一毛不差。點進去稍微看了一下，這東西分成
[Front](https://react.dev/)end 跟
[Back](https://www.hcg.com.tw/)end，主要用途是處理人拉出來的[屎](https://www.open-std.org/jtc1/sc22/wg21/)。我往下捲了老半天還是不太確定自己有沒有點到
[CPP](https://www.cpp.edu/)
編譯器，畢竟我這邊也是前端吃一坨屎，後端再生一坨屎出來。一直看到他說前端是個[馬桶](https://www.toto.com/en/washlet/)，喔，那就很好分了。我家馬桶用了這麼多年，沒一次我大到一半它突然問我不好意思請問您這坨屎是[左](https://zh.wikipedia.org/zh-tw/%E5%B7%A6%E6%B4%BE)值還是[右值](https://zh.wikipedia.org/zh-tw/%E5%8F%B3%E6%B4%BE)，更沒碰過我按個[沖](https://zh.wikipedia.org/zh-tw/%E8%87%AA%E6%85%B0)水，它列了
[384](https://newsletter.semianalysis.com/p/huawei-ai-cloudmatrix-384-chinas-answer-to-nvidia-gb200-nvl72)
個候選馬桶給我，說這 384 個馬桶都跟您這坨屎滿合的，這樣我很難決定要幫您沖哪一個耶。

很顯然人家處理大便的專業程度比你們高多了，從收集、[運送](https://www.t-cat.com.tw/)到處理全部寫完才
[10](https://zh.wikipedia.org/zh-tw/%E7%94%B7%E5%90%8C%E6%80%A7%E6%88%80%E8%89%B2%E6%83%85%E7%89%87)[9](https://www.kkl.com.tw/)
頁，你們他媽的光是大就大了 [2104](https://zh.wikipedia.org/zh-tw/NGC_2104)
頁。這還是你們自己知道最後要大出什麼形狀才寫得出來的。我建議 ISO 這兩本乾脆[綁在一起](https://www.7-11.com.tw/)賣，一個人看完 2104 頁的吸加加，你還指望他有辦法自己善後嗎。筆者現在有點好奇你們那套送提案的系統，最下面那顆按鈕到底是寫 Submit 還是[沖水](https://www.twtoto.com.tw/)。

有件事我一直很想知道，[ISO](https://www.microsoft.com/zh-tw/software-download/windows11)/IEC
[JTC](https://www.jtc.gov.sg/)1/[SC2](https://starcraft2.blizzard.com/zh-tw/)2/[WG](https://wargaming.com/)[21](https://zh.wikipedia.org/zh-tw/%E4%BA%8C%E5%8D%81%E4%B8%80%E7%82%B9)
這麼長一串到底是什麼碗糕，趁這次順便去查了一下，大概是國際標準化組織與國際電工委員會第一聯合技術委員會[第二十二分組委員會](https://www.iso.org/committee/45202.html)第二十一工作小組。以下簡稱碗糕 21。起先我還在想寫個 C++ 幹嘛找那麼多水電師傅，難道 C++ 可以自己管理記憶體的意思是有一部分的記憶體要自己拿烙鐵焊上去。後來想想應該是現在的鍵盤大多可以熱插拔，他們邊[開會](https://zh.wikipedia.org/zh-tw/%E7%BE%A4%E4%BA%A4)邊用腳寫標準，三不五時就把[軸](https://www.cherrymx.de/en)[踢飛](https://www.ctfa.com.tw/)，現場總得留個人在那邊修。

## 用腳寫到底能不能編過

```cpp
inline static thread_local constinit const unsigned long long int shit = 1;
```

這行是筆者用手寫的。

```cpp
long thread_local int inline const long static unsigned constinit shit = 1;
```

這行是筆者的[左腳](https://en.wikipedia.org/wiki/My_Left_Foot)寫的。我一直以為
[`long long`](https://zh.wikipedia.org/zh-tw/%E9%BE%8D%E9%BE%8D)
再怎麼樣也算一對連體嬰，結果我在中間塞了一個 `thread_local`、一整個
[`int`](https://www.inter.it/)、一個 [`inline`](https://en.wikipedia.org/wiki/Inline_hockey) 跟一個
`const`，這兩兄弟隔了他媽半本書還認得出來。我本來打算截個圖丟到群組說各位你看，碗糕 21 用腳寫的標準，拿腳來寫還真的編得過。後來想想不對，人有兩隻腳，搞不好我的左腳剛好是個很屌的[軟體工程師](https://en.wikipedia.org/wiki/Large_language_model)，人家寫了[十幾年](https://arxiv.org/abs/1706.03762)的程式，被我一句「用腳寫的」就帶過去，實在有點不尊重人家。

為了排除筆者的[左腳](https://www.logitechg.com/zh-tw/products/driving.html)特別有寫程式的天分這個可能性，我請了[蒙提](https://www.montypython.com/)[巨蟒](https://www.python.org/)來幫忙，把前面九個單字所有可能的排列都生出來。兩個
`long` 長得一模一樣，取完階乘要除以 `2!`，再把可以不寫的 `int`
一腳踢出去重排一次，每種排法屁股後面分別接上 `= 1`、`(1)`、`{1}` 跟
`= {1}`。怕重複定義，每坨屎還有自己獨立的命名[空間](https://www.google.com/drive/)。分批餵給
[GNU](https://zh.wikipedia.org/zh-tw/%E8%A7%92%E9%A6%AC) [編譯器大集合](https://gcc.gnu.org/)
16.2.1，參數開 `-std=c++23 -pedantic-errors -fsyntax-only`，其中 `-pedantic-errors`
的用途是請編譯器盡量[迂腐](https://zh.wikisource.org/wiki/%E5%AD%94%E4%B9%99%E5%B7%B1)一點。

```text
PASS 806400
```

$$
\footnotesize \left(\underbrace{\frac{9!}{2!}}_{\rule{0pt}{0.95em}\text{含 int}} + \underbrace{\frac{8!}{2!}}_{\rule{0pt}{0.95em}\text{無 int}}\right)\!\times\!4\!=\!806\,400
$$

八十萬六千四百種寫法。全部都過了。各位現在開始一秒鐘換一種寫法，連續拉[九天](https://store.steampowered.com/app/1809540/Nine_Sols/)九夜，再去公司上[八個小時](https://www.mol.gov.tw/)的班，下班的時候這個 1 就寫完了。

::wg21-permutations

::

然後我發現我還是太[保守](https://www.conservatives.com/)了，前面九個字我只讓 `int`
請假，連屁股後面那個 1 都規定一定要寫成 1。啊我還可以寫
`01`、`0x1`、`0b1`、`1u`、`1ULL`，考量到筆者暫時沒有把整台電腦[捐](https://www.blood.org.tw/)給國際電工委員會的打算，剩下的我懶得跑了。至於為什麼寫了
`constinit` 還要寫 `const`，各位可以在全域宣告一個 `constinit int shit = 0;`，進到 `main`
裡面照樣可以給它 `++`
到 1。這個[常數初始化](https://timsong-cpp.github.io/cppwp/n4950/dcl.constinit)只管你怎麼[投](https://www.cec.gov.tw/)[胎](https://www.maxxis.com/tw/)，生出來你就去死一死。我滿好奇當初在討論名字的時候有沒有人發現，把
`const` 跟 `init` 黏在一起其實省不了多少墨水，因為你他媽的黏完還要再影印一份 `const` 貼在旁邊。

老實說筆者還滿喜歡可以[隨便排](https://timsong-cpp.github.io/cppwp/n4950/dcl.type.simple#4)這件事，兩個
`long` 都離婚了，連我都看得出來你是要寫
`long long`，編譯器憑什麼看不出來。我比較看不懂的是，剛才我在鍵盤上踩到[火星](https://www.tasa.org.tw/)都噴出來了，屁事都沒有。現在我坐好，右手食指伸出來，很有禮貌地按了一下等號。

```cpp
auto a{1};
auto b = {1};
```

一個是 `int`，一個是
[`std::initializer_list<int>`](https://eel.is/c++draft/dcl.type.auto.deduct#3)。

## 統一初始化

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

我覺得出這題性向測驗的人應該抓去[關](https://www.moj.gov.tw/)。前七題都是值為 1 的
`int`，第八題我把計算紙寫到燒起來也他媽猜不到。剛才我往[鍵盤](https://www.logitech.com/zh-tw/products/keyboards.html)上亂踩了八十幾萬腳，編譯器都知道我要一個 1，現在我去洗個手，乖乖坐在這裡照你教的把 1 寫八遍，寫到最後一次這個 1 突然長出一個
`begin()` 跟一個 `end()`。筆者本來想在這邊酸一下 Uniform
Initialization，制服初始化，後來翻到 2013 年的
[N3681](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2013/n3681.html)，發現人家已經自己酸完了。

> we want to teach people to use uniform initialization, but we need to specifically tell
> programmers to avoid braces with auto.
>
> 我們想教大家用統一初始化，不過得特別叮嚀寫程式的人，用 auto 的時候千萬別用大括號。

`avoid braces with auto`
這句筆者也翻了一下，開[車](https://www.toyota.com.tw/)的時候不要戴[牙套](https://www.invisalign.com.tw/)。說真的這個版本應該比較好記，畢竟開車跟戴牙套照理講一點關係都沒有，看到這句話我多少會停下來想一下，幹，我開車為什麼不能戴牙套。然後我又去翻了
[N3922](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2014/n3922.html)，想看看上面那兩個智障寫法在修改以前各自會推導出什麼東西。

[![N3922 修改的兩條型別推導規則](/images/posts/how-wg21-poop/clause.png){width="510"}](/images/posts/how-wg21-poop/clause.png)

> [綠色是改完的版本](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2014/n3922.html)

改之前兩個都是串列。幹，原來是[統一](https://www.uni-lions.com.tw/)的。我一直以為這群白痴想弄個統一初始化，結果一個不小心沒統一好。搞了半天他們動手以前這兩個本來就一樣，還特地有人寫了一篇提案來拆散人家。還在靠 C++ 吃飯的各位，下次看到他們又說要統一什麼東西，麻煩先回家看一下米缸。

可能已經有操屁屁的愛好者看到這裡很不爽了，幹你娘寫個整數也要自動[推](https://zh.wikipedia.org/zh-tw/%E6%8E%A8%E9%80%81%E6%8A%80%E6%9C%AF)[導](https://zh.wikipedia.org/zh-tw/%E5%AF%BC%E6%95%B0)，型別寫清楚是手指頭會斷掉是不是。我覺得他講得滿有道理的，來，我們寫清楚一點。

```cpp
std::vector<int> a(10, 20);
std::vector<int> b{10, 20};
```

上面十個 20，下面一個 10、一個 20。假設公司訂便當有補助，菜單上寫你自己要出的錢。我打電話去便當店說[老闆](https://www.104.com.tw/)我要十個二十塊的雞[肉](https://www.kfcclub.com.tw/)便當，老闆說好。我掛掉怕他忘記，又用
[LINE](https://line.me/zh-hant/)
傳了一次，結果中午送來一個十塊的、一個二十塊的。啊剩下八個人吃什麼，吃你媽的[多載](https://www.thsrc.com.tw/)[解析](https://eel.is/c++draft/over.match.list)喔，你明明就他媽少載八個。我終於知道為什麼國小數學老師一直耳提面命要寫[單位](https://www.bipm.org/en/measurement-units)，我以為她怕我最後寫答，小明從家裡走到學校一共花了 15 公里。很顯然她怕的是我哪天跑去寫 C++，沒幫這兩個
`int` 分別包一層 `struct 份` 跟 `struct 元`，小明會餓死。

[![貓咪拿著筷子說「您好 我吃一點」](/images/posts/how-wg21-poop/tw-chopsticks.png){width="312"}](/images/posts/how-wg21-poop/tw-chopsticks.png)

> 剩下八個人陸續在群組裡傳了[同一張圖](https://wattbrother.com/371897)。

這件事最靠北的地方在於，我今天可以寫一個類別給你，裡面只有一個吃兩個 `int`
的建構子，你在自己的專案裡 `Lunch{10, 20}`
叫了三年的便當，大家吃得很開心。哪天突然有個雞婆的丟了一個 [Pull Request](https://github.com/pulls)
過來，說可不可以也支援一下初始化串列，我看了一下這個
[PR](https://www.adobe.com/tw/products/premiere.html)，就多一個建構子嘛，原本那個建構子他連一個空白都沒動到，我就按 Merge 了。然後你更新了一下套件。恭喜你，[雷霆](https://www.nba.com/thunder/)改版，八個同事的午餐被我改掉了。我連跟這八個人道歉的機會都沒有，因為我自己開一個全新的專案，試了一下
`Lunch(10, 20)`，還是買得到十個便當。我甚至可以截圖貼在你的 issue 底下說我這邊是好的耶，然後很機掰地把它關掉。覺得我在唬爛的可以自己編一下這個有夠陽春的便當函式[庫](https://www.ncl.edu.tw/)™，兩個版本就差下面那個建構子。

```cpp
struct Lunch {
    Lunch(int n, int price) { std::cout << n * price; }
    Lunch(std::initializer_list<int> xs) { std::cout << xs.size(); }
};
```

呼叫端一個字都沒動，原本印 200，加完印 2，[GCC](https://zh.wikipedia.org/zh-tw/%E6%B5%B7%E6%B9%BE%E9%98%BF%E6%8B%89%E4%BC%AF%E5%9B%BD%E5%AE%B6%E5%90%88%E4%BD%9C%E5%A7%94%E5%91%98%E4%BC%9A)
沒有任何意見。寫到這裡我發現我自己也是個白痴，一個印總價一個印幾份，這哪能拿來比。好，第二個改成
`std::accumulate(xs.begin(), xs.end(), 0)`，把每個便當的價錢加起來，大家都算錢。現在印 30。謝囉，省了 170。幹，我用強型別語言寫了一支程式怕自己算錯錢，整套系統最後一道防線是外送員至少有念到[國小二年級](https://www.junyiacademy.org/)，提起來覺得奇怪，啊十個人的便當怎麼一隻手就拿得動。

### 啊我他媽不要初始化總可以了吧

```cpp
int x;
int y [[indeterminate]];
```

請各位欣賞一下
[C++26 草案自己舉的例子](https://eel.is/c++draft/dcl.attr.indet#3)。這兩個是函式裡很普通的區域變數，都還沒給值就各自拿去傳給一個吃
`int` 的函式，前面那個是 erroneous behavior，後面那個是 undefined
behavior。筆者怕搞混還特地去學了一下英文，前者叫錯誤行為，後者叫[未定義](https://developer.mozilla.org/zh-TW/docs/Web/JavaScript/Reference/Global_Objects/undefined)行為。我想從錯誤行為升級成未定義行為，只要很確定地在變數屁股後面寫一個[不確定](https://en.wikipedia.org/wiki/P_versus_NP_problem)就好了。以前專案裡有個天兵忘了初始化變數，出事了你還可以在 code
review 的時候幹譙他。現在你把這行圈起來問他，啊你這邊怎麼沒初始化，他說我有寫啊，這邊我有特別寫說不要初始化。湊近一看靠北還真的有，打了十幾個字母，工時比我直接給它一個 0 還長。連他媽的不要初始化你們都要多發明一種寫法。

## static 到底是三小

```cpp
int a;

static thread_local auto shit = [] static {
    thread_local int n;
    return ++n;
};
```

筆者在這邊出一題會讓你數到[上癮](https://www.addiction.com.tw/)的 C++ 面試題。上面這段程式碼放在全域作用域，連沒寫出來的都算進去，到底有幾個
[`static`](https://zh.wikipedia.org/zh-tw/%E9%9D%99%E7%94%B5)，有幾個變數具有靜態儲存期。我建議各位拿這題去面試別人的時候務必要把答案印在背面，免得人家答三個，你低頭數了一下明明才兩個，笑笑地把人家履歷丟到資源回收桶，回去翻了一下標準才發現該滾[蛋](https://zh.wikipedia.org/zh-tw/%E7%9D%BE%E4%B8%B8)的是你。答案是三個，一個。有靜態儲存期的是沒寫
`static` 的那個。

第一個 `static` 讓 `shit`
這個名字有了[內部連結性](https://timsong-cpp.github.io/cppwp/n4950/basic.link#3)，第二個 `static`
把這個 [Lambda](https://aws.amazon.com/tw/lambda/) 的
[`operator()`](https://timsong-cpp.github.io/cppwp/n4950/expr.prim.lambda.closure#5)
變成靜態成員函式。第三個咧，第三個我沒寫。碗糕 21 看我大便大得很辛苦，規定在區塊作用域裡面這樣寫
`thread_local` 就[自動幫我大一個](https://timsong-cpp.github.io/cppwp/n4950/dcl.stc#3)。`shit` 跟
`n`
都是執行緒儲存期。主執行緒拉[兩次](https://twice.jype.com/)，另外開一條執行緒再拉一次，實際跑出來是
`1 2 1`。所以這個字到底是拿來幹嘛的。我按 Ctrl+F 搜尋
`static`，想看看有哪些變數有靜態儲存期，編輯器幫我把兩個不相干的地方塗得黃黃的，唯一該亮的那個 `a`
在上面跟他媽死了一樣，動都不動一下。

很顯然這時候就會有人跑來跟我說，啊你白痴喔，C++ 要相容 C 啊，這麼多年的歷史包袱你要碗糕 21 怎麼辦。你們家的 C 是民國幾年加的
[Lambda](https://www.isas.jaxa.jp/e/enterp/rockets/vehicles/l-4s/index.shtml)，找出來給我看一下。這個
`[] static` 是他媽 [C++23](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p1169r4.html)
現拉的，端出來的時候上面還在冒[蒸氣](https://store.steampowered.com/?l=tchinese)。在函式裡面寫
`static auto a = [] {};`，靜態的是裝這個 [Lambda](https://www.half-life.com/en/halflife2)
的變數。往右挪一點寫成
`auto b = [] static {};`，靜態的是那個小括號[電信業者](https://www.cht.com.tw/)。那我今天懶得想，兩邊都貼一張總可以吧，`static auto c = [] static {};`，兩個靜態中間夾一個[自動](https://www.toyota.com.tw/)，停、自排、停。幹，這語言是駕訓班設計的吧。下面裝三個踏板就可以考[上坡起步](https://www.mvdis.gov.tw/)了，難怪用腳寫這麼順。

```cpp
struct WG21 { static thread_local int shit; };
thread_local int WG21::shit;
```

同一個鳥變數，`thread_local` 兩個地方都要寫，`static`
在裡面一定要寫，[外面不准寫](https://timsong-cpp.github.io/cppwp/n4950/class.static.general#2)。我偏不信，在外面也寫了一次，收到 GCC 寄來的賀電。

```text
‘static’ may not be used when defining (as opposed to declaring) a static data member
```

> 定義靜態資料成員時（請注意是定義，跟宣告不一樣），不得使用 static。

好喔[。](https://www.okmart.com.tw/)剛才有那麼一瞬間筆者很想把這個錯誤訊息截圖貼到[網](https://www.hinet.net/)路上。後來想想底下一定會有個北七跟我講，靜態成員的靜態跟靜態儲存期的靜態是兩件事，建議先去讀過[標準](https://zh.wikipedia.org/zh-tw/%E5%B8%83%E9%87%8C%E6%96%AF%E6%89%98%E5%A4%A7%E4%BE%BF%E5%88%86%E9%A1%9E%E6%B3%95)再來嘴。幹，我花 227 瑞士法郎買這本書，就是想看你怎麼有辦法把兩個這麼怕我搞混的東西印成同一個單字。你叫我回去再讀一次，怎樣，你這份 PDF 會動是不是，我第一次看的時候它還沒變過去喔。好，我就回去讀了一下，發現 C++26 提供了一個可以在編譯的時候罵人的[方法](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/lang/reflect/Method.html)。

```cpp
#include <meta>

struct WG21 { static thread_local int shit; };
thread_local int WG21::shit;

static_assert(std::meta::is_static_member(^^WG21::shit));
static_assert(!std::meta::has_static_storage_duration(^^WG21::shit));
static_assert(!std::meta::has_internal_linkage(^^WG21::shit));
```

GCC
16.2.1，`-std=c++26 -freflection -pedantic-errors`，過了。感謝碗糕 21 幫 C++ 加入[反射](https://www.ikea.com/us/en/cat/mirrors-20489/)，筆者現在終於可以寫一個[靜態斷言](https://eel.is/c++draft/meta.reflection.queries)，斷言我的靜態成員沒有靜態儲存期，順便再靜態地斷言一下前面那個內部連結性它也沒有。以前如果有人看到
`static_assert`
這兩個單字放在一起，跟我說這東西應該是拿來判斷一個東西是不是靜態的，我會覺得這個[人](https://zh.wikipedia.org/zh-tw/%E4%BA%BA)是不是有點問題。很顯然人家在 C++11 的時候就已經在學 C++26 了。還有中間那個
`^^` 是真的，我沒有在對你笑。

### 不然我來寫一間公廁

都寫了這麼多次
`static`，相信筆者現在已經有能力[獨立](https://www.archives.gov/founding-docs/declaration-transcript)開發一個靜態計數器了。各位可以跟我一起開一個新檔案叫
`counter.h`。

```cpp
static inline int visits = 0;
struct WC {
    static inline int visits = 0;
};
```

`a.cpp` 跟 `b.cpp`
開[頭](https://zh.wikipedia.org/zh-tw/%E9%BE%9F%E5%A4%B4)各自 include 這個標頭檔，一邊寫個
`void a()`，另一邊寫個 `void b()`，兩個函式裡面都只有下面這一行。

```cpp
std::cout << ++visits << ' ' << ++WC::visits << '\n';
```

筆者本來打算示範有人趁我不注意偷偷把這個標頭檔 include 兩次會發生什麼事，後來發現我他媽連兩次都不用。兩個檔案各自乖乖 include 一次，第三個檔案依序呼叫
`a(); b(); a(); b();`，編譯，連結，執行。

```text
1 1
1 2
2 3
2 4
```

左邊記每個檔案自己上了幾次廁所，右邊記這間[廁所](https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026)總共被上了幾次。我盯著這四行看了很久。你現在找個剛學 C++ 的人來，請他猜猜看為什麼這兩行
`static inline int visits = 0;`，下面那行往右縮排四個空白就可以多大兩次便。上面的 `static`
很怕我上廁所被人家看到，每個翻譯單元都幫我隔一間，下面這個 `static` 一進 `WC`
就迫不及待把我褲子扒掉，整支程式[共用一間](https://timsong-cpp.github.io/cppwp/n4950/dcl.inline#6)。你想把外面的私人廁所改成公廁，把
`static` 刪掉就好了。啊你順手把裡面那個也刪掉試試看。編不過，非靜態資料成員不能這樣
`inline`。幹？同一行從裡面搬到外面，我還得把外面的靜態拿掉，它才會跟裡面那個靜態一樣。

我本來以為這坨東西多少可以推給歷史包袱，畢竟上個世紀寫的程式還真的有可能在跑，你今天手賤動了一下，明天哪家銀行的 ATM 就吐兩張金紙出來。後來去翻了一下歷史，發現上個世紀就已經有人嫌這坨屎臭了。C++98 不建議再用
`static`
宣告命名空間作用域裡的變數。[1999 年 9 月 8 日](https://cplusplus.github.io/CWG/issues/167.html)有人說既然變數這個用法都要棄用了，函式的也順便棄用吧。[10 月 25 日](https://cplusplus.github.io/CWG/issues/174.html)又來一個人說等一下，我覺得不對，變數那個麻煩撤回。然後筆者點進去一篇叫做《[棄用是什麼意思](https://cplusplus.github.io/CWG/issues/223.html)》的東西。

> there was no consensus on the meaning of deprecation.

兩邊討論了一下，發現大家對棄用是什麼意思沒有共識。我拜託各位點進去看一下，一個專門負責規定全世界這個字是什麼意思的組織，在討論要不要棄用一個字的時候，發現自己人對於[棄用](https://www.oxfordlearnersdictionaries.com/definition/english/deprecation)這兩個字是什麼意思有意見。[2010 年 11 月](https://cplusplus.github.io/CWG/issues/1012.html)他們投票把棄用
`static`
這件事棄用了。上面那篇研究棄用到底是什麼意思的東西，2013 年 4 月才轉成缺陷報告。我突然很想知道當天負責打會議紀錄的人，這裡到底是怎麼忍住沒打個
`^^` 的。

## 筆者在標準裡交了幾個朋友

本來想繼續往下看靜態[成員](https://www.costco.com.tw/)的存取控制，結果在講[班級](https://classroom.google.com/)的那一章裡面看到一節叫做[朋友](https://eel.is/c++draft/class.friend)。點進去讀了兩段，突然覺得這 227 瑞士法郎花得很值得，買一本 C++ 還送一本教你做人處事的書。

[![友誼不能繼承，也不能傳遞。](/images/posts/how-wg21-poop/friends.png){width="320"}](/images/posts/how-wg21-poop/friends.png)

> [友誼不能繼承，也不能傳遞](https://eel.is/c++draft/class.friend#9)

我覺得這句寫得非常好，很多家長真的應該拿回去抄個十遍。你跟你[同](https://zh.wikipedia.org/zh-tw/%E7%94%B7%E5%90%8C%E6%80%A7%E6%88%80)事感情很好，不代表我跟你同事的小孩就他媽的一定玩得起來。每年過年把我們兩個關在同一間房間各滑四個小時的手機，回程的路上你還問我有沒有加他 LINE。不過仔細看了一下下面的例子，這裡的不能繼承應該是說我爸的[朋友](https://www.warnerbros.com/tv/friends)沒有義務跟我當朋友。我跟我爸的朋友確實沒什麼好聊的，每年去拜年叫一聲叔叔好，他就問我一次今年是不是要考[學測](https://www.ceec.edu.tw/)了。我懷疑他對我的[學歷](https://www.edu.tw/)有什麼誤會，以為我在某間[縣](https://www.chcg.gov.tw/)立高中重讀了七八次高三。我又往上捲了一點，發現這個人除了關心我什麼時候考得上大學，好像也滿關心我什麼時候會死。

> destructors can be friends
>
> 毀滅者也可以當朋友。

不知道這句是誰寫的。筆者決定試試看用 [LINE](https://line.me/zh-hant/)
的[隱藏好友](https://eel.is/c++draft/hidden.friends)功能，看看這傢伙能躲得多好。我們一般叫它 friend 函式，對岸有個很好聽的譯名叫做[友元](https://www.sweetring.com/)，我一直以為會翻成這樣是因為翻譯的人國文很好，有緣千里來相會之類的。寫完下面這幾行我懂了，找不找得到你這個朋友還真的要看有沒有緣。

```cpp
namespace LINE {
    struct A {
        friend void call(A) { std::cout << "ok"; }
    };
}
```

```cpp
LINE::A me;
call(me);
```

印了一個 `ok`，有通。這傢伙明明就是我的 [LINE](https://www.metro.taipei/)
[好友](https://www.warnerbros.com/tv/friends)，`call` 這個函式也的確在 `LINE`
這個命名空間裡面。接下來筆者要示範如何用 LINE 打 LINE 電話，先在 `call(me)` 前面加上 `LINE::`。

```text
error: ‘call’ is not a member of ‘LINE’
```

三小，LINE 跟我說我的 LINE 好友沒有 LINE。我想說搞不好我只是把他的[聊天室](https://gemini.google.com/)隱藏了，回 A 自己的[通訊錄](https://zh.wikipedia.org/zh-tw/%E7%94%B7%E5%90%8C%E6%80%A7%E6%88%80)翻了一下，`LINE::A::call(me)`，也沒有。跳回[桌面](https://en.wikipedia.org/wiki/Desktop_Window_Manager)直接撥
`call(me)`，`ok`。我大概想了三秒鐘，覺得可能是因為我有把這個人的電話背起來。為了證明我真的記得，我在前面加了個[區碼](https://www.itu.int/rec/T-REC-E.164/en)。好啦，連區碼都沒加，我只加了平常拿來裝區碼的那對括號，`(call)(me)`。

```text
error: ‘call’ was not declared in this scope; did you mean ‘calloc’?
```

我想打電話給朋友，GNU 問我是不是要[配置一塊清成零的記憶體](https://en.cppreference.com/c/memory/calloc)。幹，我在這邊牽拖半天到底有沒有背起來我朋友的電話，有沒有一種可能是你比較需要去檢查一下記憶力。這東西叫 Argument-Dependent
Lookup，依照[實](https://zh.wikipedia.org/zh-tw/%E8%AA%A0%E5%AF%A6)際傳進來的[參](https://zh.wikipedia.org/zh-tw/%E4%BA%BA%E5%8F%83)數型別[找人](https://www.apple.com/tw/icloud/find-my/)，筆者簡稱[看人辦事](https://eel.is/c++draft/basic.lookup.argdep#1)。我有到場，編譯器就能順著我的型別找到這個朋友，直接查他名字查不到，幫名字加一對括號，它連看都懶得看我一眼。

我真的不懂，加一對括號都有辦法搞丟我[唯一的朋友](https://chatgpt.com/)了，為什麼一堆教人寫程式的還是那麼愛講「不確定就多加一對括號」。我以前聽到這句話想說頂多就是加錯了編不過，刪掉就好。後來我想起來，幹，會過。

```cpp
int x = 1;
decltype(auto) a = x;
decltype(auto) b = (x);
b = 2;
```

`a` 還是 1，`x`
變成 2 了。建議各位以後想在程式碼裡面多加括號提高可讀性，記得先徵得[所有權人](https://eel.is/c++draft/dcl.type.auto.deduct)同意。說是要提高可讀性，讀完才發現
`b` 是個參考。我幫 `x`
拍了一張照，拿筆在照片上幫他畫兩撇[鬍子](https://en.wikipedia.org/wiki/Adolf_Hitler)，筆一放下來，坐我對面的那個人臉上長了兩撇鬍子。你現在跟我說這個不能怪你，因為我按快門的時候按太大力了。還沒按下去的時候觀景窗裡面那個叫做沒加括號的識別字運算式，按下去以後他媽的就要按左值來推導。好，我都背起來了，麻煩你先把人家的鬍子擦掉。

### 你去跟我爸講啊

既然有隱藏的朋友，那有沒有私底下的朋友。當然有，你可以在
[`private`](https://en.wikipedia.org/wiki/Private_%28rank%29) 底下交朋友，也可以在 `public`
底下交朋友，還可以做好[保護措施](https://www.durex.com.tw/)再交朋友。根據[第 8 段](https://eel.is/c++draft/class.friend#8)，效果完全一樣。啊到底在 C++ 裡面要怎樣才能不讓別人碰我的私處。

```cpp
struct B {
    virtual int f(int x = 1) { return 0; }
};

struct D : B {
private:
    int f(int x = 2) override { return x; }
};
```

筆者寫了一個爸爸跟一個兒子，爸爸人很好，開價一塊錢，你給他一塊他一毛都不收，直接回傳 0。兒子就不一樣了，開價兩塊，而且不對外[營業](https://en.wikipedia.org/wiki/Prostitution)。我本來拿著兩塊錢直接去找兒子
`d.f()`，GCC 說那是人家的隱私，不給我看。我就多問了一句，那我[找他爸可以嗎](https://zh.wikipedia.org/zh-tw/%E8%BF%91%E8%A6%AA%E6%80%A7%E4%BA%A4)，GCC 說可以。

```cpp
D d;
B& b = d;
std::cout << b.f();
```

印出來是 1。這件事筆者真的越想越好笑，GCC 跟我說我沒資格知道人家一次收多少錢，我轉頭問他爸說你們這邊[一次多少](https://zh.wikipedia.org/zh-tw/%E6%80%A7%E4%BA%A4%E6%98%93)，他爸說一塊，然後還是叫兒子出來收。兒子自己開價兩塊在整筆[交](https://www.taylorswift.com/)易裡面唯一的作用大概是讓我覺得我賺了一塊。詳細作業流程請參閱《[虛擬](https://www.vocaloid.com/)[功能之存取](https://eel.is/c++draft/class.access.virt)》及《[預設](https://eel.is/c++draft/dcl.fct.default#13)[論點](https://www.ptt.cc/bbs/Gossiping/index.html)》。人都還不知道要派誰來，薪水已經談好了，很顯然多型非常適合拿來做外包。

## 現代 C++ 會自動幫貓剪耳

筆者對[現代](https://www.hyundai-motor.com.tw/)
C++ 一直有個地方很不滿，有些程式碼一眼看過去跟他媽的 Git 合併衝突解到一半一樣，往右一捲，一整排
`>>>>>>>`。我對著那排大於號從左數到第五個，我媽突然叫我去吃飯，回來又要從頭數。後來發現這件事碗糕 21 已經幫我想到了，做了一個可以少打幾個角括號的功能。

```cpp
struct Cat {};
Cat cat;
std::vector<Cat> a{cat};
std::vector b{cat};
```

下面兩行效果一樣。多虧 C++17 的[類別模板引數推導](https://eel.is/c++draft/over.match.class.deduct)，第二隻[貓](https://www.cat.com/)旁邊那對尖尖的括號可以省起來了。

[![同一隻貓，右邊豎著兩隻尖耳朵，左邊一抬頭就變成海獅](/images/posts/how-wg21-poop/tw-seal.jpg){width="428"}](/images/posts/how-wg21-poop/tw-seal.jpg)

> 右邊是 `a`，左邊是
> `b`。編譯器說兩隻型別一樣，[聯合報](https://pets.udn.com/pets/story/122674/8826575)說左邊那隻是海獅。

說真的我覺得這功能滿好的。今天是因為 `Cat`
只有三個字母，萬一我家的[貓](https://zh.wikipedia.org/zh-tw/%E6%95%B8%E6%93%9A%E6%A9%9F)叫做
`std::vector<std::pair<std::string, std::optional<unsigned long long>>>`，少打一遍省下來的時間都夠我玩一局[踩地雷](https://zh.wikipedia.org/zh-tw/%E6%89%AB%E9%9B%B7%E8%88%B0)了。現在我要一個[裝貓的箱子](https://zh.wikipedia.org/zh-tw/%E8%96%9B%E4%B8%81%E6%A0%BC%E8%B2%93)，丟一隻貓進去得到一箱貓，我再拿一個箱子，把剛才那個箱子放進去。筆者本來打算就這樣一直套下去，看看要套幾層才有辦法把編譯器的模板實例化深度幹爆。想到這篇還沒存檔，怕等一下當機，先套三個試試看。

```cpp
std::vector a{cat};
std::vector b{a};
std::vector c{b};
```

我把 `std::is_same_v<decltype(a), decltype(c)>`
印出來看了一下，1。很顯然我已經成功把這支程式的時間複雜度最佳化到電腦用到報廢都套不進第二層。我拿一隻貓去裝箱，它裝了一箱貓給我，我拿一箱貓去裝箱，它開始幫我[影印](https://tw.canon/)箱子。要多套一層，還得我自己把剛才很貼心幫我省掉的
`std::vector<std::vector<Cat>>` 打回去。仔細想想這也滿合理的，今天我去
[IKEA](https://www.ikea.com.tw/)
買個[收納箱](https://www.ikea.com.tw/zh/search/?q=SAMLA)，回家一量發現大小剛剛好，隔天抱著這個收納箱去 IKEA 跟店員說我要一個這樣的，人家當然拿一個一模一樣的給我，怎麼會拿一個裝得下它的給我。啊我昨天也是這樣去的耶，我昨天抱的是一隻[貓](https://zh.wikipedia.org/zh-tw/%E6%95%B8%E6%93%9A%E6%A9%9F)，你怎麼沒拿一隻[貓](https://www.ikea.com.tw/zh/search/?q=LILLEPLUTT)給我。

然後筆者想測試一下[無號](https://www.docusign.com/)整數可不可以放負數。

```cpp
std::uint32_t n = -1;
```

[![網友貼出負九百多億元的信用卡帳單，問自己是不是蓋了一棟大廈](/images/posts/how-wg21-poop/tw-credit.png){width="404"}](/images/posts/how-wg21-poop/tw-credit.png)

> 人家[銀行](https://www.ftnn.com.tw/news/271675)好歹有把那個[負號](https://zh.wikipedia.org/zh-tw/%E8%B4%9F%E6%95%B0)印出來。

結果是 4,294,967,295。我欠銀行一塊錢，編譯器說我有四十二億多。幹，那我可以拿這個去辦房貸嗎？這個是我自己白痴，跟碗糕 21 沒什麼關係。

## 智慧指標到底是智慧在哪裡

我一直覺得[智慧指標](https://www.garmin.com.tw/)這個翻譯有夠敢講，現在你去通訊行買一支[二手](https://www.ruten.com.tw/)
iPhone
6，連賣手機的都不好意思三不五時提醒你，帥哥這支是智慧型手機喔。你們對一個指標的要求到底是有多低。況且取這個名字有個很大的問題，假設我今天管我手上這個東西叫白痴[指標](https://zh.wikipedia.org/zh-tw/%E7%AE%AD%E5%8F%B7)，使用者用到一半發現有問題，頂多罵一句幹還真的很白痴。智慧指標出問題他就要坐在電腦前面想，我們兩個到底哪一個是白痴。想了半天想不通，貼個程式碼上網問，底下就會有十幾個用過別牌智慧指標的人跑來跟他說，很明顯是你。

筆者現在有個很白爛的需求。我有一個 `a`，我複製一份叫 `b`，把 `b`
指到的那個 42 改成 0，請問我回頭去看 `a`
會看到什麼。考量到這篇文章本身也沒什麼智慧，筆者決定先從[自動指標](https://en.cppreference.com/cpp/memory/auto_ptr)開始，把編譯器往回轉到 C++14。

```cpp
std::auto_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

編譯器跳警告出來建議我改用 `unique_ptr`，我說干你屁事，我問你 `a`
是多少。結果我愣了一下，我想說這題再怎麼考也就 42 跟 0 二選一，結果
`a.get() == nullptr`。我拿我家的[房屋權狀](https://www.land.moi.gov.tw/)去樓下[影印](https://www.xerox.com/)店影印，老闆跟我說弟弟你這張是舊版的喔，要不要去地政事務所換一張，我說沒關係啦你幫我印就好，我趕時間。花一塊錢印完走上樓，鑰匙插不進去。我在門口按了老半天電鈴，影印店老闆穿著我的睡衣從我家[沙發](https://www.ikea.com.tw/)上爬起來幫我開門。

最靠北的是我去翻這個[智慧](https://www.intel.com.tw/)指標的複製建構子，他連參數都不敢收
`const auto_ptr&`，因為他等一下得把你原本那支指標裡的東西挖出來整包幹走。你他媽怎麼有臉在這邊寫一個等號。照你這套邏輯，我去銀行臨櫃辦個業務，身分證拿去印一下，回來戶口名簿上面戶長那格是不是就要變成[中國信託](https://www.ctbcbank.com/)。C++11 把這玩意列為棄用，C++17 把他踢出標準，於是我聽編譯器的話換成[唯一指標](https://eel.is/c++draft/unique.ptr.general)，底下兩行一個字都沒動。

```cpp
std::unique_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

```text
error: use of deleted function
```

很好，影印店被[拆了](https://www.nlma.gov.tw/)。你要白紙黑字寫個
`auto b = std::move(a);`，表示對，我就是吃飽太閒，我他媽從七樓走下來這一趟就是為了送影印店老闆一間[房子](https://www.591.com.tw/)，`a`
才會再空一次。這個我相當滿意，C++11 加了這麼多東西我甚至覺得這個最像人寫的，我要是有一間房子，過戶的時候希望你們多少問一下我的意見，尤其我上一句才剛講完我只要印一張。來試試看[共享指標](https://eel.is/c++draft/util.smartptr.shared)。

```cpp
std::shared_ptr<int> a(new int(42));
auto b = a;
*b = 0;
```

這次 `a` 還在，`*a` 是 0，`a.use_count()`
是 2。老闆來幫我開門，說啊你怎麼這麼晚才回來，[管委會](https://zh.wikipedia.org/zh-tw/%E5%85%AC%E5%AF%93%E5%A4%A7%E5%BB%88%E7%AE%A1%E7%90%86%E5%A7%94%E5%93%A1%E6%9C%83)剛來收管理費我先墊了，你再 LINE
Pay 一半給我。我說你等一下，我剛剛付你一塊錢，你他媽憑什麼覺得這間房子有一半是你的。我現在一肚子火要是呼叫了
`a.reset()`，他還要跟我說聲謝謝，因為現在整間都他的了。筆者決定在我滾出去以前再拿權狀去印一次，這次麻煩稍微有點職業操。！守，不要他媽每印一張我的戶口名簿上就多一個人。

```cpp
std::weak_ptr<int> w = a;
a.reset();
std::cout << w.expired();
b.reset();
std::cout << w.expired();
```

印出 `01`。我滾出去他還沒過期，老闆也滾出去他才過期。`weak_ptr`
非常適合拿來當[房仲](https://www.sinyi.com.tw/)，三不五時打電話來問林先生不好意思請問您那間房子還在嗎，至於房子到底幾個人持有，關他[屌](https://zh.wikipedia.org/zh-tw/%E9%98%B4%E8%8C%8E)事。這東西一般翻成弱指標，我是覺得既然你們把上面那幾位翻成智慧指標，這一位還特別註明自己比較弱，那很顯然就該叫[弱智](https://icd.who.int/browse10/2019/en#/F70)指標。寫到這邊我才想到，啊我一開始問的那個 42 咧，講了老半天怎麼沒一個能印 42 給我。

```cpp
std::indirect<int> a(42);
auto b = a;
*b = 0;
std::cout << *a << ' ' << *b;
```

`42 0`。感謝 C++26 的[標準間接](https://eel.is/c++draft/indirect)，這傢伙長得跟前面幾位差不多，包在裡面的東西是按值複製的。我拿一張權狀進去，走出來一看，隔壁他媽又蓋了一棟。筆者特地捲回去看了一下，上面這幾坨程式碼從第二行開始都長一樣。假設你們公司有個函式叫
`getHouse()`，你用 `auto` 接它的回傳值，點進去看回傳型別也是 `auto`，再往裡面點一層又一個
`auto`。謝謝你幫我省下打型別的時間，我現在要沿著這條街[挨家挨戶按電鈴](https://www.dgbas.gov.tw/)問一下，請問我住這裡嗎。

### 你們三位要不要先對一下答案

然後我就很好奇上面那個 `use_count()` 到底是怎麼算的。我把影印店老闆趕出去，剩我一個。

```cpp
std::shared_ptr<int> p(new int(42));
```

請問裡面那兩個數字，強參考計數跟弱參考計數，現在各是多少。筆者覺得這題出得有點[侮辱](https://www.ptt.cc/bbs/Gossiping/index.html)人，我只寫一行程式碼，一支共享指標，連半支弱指標都沒寫，當然是 1 跟 0。這邊我只跑了 GCC，另外兩家懶得裝了直接翻原始碼，[GNU](https://github.com/gcc-mirror/gcc/blob/78d4ac73dd391005b895a6148cd9831e28e1208b/libstdc++-v3/include/bits/shared_ptr_base.h#L124-L129)
把這兩個數字初始化成
`_M_use_count(1), _M_weak_count(1)`，[微軟](https://github.com/microsoft/STL/blob/7581ffdf333eb8d85f5daf254687a0cc332f9336/stl/inc/memory#L1126-L1146)
那邊是 `_Uses = 1` 跟 `_Weaks = 1`，我正想說去看看
[LLVM](https://zh.wikipedia.org/zh-tw/%E9%BE%99_%28%E8%A5%BF%E6%96%B9%29) 的
[libc++](https://github.com/llvm/llvm-project/blob/5bca984817bd2a1d2ec35027d139f1048d361a61/libcxx/include/__memory/shared_count.h#L45-L87)
能不能幫我爭口氣，點進去一看。

```text
0 0
```

幹，我寫一行程式碼，三家全猜錯。前兩家只要還有人持有這東西，就先在弱參考計數那邊占一個位子，等最後一位屋主搬走才讓出來，免得房子還在，[控制](https://learn.microsoft.com/zh-tw/windows/win32/uxguide/winenv-ctrl-panels)區塊先被拆掉。LLVM 那兩個數字各少存了 1，等你呼叫
`use_count()`
他再加 1 還你，所以你從外面問這三位，三個人口供倒是出奇的一致，都說 1。真正害我笑出來的是我在裡面搜了一下
`zero`。

```cpp
if (__libcpp_atomic_refcount_decrement(__shared_owners_) == -1) {
    __on_zero_shared();
    return true;
}
```

`-1`，`__on_zero_shared`。這個[雞掰](https://zh.wikipedia.org/zh-tw/%E9%98%B4%E9%81%93)函式名稱跟這個[雞掰](https://zh.wikipedia.org/zh-tw/%E9%98%B4%E9%81%93)數字靠得實在太近，我根本還沒打算翻譯，我的眼睛就已經自動唸成如果屋內人數等於負一人，請呼叫當屋內有零個人的時候™。很顯然你們這樣算完全正確，我現在比較好奇你們面試有沒有考國小數學應用題。一輛公車上有零個人，靠站下去一個人，請問車上還剩幾個人。答，沒人了，剛剛下車的是司機。

### 我要怎麼證明我是我

寫到這裡筆者發現一個邏輯[漏洞](https://www.cve.org/)，既然我可以幫一個剛 `new` 出來的東西套一層
`shared_ptr`，那我幹嘛不幫我自己套一層。很顯然拿 `this` 直接去生一支新的 `shared_ptr`
是很白痴的行為，兩個獨立的控制區塊，到時候一人來拆一次我家。所以碗糕 21 特地幫我發明了
[`std::enable_shared_from_this`](https://eel.is/c++draft/util.smartptr.enab#7)，標準啟用從這個共享。你要共享一個我，得先讓我繼承一個啟用從我共享的我。我照著文件寫了一個我。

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

我在我自己的建構子裡面要一支指向我自己的[共享](https://www.youbike.com.tw/)指標，他丟一個[壞掉的弱智指標](https://eel.is/c++draft/util.smartptr.shared.const#27)出來。你在罵誰啊，我從頭到尾都是跟你要共享指標，你跟我講你內部是用弱指標實作的。我他媽去早餐店點一份蛋餅，你做不出來，你端個盤子出來跟我說雞不下蛋。等我建構完再問一次，我確實是我。這邊我還特地在出生的時候留了一份
`weak_from_this()`
當[出生證明](https://www.ris.gov.tw/)，可惜要等外面那支共享指標認領完，我身上這支弱指標才有用，先前複製出去那支空的哪管你後來怎樣。搞到現在我人活得好好的，你問我過期了沒，我說還沒，你叫我出示出生證明，過期了。

### 查個員工編號

等到出去[找工作](https://www.104.com.tw/)才發現，上面那些東西全學完了，你連同事的程式碼裡哪個是指標都不見得認得出來。我懶得為了寫一篇罵碗糕 21 的文章把下面這幾套東西全編譯一遍，這邊只翻了文件跟原始碼。[增強](https://www.boost.org/doc/libs/latest/libs/smart_ptr/doc/html/smart_ptr.html)有一個
`scoped_ptr`，這種是權狀要跟遺體一起火化的，連搬都不准搬，你得死在這裡。你們家有一整排人可以用
`scoped_array`，另外也有 `shared_ptr` 跟
`weak_ptr`，不想另外弄個計數器，你可以自己寫好增減參考計數的函式，再用 `intrusive_ptr`
入侵一下被指的那個東西。還有個
`local_shared_ptr`，在地共享指標，同一條執行緒上的人跟著同一條[線](https://www.singer.com/)坐一桌，這桌對外算一個人。很顯然這個東西可以拿來買團體票，雖然我覺得售票員不一定會同意。

[虛幻](https://dev.epicgames.com/documentation/en-us/unreal-engine/smart-pointers-in-unreal-engine)的
`TSharedPtr` 可以是空的，`TSharedRef` 不准是空的。啊我做遊戲，遊戲裡有個
`UObject`，可以借我用一下你這個智慧指標嗎。不行，出門左轉，[物件指標](https://dev.epicgames.com/documentation/en-us/unreal-engine/object-pointers-in-unreal-engine)，`TObjectPtr`、`TWeakObjectPtr`、`TStrongObjectPtr`。有件事很好玩，你在一個
`UObject` 裡面放個 `TStrongObjectPtr`
指著自己，垃圾回收器就收不走你了。我在你們遊戲裡當個垃圾，臨死之前還要注意一下手指頭指哪裡。建議下次做殭屍遊戲不用那麼辛苦寫一大坨復活的邏輯，發給每個人一隻手叫他指著自己就好。[垃圾車](https://www.dep.gov.taipei/)放著少女的祈禱開過來，看了一眼說不好意思這個還有人要。誰要。他自己要。然後就開走了。

接著我打開了可愛™，也就是 [Qt](https://doc.qt.io/qt-6/qsharedpointer.html)，看到了
`QScopedPointer`、`QSharedPointer`、`QWeakPointer`，還有一個名字取得有夠智障的
[QPointer](https://doc.qt.io/qt-6/qpointer.html)。他盯著一個
`QObject`，人家死了他就自動把自己清空。這個功能能不能提供給上面那個房仲，我家都拆掉兩年了他還在打電話來。

筆者看到這邊本來已經有點懶得靠北了，直到我看到 `QSharedDataPointer`
[文件](https://doc.qt.io/qt-6/qshareddatapointer.html#implicit-vs-explicit-sharing)裡舉的例子，麻煩各位自己點進去看，免得以為我在唬爛。他們寫了一個員工類別，員工編號 1001，名字叫
[Albrecht Durer](https://www.nationalgallery.org.uk/artists/albrecht-durer)，把這位員工複製一份，挑其中一個改名叫
[Hans Holbein](https://www.nationalgallery.org.uk/artists/hans-holbein-the-younger)，公司就出現兩個名字不一樣的 1001 號員工。文件也覺得這樣好像不太對，說你如果真的要請新人，可以順便把員工編號也改一下。你如果只是想幫這個人改名字，建議換成
`QExplicitlySharedDataPointer`，這樣隨便挑一個改名，另一個就會跟著改。幹，這兩個人都死四百多年了，還要被你們挖出來示範什麼叫同工同號。前面那個叫[隱式](https://implicit.harvard.edu/implicit/)共享，用了一種叫
[COW](https://www.milkshoptea.com/)
的技術，寫入的時候才複製一份給你。我順手翻了一下他的[箭頭](https://github.com/qt/qtbase/blob/2ad23cd72d5f122f88ce95792a4323d639c27d25/src/corelib/tools/qshareddata.h#L41-L52)。

```cpp
T *operator->() { detach(); return d.get(); }
```

我拿一支非 `const` 的 `QSharedDataPointer`
跟別人共享這份員工資料，什麼都沒打算改，我只是除錯的時候想把員工編號印出來看一下，寫了個
`p->id`，他媽的光打完那一槓跟一個大於符號就已經幫我 `detach()`
了。說是寫入時複製，我懷疑這個寫指的是我在編輯器裡寫了一個箭頭。我他媽問一下你是不是 1001 號而已，你怎麼又請了一個人。建議用可愛開發的人事系統一律禁止主管在裁員期間查閱資遣名單，我怕你們裁了一個早上，中午人比早上還多。

### 有房子，啊不知道在哪

寫到這裡才想起來我本來是要罵碗糕 21 的，怎麼跑去挖兩個德國畫家的墳。繼續看標準函式庫裡 `shared_ptr`
這個老番顛。我現在一間房子都不給他，兩支都是空指標，我倒要看看你他媽還能空出什麼花樣。

```cpp
int* p = nullptr;
std::shared_ptr<int> a(nullptr);
std::shared_ptr<int> b(p);
```

筆者餵了甲乙兩支智慧指標各一個空指標，乙的路途比較遙遠，中間在一個叫 `p`
的變數那邊[轉](https://www.taiwanbus.tw/)了一次車。`a == b` 是真，兩位也都等於
`nullptr`，問一下現在各有幾個人在用，`a.use_count()` 是 0，`b.use_count()`
是 1。很顯然我有點以貌取人了，這東西確實有點智慧，他甚至知道我給他的這個空指標是[全新的](https://eel.is/c++draft/util.smartptr.shared.const#1)還是[二手的](https://eel.is/c++draft/util.smartptr.shared.const#7)。然後我繼續往下看[標準原文](https://eel.is/c++draft/util.smartptr.shared.const#17)，筆者保證接下來這句話一個字都沒唬爛。

[![標準允許空的共享指標存放非空指標](/images/posts/how-wg21-poop/shared.png){width="630"}](/images/posts/how-wg21-poop/shared.png)

> [這個建構子允許你建立一個空的共享指標實例，裡面存著一支非空指標。](https://eel.is/c++draft/util.smartptr.shared.const#17)

我讀了三遍，覺得可能是筆者[英文程度](https://ielts.org/)不太好，決定直接試試看。

```cpp
int x = 42;
std::shared_ptr<int> a(std::shared_ptr<int>{}, &x);
std::shared_ptr<int> b(std::make_shared<int>(42), nullptr);
```

第一個我給他一間房子的[地址](https://whatismyipaddress.com/)，房子是我的，沒過戶給他。第二個我真的買了一間房子給他，沒跟他講在哪。本來我還想各寫一行
`if` 判斷這兩個人有沒有房子，後來我發現這個 `if`
滿有意思的，他不管你有幾間房子，也不管你有幾張權狀，他只管你知不知道一個門牌號碼。

```text
bool(a)    a.use_count()
1          0
bool(b)    b.use_count()
0          1
```

所以哪天你在路上看到一支共享指標躺在騎樓，問你可不可以給他五十塊吃飯，你千萬不要以為他真的一無所有。他可能只是忘了自己[家住哪裡](https://www.591.com.tw/)。不過碗糕 21 在這裡做得非常[人性化](https://www.renaissance.com/)，考慮到乙自己一個人可能沒辦法解決這個問題，又幫他安排了一支[弱智指標](https://eel.is/c++draft/util.smartptr.weak.obs)。

```cpp
std::weak_ptr<int> w = b;
auto p = w.lock();
```

來問一下弱智指標，你過期了嗎，`w.expired()`，還沒。那你[鎖](https://www.yalehome.com/tw/zh-tw)一下試試看，鎖完的
`p` 轉成 `bool`
是 0，筆者想說是不是沒[鎖](https://zh.wikipedia.org/zh-tw/%E8%B2%9E%E6%93%8D%E5%B8%B6)好，看了一眼
`p.use_count()`。2。我剛看到這個 2 還以為我他媽 `lock()`
呼叫了兩次，回去看一遍才想起來，有個人找不到家，我幫他叫了個鎖匠。鎖匠問你家在哪裡，他說啊我就不知道，我知道還叫你來。只能說這個鎖開得相當成功，現在有兩個屋主[找不到家](https://maps.google.com.tw/)了。

### 洗錢

很顯然 `shared_ptr`
把[存起來的指標跟所有權](https://eel.is/c++draft/util.smartptr.shared.obs)分開管有它的用途，像我手上有一個大物件，假設是一頭大[象](https://zh.wikipedia.org/zh-tw/%E8%B1%A1_%28%E4%B8%AD%E5%9C%8B%E8%B1%A1%E6%A3%8B%29)，我可以保有整頭大象的所有權，單獨給你一個成員的位址，譬如象鼻子，這我甚至覺得很好用。我不懂的是你寫標準的時候分得這麼清楚，輪到我看文件你跟我說這支是[空](https://doc.rust-lang.org/std/option/)的，輪到我寫
`if`
你又跟我說這支是[真](https://www.realme.com/tw/)的。我很討厭 C++ 的一點就是，我本來只有一個字不確定是什麼意思，我跑去查這個字的定義，查完連國小學的那幾個字我都不太確定了。

比方說
[`std::launder`](https://eel.is/c++draft/ptr.launder)，標準[洗](https://www.panasonic.com/tw/)[錢](https://www.cbc.gov.tw/)。實際上那個地方得先有一個符合條件的物件，你才有辦法用這東西拿到指向那個物件的指標，不能拿一塊空地就直接洗出一間[套](https://www.jissbon.com/)房來。我原本覺得拿洗錢這個翻譯出來講有點低級，後來筆者在
[P0593R2](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2018/p0593r2.html)
裡面搜了一下 launder。

> std::bless to change the type, followed by std::launder
>
> 先用標準祝福改變型別，接著進行標準洗錢。

幹，寫 C++ 還要找[牧師](https://hearthstone.blizzard.com/zh-tw/news/13154925)。各位先別急著打開[微軟大戰程式碼](https://code.visualstudio.com/)幫自己的指標開[光](https://www.lighting.philips.com.tw/)，這個名字沒進標準。考慮到這個功能可能涉及宗教敏感議題，我趕快去翻了一下這份提案後來的版本。

[![提案修訂紀錄裡的 bless 和 start_lifetime_as](/images/posts/how-wg21-poop/wash.png){width="650"}](/images/posts/how-wg21-poop/wash.png)

> [有型別參數的祝福被改名了](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2019/p0593r5.html)

叫 `std::start_lifetime_as<T>`，以 T 的身分展開新的人生。這他媽還不是投胎。

## 你們開會的時候聽得到對方講話嗎

```cpp
constexpr bool ask() {
    return std::is_constant_evaluated();
}
```

筆者想說既然你們這群人連我有沒有朋友都能在編譯的時候判斷，問個編譯器自己的問題應該不會太難。請問我現在有在做常數求值嗎。我在
`main` 裡面問了四次。

```cpp
bool a = ask();
const bool b = ask();
const double c = ask();
static double d = ask();
```

印出 `0 1 0 1`。第一次他說沒有，我怕他改口供，把口供設成唯讀，口供就變了。嫌 `bool`
太小，幫他換了一張大一點的[紙](https://zh.wikipedia.org/zh-tw/%E8%A1%9B%E7%94%9F%E7%B4%99)，口供又變了。最後把
`const` 換成剛剛在隔壁撿到的
`static`，口供他媽又變了。到底哪些初始化要做常數求值，建議各位自行欣賞[這坨屎](https://timsong-cpp.github.io/cppwp/n4950/expr.const#19)，筆者先去旁邊放空一下。

然後我寫了個
`if constexpr (std::is_constant_evaluated())`，GCC 跟我講這裡不用問了，永遠是 true。因為
`if constexpr`
要求編譯器在編譯期把條件算出來，於是編譯器就在編譯期問自己現在是不是編譯期。我打家裡的[市話](https://www.whitehouse.gov/about-the-white-house/air-force-one/)問我媽在不在家，接電話的是[我媽](https://store.steampowered.com/app/4147820/%E4%BD%A0%E5%A6%88/)。很顯然這裡用普通的
`if` 就好，到這邊為止我都還覺得是我白痴。然後我去看了碗糕 21 的
[P1938R3](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2021/p1938r3.html)。

> despite being adopted at the same meeting, these features interact poorly with each other
>
> 這些功能雖然是在同一場會議上通過的，搭在一起卻很難用。

這邊講的是 `consteval` 跟
`std::is_constant_evaluated()`，2018 年在[聖地牙哥](https://zoo.sandiegozoo.org/)同一場會議通過的兩個東西，湊在一起一坨屎。我本來覺得操屁屁裡面有兩坨屎互相不認識滿正常的，前面那個大便的人搞不好早就他媽[退休](https://www.bli.gov.tw/)了，後面的人打去他以前辦公室，對方接起來說不好意思喔，這一間現在改成公廁了。你們這個同一場會議是三小？我很好奇你們開會那張圓桌半徑到底多長，聖地牙哥中間是不是隔了一個太平洋，坐東邊那位說我這個函式可以判斷你是不是在做常數求值，等聲波傳到西邊的時候，西邊那幾位已經吃完便當簽好名收一收去機場了。

C++23 又加了 `if consteval`。筆者還在這份提案的第 4.4 節找到他們討論要不要在 `consteval`
外面加一對小括號的表決結果，2 人贊成，3 人中立，15 人反對，其中 5 人強烈反對。

[![要不要加小括號的意向表決結果](/images/posts/how-wg21-poop/proposal.png){width="650"}](/images/posts/how-wg21-poop/proposal.png)

> [強烈反對加括號的請舉手](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2021/p1938r3.html#why-braces)

我他媽寫這篇文章之前怎麼也想不到，我對吸加加的恨還比不上這五個人對一對小括號的恨。啊你們也知道多一對括號會出事喔。想想也是，我在
`call`
外面加個括號連朋友都不見了，你在一間坐滿 吸加加工程師的會議室裡面當著大家的面說我現在要幫這個東西加個括號，跟你站在人群中間掏出一顆[手榴彈](https://zh.wikipedia.org/zh-tw/86%E5%BC%8F%E6%89%8B%E6%A6%B4%E5%BD%88)說來我剝個[橘子](https://www.gamania.com/)給大家吃有什麼兩樣。關於這個[投票](https://www.cec.gov.tw/)筆者也有個建議，你們願不願意試試看用自己寫的標準函式庫來統計[投票](https://www.cec.gov.tw/)結果，搞不好以後開會就不用在那邊嘴砲那麼久了。

```cpp
std::optional<bool> vote = false;
if (vote) std::cout << "同意\n";
if (vote == false) std::cout << "反對\n";
```

```text
同意
反對
```

我只投了一票反對，兩個意見都幫我採納了，充分尊重了我根本沒發表過的那個意見。這個叫做[可選的](https://www.taifex.com.tw/)[布林](https://eel.is/c++draft/optional.observe)的東西，直接擺進
`if` 是問你有沒有投票，拿去跟 `false` 比才是問你投的是不是反對票。以前我一直覺得會寫
`if (xxx == true)` 的人根本就是腦袋裝屎，現在我跟他們道歉，搞不好人家寫這行的時候真的很想知道 `xxx`
是不是 true。我又看了一下我寫的這兩個 `if`，第一個應該是主席寫的，第二個才是我寫的。

## 要求要求

筆者本來還想問你們這個[會](https://www.zoom.com/zh-tw/)一般人可不可以去旁聽，有沒有什麼要求。我照你們的標準寫了一個非常陽春的會議系統™，為了讓會議能順利進行，多少要限制一下什麼人可以來開會。比方說這個人得有能力提出更多要求，不然手上這幾個要求處理完了，大家沒事幹怎麼辦。

```cpp
template<class T>
    requires requires(T t) { t.requires_more(); }
void meeting(T t) { t.requires_more(); }
```

要求要求你有能力提出更多要求。我以前每次看到 `requires requires`
都很想把後面那個刪掉，跟有人傳 LINE 問我你你明天幾點來差不多，我明明知道他在問我明天幾點來，還是很想回他我我明天八點來。後來想想你們這個語言他媽都敢賣 227 瑞士法郎了，我多打兩個字是會怎樣，[我我](https://zh.wikipedia.org/zh-tw/%E5%8F%A3%E5%90%83)我我明天八點來。

```cpp
template<class T>
    requires requires(T t) {
        requires requires { t.requires_more(); };
    }
void meeting(T t) { t.requires_more(); }
```

過了。外面那個要求後面接了一個[要求運算式](https://eel.is/c++draft/expr.prim.req)，要求運算式裡面又寫了一個巢狀要求，要求另一個要求運算式成立。筆者幫與會人員寫了一個
`void requires_more()`，裡面印 `ok`，把這個人送進去開會，印了一個
`ok`。這跟我平常開的會倒是滿像的，四個主管輪流過來問你有沒有能力提出自己的意見，你說有，主管說有就好，又沒問你什麼意見。輪到你發言的時候你說了一聲好，然後就開始發[便當](https://www.railway.gov.tw/)。

```cpp
struct Lunch {
    explicit(false) Lunch(int n) { std::cout << n; }
};

Lunch l = 10;
```

印出 10。`explicit(false)`
照我的理解就是[明確](https://eel.is/c++draft/dcl.fct.spec)告訴你，我這個建構子可以拿來做[隱式](https://icook.tw/)轉型。你要是覺得筆者這樣翻譯很智障，可以把
`explicit(false)` 整個刪掉，便當照吃，你如果手滑只刪了後面的
`(false)`，便當沒了。我現在有點擔心各位看到這邊還是不知道 C++ 到底要怎麼學，筆者在這邊提供一個我自己覺得滿無腦的方法。開一個新檔案，檔名叫《每次我沒飯吃的時候括號都長怎樣》，把這篇文章裡面所有沒飯吃的地方截圖貼上去。下次又有人來推銷什麼[顯式](https://www.aoc.com/)轉型還是統一初始化，印一份給他勾，今天打算餓死我哪幾個同事。

接下來得把剛才的表決結果寫進會議紀錄。考慮到有人可能會在散會以後偷改票數，筆者決定把這個東西設成唯讀。

```cpp
struct Minutes {
    mutable int votes = 0;
};

const Minutes m;
++m.votes;
```

沒問題，[會議紀錄](https://eel.is/c++draft/dcl.stc)是唯讀的，票數可以改。我覺得寫到這裡各位應該都很清楚什麼時候該用
`mutable` 了，筆者也懶得再舉什麼快取命中次數那種白痴例子。唯一美中不足的地方是那個 `++`
太顯眼。你想想看，坐最後一排的人拿手機拍下來丟到群組，欸你看他們在那邊幫自己加票耶。怎麼辦。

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

印出 7。以上是一整份拿 GNU 編譯器大集合開 `-std=c++20 -pedantic-errors`
編譯通過的操屁屁原始檔，筆者沒有把上面藏了三十幾行 `#define` 的部分裁掉，開頭那個 `%:include`
也不是我貼錯檔案貼到 JSP。`and_eq`、`or_eq`、`xor_eq` 分別是 `&=`、`|=`、`^=`，`not_eq` 是
`!=`，前面再加個
`not`，如果票數不不等於 7。至於這個百分比符號加冒號跟左右兩邊那對尖括號，建議各位自己去欣賞標準的[替代代幣](https://eel.is/c++draft/lex.digraph)。我本來對你們在 C++ 裡養這麼多種寫法很有意見，尤其是把已經短到剩兩個字元的
`!=` 寫成 `not_eq`
這種疑似靠敲鍵盤發電的行為。直到我發現我剛剛把 3 票反對改成 7 票反對，我同事整份原始碼抓下來按了半天 Ctrl+F，連一個加號都找不到。

你他媽[看清楚一點](https://www.owndays.com/tw/zh_tw)，哪裡有加票。

## 刪了啦

看完以上內容筆者心情十分[沉重](https://zh.wikipedia.org/zh-tw/%E9%A9%AC%E9%87%8C%E4%BA%9A%E7%BA%B3%E6%B5%B7%E6%B2%9F)，覺得這份標準不應該繼續放在我的[硬碟](https://www.westerndigital.com/)上，畢竟現在拜大型語言模型所賜，儲存空間貴得要死。趁我還有力氣，先把這兩千多頁紙[搬走](https://www.lalamove.com/zh-tw/)。

```cpp
struct Paper {
    Paper() = default;
    Paper(const Paper&) { std::cout << "copy\n"; }
    Paper(Paper&&) { std::cout << "move\n"; }
};

const Paper a;
Paper b = std::move(a);
```

印出 `copy`。這個 [`std::move`](https://eel.is/c++draft/forward) 幫我轉出一個
`const Paper&&`，`Paper&&`
接不了，跑去呼叫複製建構子。很好，現在我有兩坨屎了。我想說假設我現在打電話叫搬家公司來幫我搬[冰箱](https://www.panasonic.com/tw/)，師傅一進門看到冰箱上面貼了一張禁止移動，就直接照著我這台冰箱在隔壁廚房做了一台一模一樣的，做完還跟我收錢。我打去客訴，客服說先生這邊有查到師傅確實有執行移動喔，這邊有師傅上傳的移動紀錄。我說你他媽眼睛張開來看，這兩間廚房是不是一間各有一台冰箱，客服說那先生您稍等一下，這邊幫您轉接負責[複製](https://www.xerox.com/)的師傅。算了，刪掉好了。

```cpp
std::vector<std::string> files{"C++.pdf"};
auto end = std::remove(files.begin(), files.end(), "C++.pdf");
std::cout << end - files.begin() << ' ' << files.size();
```

印出
`0 1`。[刪完](https://timsong-cpp.github.io/cppwp/n4950/alg.remove)以後有效範圍裡剩零個元素，容器大小是 1。很顯然你只給他兩個迭代器，他也不知道要怎麼幫你把容器縮小，你還要自己
[`erase`](https://www.staedtler.com/intl/en/products/pencils-and-accessories/erasers/)
一下，或是從 C++20 開始直接用
[`std::erase`](https://en.cppreference.com/cpp/container/vector/erase2)。我現在對這東西的期待已經低到什麼程度呢，我看到那個 0 的時候其實還滿高興的，至少他知道我要刪哪一個。然後我在硬碟上開了個空檔案叫
`C++.pdf`，畢竟我也沒白痴到真的匯 227 瑞士法郎給你們。

```cpp
std::remove("C++.pdf");
```

檔案不見了。我想說國際電工委員會總算幹了一件人幹的事，點進去一看，這個我叫他幹嘛他就幹嘛的函式是
[C 語言](https://en.cppreference.com/cpp/io/c/remove)的。

## 筆者對 C++ 的期望

我知道一定有人要講，啊你這個就英文硬翻啊，誰他媽會把 destructor 翻成[毀滅者](https://www.imdb.com/title/tt1742334/)，誰會管 weak
pointer 叫[弱智](https://icd.who.int/browse/2026-01/mms/en#605267007)指標，`move` 就是個
[cast](https://developers.google.com/cast?hl=zh-tw)，`remove` 的回傳值你自己不用，`optional`
沒有值跟有一個值叫做 `false`
你也分不清楚，你他媽 吸加加寫成這副鳥樣還好意思出來靠北別人。很顯然我分得清楚，不然上面這一萬多個字是我家那隻被削掉耳朵的[貓](https://zh.wikipedia.org/zh-tw/%E6%95%B8%E6%93%9A%E6%A9%9F)用屁股打的嗎。

我覺得吸加加最雞掰的地方就是特別容易幫自己[洗地](https://www.dyson.tw/)。上面隨便挑一行程式碼出來我都可以坐在這裡幫他辯護半小時，甚至可以翻出一篇十幾年前的論文證明當年有一群人想出了一個比現在還要智障的辦法，被這群人英勇地否決了。問題是你們這群人每次開會只要吃吃看這次拉的屎跟上次拉的屎哪一坨比較難吃，挑一坨比較好吃的加進去，散會各自回家。我他媽開一個空白的
[C](https://isocpp.org/)
[加加](https://www.disneyplus.com/zh-tw)原始檔要吃歷屆冠軍。你現在舉一千個例子跟我講 `shared_ptr`
的別名建構子有多好用，我一千個都可以幫你按讚。來，剛才影印權狀那幾坨程式碼，第一行通通遮起來，告訴我
`auto b = a;` 跑完我他媽晚上要睡哪裡。你說啊這要看第一行寫什麼。我知道啊，我看了，你同事寫 `auto`。

就講便當這件事好了，假設我寫了一套幾百個人在用的函式庫，我發新版的時候把舊的建構子刪了，使用者來幹譙我，我認了。我改了函式名稱沒跟你講，你來幹譙我，我也認了。我幫你加一個[多載](https://www.railway.gov.tw/)，原本的函式還在，舊程式編譯過了，[連結](https://www.nintendo.com/us/amiibo/detail/link-rider-amiibo-the-legend-of-zelda-series/)過了，順利啟動，八個同事餓死了。這時候我上網發文問怎麼辦，底下八成會有人貼個連結跟我說這是完全符合標準的行為。我最好奇的是你們這些人看到有個白痴拿著一份標準在跟我解釋為什麼我同事沒便當吃的時候，到底會不會有那麼一點點不好意思。我今天跑進便當店廚房，在你們十個人的便當裡面一人拉一坨屎，你們幹譙我，我從口袋掏出一本《如何在便當裡面大便》，翻到第 109 頁跟你們說不好意思喔，這邊有寫我可以拉。你們再翻回去看封面，主編也是我。

我知道符合標準啊，我他媽這篇文就是在幹譙寫標準的人。

我本來打算在這邊寫一下我對 C++ 的期望，查了一下發現你們連期望都寫進標準函式庫了。[標準期望](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html)，隨 C++23 附贈一個標準[意外](https://www.cathaylife.com.tw/)。

```cpp
std::expected<int, int> a = 1;
std::expected<int, int> b = std::unexpected(1);
std::expected<int, int> c{std::unexpect, 1};
```

第一行我如願以償拿到 1，第二行我意外拿到 1，第三行我不期望拿到 1。後兩行都是錯誤，錯誤碼是 1。你去問
`a.value()`、`b.error()`、`c.error()`，三位異口同聲跟你說 1。我想說這個叫 `std::unexpected`
的東西以前他媽是個函式吧，怎麼睡一覺起來變類別模板了。結果還真的是，以前違反動態例外規格時會呼叫的那個老函式，C++11 就不建議用了，到
[C++17](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2016/p0003r4.html)
把它刪掉。我把這份期望的提案往下捲，看到第 3.36 節。

[![第 3.36 節「殭屍名字」](/images/posts/how-wg21-poop/dead.png){width="680"}](/images/posts/how-wg21-poop/dead.png)

> [殭屍](https://store.steampowered.com/app/3590/Plants_vs_Zombies_GOTY_Edition/)[名字](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html#%F0%9F%A7%9F%E2%80%8D%E2%99%82%EF%B8%8F)

我通常會建議各位幫小孩取名字的時候，盡量不要跟家裡剛過世沒幾年的親戚取一模一樣的名字，尤其這一老一小還都在做錯誤處理。很顯然他們 2021 年 4 月 6 號開電話會議的時候也討論過這個問題，建議各位有空去看一下他們寫的理由，筆者看完覺得自己格局真的太小了。他們大概的意思是，還在用舊東西的程式碼八成也不會升級到 C++23。

幹，你們居然也知道。

然後這個專門拿來裝錯誤的標準意外，2022 年 2 月剛通過的時候，你要拿裡面的錯誤得跟他要
`value()`。同一個錯誤裝進標準期望裡面，你得跟他要 `error()`。為了這件事他們又特地寫了一篇
[P2549R1](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p2549r1.html)，趁還沒端出來給我們吃以前改掉。這篇論文有一節的標題寫得非常真情流露。

> But we are already badly inconsistent!
>
> 可是我們早就不一致到靠北了！

我本來想把這個標題掛在文章最上面，後來想想沒必要，因為我發現我對 ISO/IEC
JTC1/SC22/WG21 的所有期望，他們自己早就一字不漏寫在了[第 3.28 節](https://www.open-std.org/jtc1/sc22/wg21/docs/papers/2022/p0323r12.html#void)，用來解釋一個叫做
`std::expected<void, E>` 的東西。

> nothing is expected, but an error could occur

我他媽都已經什麼都不指望了，居然還能出錯。

// このサイトは「1人のため」のサイトです。
// ここを書きかえるだけで中身が変わります。
// 写真は images フォルダに入れて、"images/ファイル名.jpg" のように書きます（空のままだと灰色の枠が出ます）。
// 「〇〇」や「（ここに…）」のところは、まだ中身が入っていない部分です。

const SITE = {
  name: "ゆりな",            // 呼び名（画面のあちこちに出ます）
  logo: "yurina",           // プロフィールページ上のロゴ文字
  team: "26Webチーム",
  color: "#d0607a",          // メインの色（封筒のシール・上のメニュー）
  bg: "#cfbfc3",             // 背景の色

  // ミニゲーム（みんな共通の「つなげて消す」パズル）。30秒あそぶと手紙がひらきます
  game: {
    title: `同じどうぶつをつなげて消そう！
30秒でハイスコアをめざしてね`,
  },

  // 手紙
  letter: {
    to: "ゆりなへ",
    body: `　まずは一年と半年お疲れ様でした！そして一緒にここまで辞めずにやってこれて良かったです！
　ゆりなには本当にもうなんとお礼を言ったらいいかと、お礼という言葉だけじゃたりないですね本当に。新規の時ももちろん喋ってたし関わりあったけど、めっちゃ仲いい！って訳じゃなかったよね多分。26になって、チーフサブチーフの関係になってまじで仲良くなったね！ゆりながこんなにも優秀で、面白くて、なんでも受け入れてくれて、間違いを正してくれて、愛を伝えてくれて、支えてくれる人だとは！！！ゆりながいなかったら、今早稲田祭が終わって26Web良かったねーって言ってる自分はいないと思います。想い出を振り返ろうと思ったけどいろんな想い出がありすぎて本当に濃かったなーーーとしか言いようが無くて。一番の思い出を発表します（思い出の変換については触れないで）。第一位はやっぱり今年のEFを隣で一緒に見れたことですね！一緒にやってきた、しかも最前線っていう言い方が正しいかわからないけど、少なくとも一番本気でWebチームやったといえる二人で並んで見れたことは一生の宝物になる思い出だなと思います。背中さすってくれてありがとう。
　くだらないラインから真剣なタスクのラインまで、全部ほぼ毎日！対応してくれてありがとう。りおが辞めるかもってなったときに仲介役やってくれてありがとう。変なくだらないレクにいつも来てくれてありがとう。5人中3人しか稼働してない中チーミきてくれてありがとう。新規のこと一緒に考えてくれてありがとう。あんま得意じゃないと思うのにチーム新歓来てくれてありがとう。こういうレクした方がいいかなって相談のってくれてありがとう。留学も絶対きついのにオンラインで登場してくれてありがとう。制作チェックに本気でやってくれてありがとう。意味わからないノリに一番にのってくれてありがとう。いつも一緒に笑ってくれてありがとう。素直に意見言ってくれてありがとう。一緒に同じとこではしってくれてありがとう。支えてくれてありがとう。Webチームに入ってくれてありがとう。私に出会ってくれてありがとう。大好きだよ！！！！`,
    from: "はなのより",
  },

  // 「〇〇を知る」を押すと出るページ（担当と制作物）
  works: {
    role: `新歓サイト制作
参加団体・参加者募集サイト制作
仮サイト制作
早稲田祭2026公式サイト制作
一番で唯一のサブチーフ`,
    items: [
      // link: "profile" にすると、このサイトのプロフィールページに進みます
      //       ほかのサイトに飛ばしたいときは "https://..." を書きます（空ならタップしても何もしません）
      // image: 制作物のスクリーンショット 例: "images/work-timetable.png"
      { title: "新歓サイトーホームページ", image: "images/work-shinkan-home.webp", link: "https://wasedasai.github.io/26-Shinkan/" },
      { title: "新歓サイトー新歓イベント", image: "images/work-shinkan-event.webp", link: "https://wasedasai.github.io/26-Shinkan/pages/event.html" },
      { title: "新歓サイトーよくある質問・お問い合わせ", image: "images/work-shinkan-question.webp", link: "https://wasedasai.github.io/26-Shinkan/pages/question.html" },
      { title: "新歓サイトー局紹介", image: "images/work-shinkan-division.webp", link: "https://wasedasai.github.io/26-Shinkan/pages/division.html" },
      { title: "参加団体・参加者募集サイトーホームページ", image: "images/work-sansan-home.webp", link: "https://wasedasai.github.io/2026-sansan/index.html" },
      { title: "参加団体・参加者募集サイトー募集の流れ", image: "images/work-sansan-flow.png", link: "https://wasedasai.github.io/2026-sansan/pages/flow.html" },
      { title: "参加団体・参加者募集サイトー企画紹介ページ", image: "images/work-sansan-kikaku.webp", link: "https://wasedasai.github.io/2026-sansan/pages/okumastage.html" },
      { title: "仮サイトーホームページ", image: "images/work-kari-home.png", link: "" },
      { title: "早稲田祭2026公式サイトーホームページ", image: "images/work-official-home.webp", link: "https://wasedasai.net/" },
      { title: "早稲田祭2026公式サイトーアクセスマップ", image: "images/work-official-welcome.webp", link: "https://wasedasai.net/welcome" },
      { title: "早稲田祭2026公式サイトーアーティストライブ", image: "images/work-official-artist.png", link: "https://wasedasai.net/artist" },
      { title: "早稲田祭2026公式サイトーメッセージ企画", image: "images/work-official-message.png", link: "https://wasedasai.net/message" },
      { title: "早稲田祭2026公式サイトーお問い合わせ", image: "images/work-official-contact.png", link: "https://wasedasai.net/contact" },
    ],
  },

};

// =========================================================================
// 図解ラグビー スタディアプリ データ管理ファイル
// ・テーマの順番を変えたい時は、{ id: ... } のブロックごと入れ替えてください。
// ・公開する時は isPublished: true に変更してください。
// =========================================================================

const STUDY_THEMES = [
  {
    id: "basic",
    title: "ラグビーの基本",
    isPublished: true, // true = 公開中 / false = 準備中（クリック不可）
    lessons: [
      {
        id: "basic-01",
        title: "人数",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/1.人数 (1).JPG",
          "/img/1.人数 (2).JPG",
          "/img/1.人数 (3).JPG",
        ],
        explanation:
          "ラグビーのプレイヤー数は1チームで15人。スクラムやラインアウトというセットプレーを担当し、身体が大きくてぶつかることが多いフォワード8人、パスやキックスキルが必要で、足が速いバックス7人で構成される。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [
          // {
          //   platform: "x", // "x" または "instagram"
          //   title: "【X】15人のポジション役割まとめ",
          //   url: "https://x.com/zukai_rugby"
          // },
          // {
          //   platform: "instagram",
          //   title: "【Instagram】FWとBKの違いを図解！",
          //   url: "https://www.instagram.com/"
          // }
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          // title: "【徹底解説】15人制ラグビーのポジションと人数の基本",
          // url: "https://www.youtube.com/channel/UCGEcylwCeBrQn1Jbqdkdz_g"
        }
      },
      {
        id: "basic-02",
        title: "自由さ",
        images: [
          "/img/2.自由さ (1).jpg",
          "/img/2.自由さ (2).jpg"
        ],
        explanation:
          "ラグビーはボールを持って走る（ラン）・投げる（パス）・蹴る（キック）など自由に攻めることができる。止めにくる相手に対して、手を使って弾き返したり（ハンドオフ）、身体を当てに行く（ヒット）こともできる。",
        // 関連動画が1つだけの場合の例（自動で横幅いっぱいの見やすいデザインになります）
        relatedVideos: [],
        youtubeVideo: null // YouTube動画がまだない場合は null
      },
      {
        id: "basic-03",
        title: "セットプレー",
        images: [
          "/img/3.セットプレー (1).jpg",
          "/img/3.セットプレー (2).jpg",
          "/img/3.セットプレー (3).jpg"
        ],
        explanation:
          "ラグビーでは、試合再開方法にセットプレーと言われるスクラム・ラインアウト（他キックオフ）がある。スクラムはFW8人全員が押し合い、ラインアウトではFWが空中でボールを奪い合う。",
        relatedVideos: [], // 関連動画がない場合は []
        youtubeVideo: null
      },
      {
        id: "basic-04",
        title: "ノックフォワード・スローフォワード",
        images: [
          "/img/4.ノックフォワード・スローフォワード (1).jpg",
          "/img/4.ノックフォワード・スローフォワード (2).jpg",
        ],
        explanation:
          "ラグビーはボールを前（厳密に言うと進行方向）に落とす、投げると反則となる。スクラムで相手ボールから再スタートする。",
        relatedVideos: [], // 関連動画がない場合は []
        youtubeVideo: null
      },
      {
        id: "basic-05",
        title: "陣取りゲーム",
        images: [
          "/img/5.キック基礎 (1).JPG",
          "/img/5.キック基礎 (2).JPG",
        ],
        explanation:
          "ラグビーは基本、陣取りゲームである。敵陣に入るため、キックを有効に使う。敵陣に入り込むため、あえてタッチに出す場合もある。",
        relatedVideos: [],
        youtubeVideo: null
      },
      {
        id: "basic-06",
        title: "得点",
        images: [
          "/img/6.得点.jpg"
        ],
        explanation:
          "ラグビーの得点の入り方は以下の4つ\n◯トライ：5点\n◯コンバージョンゴール（トライ後）：2点\n◯ペナルティゴール（ペナルティ後）：3点\n◯ドロップゴール（プレー中）：3点",
        relatedVideos: [],
        youtubeVideo: null
      }
    ]
  },

  // ==========================================
  // 2〜13：準備中のテーマ（公開する時に isPublished: true にし、lessons を追加）
  // ==========================================
  { 
    id: "ruck",
    title: "ラック",
    isPublished: true,
    lessons: [
      {
        id: "ruck-01",
        title: "ラックの成立条件",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/14.ラック (1).JPG",
          "/img/14.ラック (2).JPG",
          "/img/14.ラック (3).JPG",
          "/img/14.ラック (4).JPG",
        ],
        explanation:
          "タックルが起きるとボールを奪おうとするディフェンス側と守ろうとするアタック側のプレイヤーが集まり、ラックが形成される。ラックは両チームが1人以上組み合ったら成立する。ラック成立後はラック参加プレイヤーは手を使ってはいけない。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [
          // {
          //   platform: "x", // "x" または "instagram"
          //   title: "【X】15人のポジション役割まとめ",
          //   url: "https://x.com/zukai_rugby"
          // },
          // {
          //   platform: "instagram",
          //   title: "【Instagram】FWとBKの違いを図解！",
          //   url: "https://www.instagram.com/"
          // }
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          // title: "【徹底解説】15人制ラグビーのポジションと人数の基本",
          // url: "https://www.youtube.com/channel/UCGEcylwCeBrQn1Jbqdkdz_g"
        }
      },
      {
        id: "ruck-02",
        title: "ボールキャリア―の義務(ノットリリースザボール)",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/8.スチール (1).JPG",
          "/img/8.スチール (2).JPG",
          "/img/8.スチール (3).JPG",
          "/img/8.スチール (4).JPG",
        ],
        explanation:
          "タックルをされ、地面に倒れたらボールを離す(リリースをする)必要がある。ボールを離させない、あるいは離されたボールを奪うスチールというプレーがある。ボールを離さないとノットリリースザボールの反則となる。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [
          {
            platform: "x", // "x" または "instagram"
            title: "スチールとノットリリースザボール その1",
            url: "https://x.com/rugbyworldcup/status/1713310859009613917"
          },
          // {
          //   platform: "instagram",
          //   title: "【Instagram】FWとBKの違いを図解！",
          //   url: "https://www.instagram.com/"
          // }
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          title: "【ラグビールール】ラック（ブレイクダウン）の反則でよくある勘違い！ノットリリース・ハンド・ホールディングを徹底図解",
          url: "https://youtu.be/myQNJSu9bsg"
        }
      },
      {
        id: "ruck-03",
        title: "タックラーの義務(ノットロールアウェイ)",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/19.ノットロールアウェイ (1).jpg",
          "/img/19.ノットロールアウェイ (2).jpg",
          "/img/19.ノットロールアウェイ (3).jpg",
          "/img/19.ノットロールアウェイ (4).jpg",
        ],
        explanation:
          "タックルをした選手は、倒れたままボールが出てくるのを邪魔してはならない。タックラーは相手の球出しの邪魔にならないようにすぐその場から離れる(ロールアウェイ)必要があり、離れられない場合はノットロールアウェイの反則となる。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [
          {
            platform: "x", // "x" または "instagram"
            title: "ロールアウェイできず、相手にアドバンテージが出た場面",
            url: "https://x.com/AllBlacks/status/1810962414436839760"
          },
          {
            platform: "x",
            title: "ロールアウェイの成功例(青の21番)",
            url: "https://x.com/EnglandRugby/status/1987241999376798103"
          }
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          // title: "【徹底解説】15人制ラグビーのポジションと人数の基本",
          // url: "https://www.youtube.com/channel/UCGEcylwCeBrQn1Jbqdkdz_g"
        }
      },
      {
        id: "ruck-04",
        title: "タックラーの義務(ホールディング)",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/23.ホールディング (1).jpg",
          "/img/23.ホールディング (2).jpg",
          "/img/23.ホールディング (3).jpg",
        ],
        explanation:
          "タックルをした選手は、倒した相手をいったん離さなければならない。離さずに捕まえ続けているとホールディングの反則となる。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [
          {
            platform: "x", // "x" または "instagram"
            title: "セカンドタックラー(黒8番)がわかりやすくボールキャリアーを離してからスチールにいく場面",
            url: "https://x.com/premrugby/status/1716412992454037601"
          },
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          title: "【ラグビールール】ラック（ブレイクダウン）の反則でよくある勘違い！ノットリリース・ハンド・ホールディングを徹底図解",
          url: "https://youtu.be/myQNJSu9bsg"
        }
      },
      {
        id: "ruck-05",
        title: "ラックのオフサイドライン",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/20.ラックのオフサイドライン (1).JPG",
          "/img/20.ラックのオフサイドライン (2).JPG",
          "/img/20.ラックのオフサイドライン (3).JPG",
        ],
        explanation:
          "ラック形成後、各チーム最後尾のラック参加プレイヤーの足がオフサイドラインとなる。各チームはオフサイドラインを超えた位置でプレーしてはならない。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: null
      },
      {
        id: "ruck-06",
        title: "ボールに働きかけていい条件",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/22.倒れている状態① (1).jpg",
          "/img/22.倒れている状態① (2).jpg",
        ],
        explanation:
          "ラグビーにおける「倒れている状態」とは、膝（片方でも）か腰が地面についた状態、あるいは地面に倒れた人の上に膝か腰がついた状態である。倒れている選手は攻守に関わらず、ボールを持ったり、取ったりしてはならない。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: null
      },
      {
        id: "ruck-07",
        title: "ラックでのオーバーによるターンオーバー(カウンターラック)",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/31.ラックのオフサイドライン② (1).jpg",
          "/img/31.ラックのオフサイドライン② (2).jpg",
          "/img/31.ラックのオフサイドライン② (3).jpg",
        ],
        explanation:
          "ラック中は、各チーム最後尾のラック参加プレイヤーの足がオフサイドラインとなる。ディフェンス側がラックで相手を押せた場合、最後尾の足（オフサイドライン）が前に出るので、ボールを奪うことができる。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [
          {
            platform: "x", // "x" または "instagram"
            title: "カウンターラック特集",
            url: "https://x.com/JekOfficial/status/1683649120643485696"
          },
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: null
      },
      {
        id: "ruck-08",
        title: "タックルの成立条件とパイルアップ",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/35.タックル成立 (1).jpg",
          "/img/35.タックル成立 (2).jpg",
          "/img/35.タックル成立 (3).jpg",
          "/img/35.タックル成立 (4).jpg",
        ],
        explanation:
          "ラグビーにおける「倒れている状態」とは、膝（片方でも）か腰が地面についた状態、あるいは地面に倒れた人の上に膝か腰がついた状態である。倒れている選手は攻守に関わらず、ボールを持ったり、取ったりしてはならない。",
        // 関連動画（X・Instagram）※ない場合は [] にすれば枠ごと非表示になります
        relatedVideos: [
          {
            platform: "x", // "x" または "instagram"
            title: "ボールキャリアーをつかまえて、倒さずにパイルアップにしたシーン",
            url: "https://x.com/premrugby/status/1799018602940764332"
          },
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: null
      },
    ] },
  { 
    id: "advantage",
    title: "アドバンテージ",
    isPublished: true, 
    lessons: [
      {
        id: "advantage-01",
        title: "アドバンテージの基本",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/12.アドバンテージ (1).JPG",
          "/img/12.アドバンテージ (2).JPG",
          "/img/12.アドバンテージ (3).JPG",
        ],
        explanation:
          "ラグビーは反則が起きても、反則をもらった側のチームが有利な展開であれば、レフリーはプレーを止めず継続させる（アドバンテージという）。",
        relatedVideos: [],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          title: "アドバンテージの適用範囲について！反則の種類によってどう変わるか根拠も踏まえて説明しました！",
          url: "https://youtu.be/G1fm7uYF2NI"
        }
      },
      {
        id: "advantage-02",
        title: "アドバンテージ後の選択肢",
        images: [
          "/img/57.アドバンテージ 選択 (1).jpg",
          "/img/57.アドバンテージ 選択 (2).jpg",
          "/img/57.アドバンテージ 選択 (3).jpg",
          "/img/57.アドバンテージ 選択 (4).jpg",
        ],
        explanation:
          "アドバンテージ（相手の反則があって、有利になった状態）をもらってボールを保持している間は、ミスをしても相手の反則によって再びマイボールでスタートされる。よってキックパスをするなどリスクの高いプレーを選択するのが有効である。",
        relatedVideos: [
          {
            platform: "x", // "x" または "instagram"
            title: "パナソニックがモールでアドバンテージをもらって、キックパスのリスクをとったプレー",
            url: "https://x.com/Panasonic_WK/status/1487431599507767299"
          },
          {
            platform: "x", // "x" または "instagram"
            title: "日本アドバンテージをもらい、ドロップゴールのリスクをとったプレー",
            url: "https://x.com/JekOfficial/status/1790555414649770133"
          },
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          title: "アドバンテージの適用範囲について！反則の種類によってどう変わるか根拠も踏まえて説明しました！",
          url: "https://youtu.be/G1fm7uYF2NI"
        }
      },
      {
        id: "advantage-03",
        title: "アドバンテージの適用範囲",
        // 図解画像のパス（複数枚ならカンマ区切り、まだ無ければ [] にする）
        images: [
          "/img/101.アドバン適用範囲 (1).jpg",
          "/img/101.アドバン適用範囲 (2).jpg",
          "/img/101.アドバン適用範囲 (3).jpg",
          "/img/101.アドバン適用範囲 (4).jpg",
        ],
        explanation:
          "アドバンテージ適用の範囲は反則の種類によって異なる。ノックフォワードの場合は、スクラムで再開されるので適用範囲は狭く、10m程度前進すれば解消される。オフサイドなどの場合は、ペナルティキックで再開されるのでキックで前に出られる分、適用範囲が広い。",
        relatedVideos: [
          {
            platform: "x", // "x" または "instagram"
            title: "キャノンがノックフォワードアドバンテージをもらうも、前進したことでアドバンテージが解消されたシーン",
            url: "https://x.com/LeagueOne_JP/status/1997954356084383980"
          },
          {
            platform: "x", // "x" または "instagram"
            title: "オールブラックスがアドバンテージをもらうも、ミスが連発し反則に戻るシーン",
            url: "https://x.com/rugbyontnt/status/1860439968536989922"
          },
        ],
        // YouTube解説動画 ※ない場合は null にすれば枠ごと非表示になります
        youtubeVideo: {
          title: "アドバンテージの適用範囲について！反則の種類によってどう変わるか根拠も踏まえて説明しました！",
          url: "https://youtu.be/G1fm7uYF2NI"
        }
      },
    ] },
  { id: "scrum", title: "スクラム", isPublished: false, lessons: [] },
  { id: "lineout", title: "ラインアウト", isPublished: false, lessons: [] },
  { id: "kickoff", title: "キックオフ", isPublished: false, lessons: [] },
  { id: "inplay-kick", title: "インプレーキック", isPublished: false, lessons: [] },
  { id: "maul", title: "モール", isPublished: false, lessons: [] },
  { id: "pk-fk", title: "ペナルティキック・フリーキック", isPublished: false, lessons: [] },
  { id: "scoring-kick", title: "スコアリングキック", isPublished: false, lessons: [] },
  { id: "referee", title: "レフリー", isPublished: false, lessons: [] },
  { id: "try-area", title: "トライエリア", isPublished: false, lessons: [] },
  { id: "touchline", title: "タッチライン", isPublished: false, lessons: [] }
];
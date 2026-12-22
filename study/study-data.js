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
  { id: "scrum",
    title: "スクラム", 
    isPublished: true, 
    lessons: [
      {
      id: "scrum01",
      title: "スクラムのかけ声",
      images: [
        "/img/25.スクラム (1).JPG",
        "/img/25.スクラム (2).JPG",
        "/img/25.スクラム (3).JPG",
      ],
      explanation:"スクラムを組むときの掛け声は「クラウチ・バインド・セット」。\n立っている状態から、「クラウチ」でお互いに構えて姿勢を作り、「バインド」で相手の肩をつかみ、「セット」で相手に当たって組み合う。" ,
      relatedVideos: [],
      youtubeVideo:null
      },
      {
        id: "scrum04",
        title: "スクラム概要",
        images: [
          "/img/36.スクラム概要 (1).jpg",
          "/img/36.スクラム概要 (2).jpg",
          "/img/36.スクラム概要 (3).jpg",
          "/img/36.スクラム概要 (4).jpg",
      ],
        explanation:"スクラムはアタックの進行方向に対して基本的に左側から投入される。スクラムハーフが投入したら、前列の中心にいるフッカーがボールを後ろに蹴る。ディフェンス側は投入した瞬間に押すことができ、ボールを奪うことも可能である。" ,
        relatedVideos: [],
        youtubeVideo:null
      },
      {
        id: "scrum02",
        title: "スクラム時のオフサイドライン",
        images: [
          "/img/26.スクラム時のオフサイドライン (1).jpg",
          "/img/26.スクラム時のオフサイドライン (2).jpg",
          "/img/26.スクラム時のオフサイドライン (3).jpg",
      ],
        explanation:"スクラム時のオフサイドラインは攻守ともにスクラム最後尾のナンバーエイトの足から5m後方になる。ディフェンス側のスクラムハーフのオフサイドラインは、ボール投入側（付近）であればスクラムのセンターライン、もしくは味方ナンバーエイトの足になる。" ,
        relatedVideos: [
          {
          platform: "x", // "x" または "instagram"
          title: "オーストラリアのハーフのディフェンスのポジションによって、ディフェンスが成功した例",
          url: "https://x.com/JekOfficial/status/1968225127637950719"
          },
        ],
        youtubeVideo:null
      },
      {
        id: "scrum03",
        title: "スクラムからのアタック",
        images: [
          "/img/27.スクラムからのアタック (1).jpg",
          "/img/27.スクラムからのアタック (2).jpg",
          "/img/27.スクラムからのアタック (3).jpg",
        ],
        explanation:"グラウンド中央でのスクラムは、左右どちらにも攻めることができるのでアタックの選択肢は多い。ナンバーエイトとスクラムハーフがサインプレーなどで連携すると相手もディフェンスがしづらくなる。" ,
        relatedVideos: [
          {
          platform: "x", // "x" または "instagram"
          title: "センタースクラムからハーフが右に開いて、ナンバーエイトが左へ展開した例",
          url: "https://x.com/UrayasuDRocks/status/1736715640927645998"
          },
          {
          platform: "x", // "x" または "instagram"
          title: "センタースクラムからハーフが持ち出して、パスダミーを仕掛けて突破した例",
          url: "https://x.com/rugbyworldcupjp/status/1702783189020717068"
          },
          {
          platform: "x", // "x" または "instagram"
          title: "センタースクラムからフルバックが左から右へ移動し、内側へのパスで突破した例",
          url: "https://x.com/rugbykuronekoya/status/1672570769958633473"
          },
        ],
        youtubeVideo:null
      },
      {
        id: "scrum05",
        title: "アーリープッシュ",
        images: [
          "/img/90.アーリープッシュ (1).jpg",
          "/img/90.アーリープッシュ (2).jpg",
          "/img/90.アーリープッシュ (3).jpg",
          "/img/90.アーリープッシュ (4).jpg",
        ],
        explanation:"スクラムはボールが投入されるまで押してはならない。投入される前に押した場合、相手にフリーキックが与えられる。" ,
        relatedVideos: [

        ],
        youtubeVideo:null
      },
    ]
  },
  { id: "lineout",
    title: "ラインアウト",
    isPublished: true,
    lessons: [
      {
      id: "lineout01",
      title: "ラインアウトの人数",
      images: [
        "/img/34.ラインアウト人数 (1).jpg",
        "/img/34.ラインアウト人数 (2).jpg",
        "/img/34.ラインアウト人数 (3).jpg",
      ],
      explanation: "ラインアウトの参加人数はアタック側が自由に決めて良い（最低2人から）。ディフェンス側はアタック側が決めた人数以下にしなければならない。ディフェンス側が多く参加した場合、反則となりフリーキックが与えられる。",
      relatedVideos: [],
      youtubeVideo:null
      },
      {
      id: "lineout02",
      title: "ラインアウトの立ち位置",
      images: [
        "/img/29.ラインアウト立ち位置 (1).JPG",
        "/img/29.ラインアウト立ち位置 (2).JPG",
      ],
      explanation: "ラインアウト時のオフサイドラインは攻守ともにボールを投入するラインから10m後方になる。両チームともレシーバーを設置でき、味方から2m離れた位置に立たせることができる。ただし立てる位置は5mラインと15mラインの間である。",
      relatedVideos: [],
      youtubeVideo:null
      },
      {
      id: "lineout03",
      title: "ラインアウトのノットストレート",
      images: [
        "/img/39.ノットストレート  (1).JPG",
        "/img/39.ノットストレート  (2).JPG",
        "/img/39.ノットストレート  (3).JPG",
        "/img/39.ノットストレート  (4).JPG",
      ],
      explanation: "ラインアウトでは、ボールをまっすぐに投げなければならない。ボールが曲がってしまった場合、ノットストレートとなり、相手ボールになる。相手チームはラインアウトか15mライン上のスクラムでの再開を選ぶことができる。",
      relatedVideos: [],
      youtubeVideo:null
      },
      {
      id: "lineout04",
      title: "ラインアウトのノット1m",
      images: [
        "/img/64.ノット1m (1).jpg",
        "/img/64.ノット1m (2).jpg",
        "/img/64.ノット1m (3).jpg",
        "/img/64.ノット1m (4).jpg",
      ],
      explanation: "ラインアウトでは、マークオブタッチ（中心線）から両チームそれぞれ50cm開き、1mの距離をあけなければならない。1mの距離をあけていない場合は、相手にフリーキックが与えられる。",
      relatedVideos: [],
      youtubeVideo:null
      },
      {
      id: "lineout05",
      title: "ラインアウトのノット5m",
      images: [
        "/img/66.ノット5m (1).jpg",
        "/img/66.ノット5m (2).jpg",
        "/img/66.ノット5m (3).jpg",
        "/img/66.ノット5m (4).jpg",
      ],
      explanation: "ラインアウトでは、攻撃側はボールを5mラインを超えるように投げなければならない。ボールが5mラインを超えなかったら、相手にフリーキックが与えられる。",
      relatedVideos: [],
      youtubeVideo:null
      },
    ]
  },
  { id: "kickoff",
    title: "キックオフ",
    isPublished: true,
    lessons: [
      {
      id: "kickoff01",
      title: "キックオフの基本",
      images: [
        "/img/18.キックオフ (1).jpg",
        "/img/18.キックオフ (2).jpg",
        "/img/18.キックオフ (3).jpg",
      ],
      explanation: "試合（トライ後）はキックオフでスタートする。ハーフウェイライン上か後方から10mラインを超えるようにキックしなければならないが、10mラインギリギリに落とせば、ボールを確保しやすい。ボールを一度地面に落として蹴るドロップキックで行われる。",
      relatedVideos: [],
      youtubeVideo:{
        title: "意外と知らないキックオフのルールとは？バリエーションについても3つに分けて図解で解説！",
        url: "https://youtu.be/30SxcLFYpn4"
        }
      },
      {
      id: "kickoff02",
      title: "キックオフがデッドボールになった場合",
      images: [
        "/img/71.キックオフミス① (1).jpg",
        "/img/71.キックオフミス① (2).jpg",
        "/img/71.キックオフミス① (3).jpg",
      ],
      explanation: "キックオフで蹴られたボールがインゴールエリアに入り、相手がボールを押さえた、あるいはボールが外に出た場合、相手チームはキックオフのやり直しか中央でのスクラムを選択することができる。",
      relatedVideos: [],
      youtubeVideo: null,
      },
      {
      id: "kickoff03",
      title: "キックオフがダイレクトタッチになった場合",
      images: [
        "/img/72.キックオフミス② (1).jpg",
        "/img/72.キックオフミス② (2).jpg",
        "/img/72.キックオフミス② (3).jpg",
        "/img/72.キックオフミス② (4).jpg",
      ],
      explanation: "キックオフで蹴られたボールがバウンドせずに直接タッチラインの外に出た場合、相手チームはキックオフのやり直し、中央でのスクラム、中央でのラインアウトを選択することができる。",
      relatedVideos: [],
      youtubeVideo:{
        title: "意外と知らないキックオフのルールとは？バリエーションについても3つに分けて図解で解説！",
        url: "https://youtu.be/30SxcLFYpn4"
        }
      },
      {
      id: "kickoff04",
      title: "キックオフが10mラインに達しない場合",
      images: [
        "/img/73.キックオフミス③ (1).jpg",
        "/img/73.キックオフミス③ (2).jpg",
        "/img/73.キックオフミス③ (3).jpg",
        "/img/73.キックオフミス③ (4).jpg",
      ],
      explanation: "キックオフで蹴られたボールが10mラインを超えなかった場合、相手チームはキックオフのやり直し、中央でのスクラム、ボールを確保してプレーを継続することを選択することができる。",
      relatedVideos: [],
      youtubeVideo:{
        title: "意外と知らないキックオフのルールとは？バリエーションについても3つに分けて図解で解説！",
        url: "https://youtu.be/30SxcLFYpn4"
        }
      },
      {
      id: "kickoff01",
      title: "キックオフをドロップキックで行わない場合",
      images: [
        "/img/74.キックオフミス④ (1).jpg",
        "/img/74.キックオフミス④ (2).jpg",
        "/img/74.キックオフミス④ (3).jpg",
      ],
      explanation: "キックオフはドロップキック（ボールを一度地面に落として蹴る）で行う。ドロップキックで行わなかった場合、相手チームはキックオフのやり直し、中央でのスクラム、選択することができる。",
      relatedVideos: [],
      youtubeVideo:{
        title: "意外と知らないキックオフのルールとは？バリエーションについても3つに分けて図解で解説！",
        url: "https://youtu.be/30SxcLFYpn4"
        }
      },
    ]
  },
  { id: "inplay-kick",
    title: "インプレーキック",
    isPublished: true,
    lessons: [
      {
      id: "inplay-kick01",
      title: "タッチキックの基本",
      images: [
        "/img/10.キックの出し方 (1).JPG",
        "/img/10.キックの出し方 (2).JPG",
        "/img/10.キックの出し方 (3).JPG",
        "/img/10.キックの出し方 (4).JPG",
        "/img/11.キックの出し方 (1).JPG",
        "/img/11.キックの出し方 (2).JPG",
      ] ,
      explanation: "キックをした場所が自陣22mライン内側・22mライン外側とでキックの出し方、出した後のラインアウト場所が変わる。\nペナルティキックの場合はどのエリアでもノーバウンドで自由にタッチに出せる。\n自陣から敵陣22mライン内側にワンバウンドで蹴り出すと、マイボールのラインアウトで再開される(50 22)。\nまた、キックされたボールがタッチライン方向に飛ばず、デッドボールラインを超えた場合、ミスキックとなる。",
      relatedVideos: [],
      youtubeVideo:{
        title: "ラグビーにおけるキックの出し方・再開場所まとめ。ルールをわかりやすく解説します！",
        url: "https://youtu.be/5q0mGcu8F4A"
      }
      },
      {
      id: "inplay-kick02",
      title: "22mライン内側からのタッチキック",
      images: [
        "/img/15.タッチキック 22mイン (1).JPG",
        "/img/15.タッチキック 22mイン (2).JPG",
      ] ,
      explanation: "自陣22mライン内側からボールを外に蹴り出すと出た地点から相手ボールラインアウトでスタートする。ボールの出方はノーバウンド（ダイレクトタッチ）で問題ない。",
      relatedVideos: [
        {
          platform: "x", // "x" または "instagram"
          title: "22mライン内側からのタッチキックで大きく前進させたシーン",
          url: "https://x.com/premrugby/status/1813989693572239714"
        },
      ],
      youtubeVideo:{
        title: "ラグビーにおけるキックの出し方・再開場所まとめ。ルールをわかりやすく解説します！",
        url: "https://youtu.be/5q0mGcu8F4A"
        }
      },
      {
      id: "inplay-kick03",
      title: "22mライン外側からのタッチキック",
      images: [
        "/img//17.タッチキック 22mアウト  (1).JPG",
        "/img//17.タッチキック 22mアウト  (2).JPG",
        "/img//17.タッチキック 22mアウト  (3).JPG",
        "/img//17.タッチキック 22mアウト  (4).JPG",
      ] ,
      explanation: "自陣22mライン外側からボールを外に蹴り出す場合、ワンバウンド以上で出たら、出た地点から相手ボールラインアウトでスタートする。ノーバウンドで出たら蹴った地点から相手ボールラインアウトでスタートする。",
      relatedVideos: [
        {
          platform: "x", // "x" または "instagram"
          title: "22mライン外側からバウンドさせてタッチに出し、大きく前進させたシーン",
          url: "https://x.com/JRFUMedia/status/1682643117965713408"
        },
      ],
      youtubeVideo:{
        title: "ラグビーにおけるキックの出し方・再開場所まとめ。ルールをわかりやすく解説します！",
        url: "https://youtu.be/5q0mGcu8F4A"
        }
      },
      {
      id: "inplay-kick04",
      title: "50 22(フィフティートゥエンティトゥー)",
      images: [
        "/img/16.タッチキック 50 22 (1).JPG",
        "/img/16.タッチキック 50 22 (2).JPG",
      ] ,
      explanation: "自陣（ハーフウェイライン内側）からボールを敵陣22mライン内側にワンバウンド以上で蹴り出すと出た地点からマイボールラインアウトでスタートする(通称 50 22)。",
      relatedVideos: [
        {
          platform: "x", // "x" または "instagram"
          title: "50 22の成功例",
          url: "https://x.com/RICOH_BlackRams/status/1793250959482867983"
        },
      ],
      youtubeVideo:{
        title: "ラグビーにおけるキックの出し方・再開場所まとめ。ルールをわかりやすく解説します！",
        url: "https://youtu.be/5q0mGcu8F4A"
        }
      },
      {
      id: "inplay-kick05",
      title: "キック時のオフサイド",
      images: [
        "/img/24.キックオフサイド (1).jpg",
        "/img/24.キックオフサイド (2).jpg",
        "/img/24.キックオフサイド (3).jpg",
        "/img/24.キックオフサイド (4).jpg",
      ] ,
      explanation: "キックをした選手より前にいる選手はオフサイドであり、ボールを取ったり、タックルをするなどボールに対してプレーしてはならず、後ろに下がる意志を示さなければならない。キックをした選手かその後ろにいる選手に追い抜かされる、あるいは相手選手がキックをしたらオンサイドになる。",
      relatedVideos: [],
      youtubeVideo:{
        title: "まずはこれだけ覚えればOK！ラグビーのオフサイド超入門！",
        url: "https://youtu.be/Wsifvh2yZf4"
        }
      },
    ]
  },
  { id: "maul",
    title: "モール",
    isPublished: true,
    lessons: [
      {
        id: "maul01",
        title: "モールの成立条件",
        images: [
          "/img/33.モール成立 (1).jpg",
          "/img/33.モール成立 (2).jpg",
          "/img/33.モール成立 (3).jpg",
        ],
        explanation:"モールは、ボールを持っているプレイヤーが立った状態で、各チーム1人以上が組み合えば成立する。モール成立後は、ディフェンス側は相手の足をもつなど、モールを崩す行為をしてはならない。" ,
        relatedVideos: [],
        youtubeVideo: {
          title: "モールの４つ反則について！オブストラクション・コラプシング・オフサイド・アンプレアブルを図解解説！",
          url: "https://youtu.be/iz_B32c5yNI"
        }
      },
      {
        id: "maul02",
        title: "モールの参加方法",
        images: [
          "/img/75.モール参加方法 (1).jpg",
          "/img/75.モール参加方法 (2).jpg",
          "/img/75.モール参加方法 (3).jpg",
      ],
        explanation:"モールに参加するには自陣側からでなくてはならない。横からあるいは前から参加した場合はオフサイドになる。" ,
        relatedVideos: [
          {
          platform: "x", // "x" または "instagram"
          title: "南アフリカのモールに対して、日本が自陣側からモールに参加しているシーン",
          url: "https://x.com/rugbyworldcup/status/1696261276396146844"
          },
      ],
        youtubeVideo: {
          title: "モールの４つ反則について！オブストラクション・コラプシング・オフサイド・アンプレアブルを図解解説！",
          url: "https://youtu.be/iz_B32c5yNI"
        }
    },
      {
        id: "maul03",
        title: "モールは2度止まったら終了",
        images: [
          "/img/76.モール 継続条件 (1).jpg",
          "/img/76.モール 継続条件 (2).jpg",
          "/img/76.モール 継続条件 (3).jpg",
          "/img/76.モール 継続条件 (4).jpg",
        ],
        explanation:"モールは進んでいる限り、押し続けることができる。1度止まっても5秒以内に再び押し進められればモールは継続され、2度止まったら5秒以内にボールを出さなければならない。出せない場合は相手ボールスクラムになる。" ,
        relatedVideos: [
          {
          platform: "x", // "x" または "instagram"
          title: "白のモールが止まって、レフリーに1度止まった合図を出され、これ以上進めないと判断してボールを出したシーン",
          url: "https://x.com/rugbyontnt/status/1860435347898806726"
          },
        ],
        youtubeVideo: {
          title: "モールの４つ反則について！オブストラクション・コラプシング・オフサイド・アンプレアブルを図解解説！",
          url: "https://youtu.be/iz_B32c5yNI"
        }
      },
      {
        id: "maul04",
        title: "モールはかきわけてよい",
        images: [
          "/img/77.モール かき分け(1).jpg",
          "/img/77.モール かき分け(3).jpg",
          "/img/77.モール かき分け(2).jpg",
        ],
          explanation:"モールに自陣側から参加していれは、密集をかき分けて前に進んでもよい" ,
          relatedVideos: [],
          youtubeVideo:null
      },
      {
        id: "maul05",
        title: "モールアンプレアブル",
        images: [
          "/img/78.モールアンプレアブル (1).jpg",
          "/img/78.モールアンプレアブル (2).jpg",
          "/img/78.モールアンプレアブル (3).jpg",
        ],
        explanation:"モール中、ボールが出せない状況になった（モールアンプレアブル）場合、相手ボールスクラムで再開される。" ,
        relatedVideos: [],
        youtubeVideo: {
          title: "モールの４つ反則について！オブストラクション・コラプシング・オフサイド・アンプレアブルを図解解説！",
          url: "https://youtu.be/iz_B32c5yNI"
        }
      },
  ]
  },
  { id: "pk-fk", title: "ペナルティキック・フリーキック", isPublished: false, lessons: [] },
  { id: "scoring-kick", title: "スコアリングキック", isPublished: false, lessons: [] },
  { id: "referee", title: "レフリー", isPublished: false, lessons: [] },
  { id: "try-area", title: "トライエリア", isPublished: false, lessons: [] },
  { id: "touchline", title: "タッチライン", isPublished: false, lessons: [] }
];
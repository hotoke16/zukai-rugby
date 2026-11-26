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
        id: "basic-players",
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
        id: "basic-freedom",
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
        id: "basic-setpiece",
        title: "セットプレー",
        images: [], // 画像が未作成でもエラーにならずテキスト中心で綺麗に表示されます
        explanation:
          "反則やボールがタッチラインの外に出た後、試合を再開するための決まった形が『セットプレー』です。\n代表的なものに、FW8人同士が組み合う『スクラム』と、ラインの外からボールを投げ入れる『ラインアウト』があります。",
        relatedVideos: [], // 関連動画がない場合は []
        youtubeVideo: null
      },
      {
        id: "basic-knock-throw",
        title: "ノックフォワード・スローフォワード",
        images: [
          "images/basic-forward-1.png"
        ],
        explanation:
          "ラグビーでは『ボールを前に落とす・前に投げる』ことが禁止されています。\n・ノックフォワード（旧ノックオン）：手や腕に当たってボールが前に落ちる反則\n・スローフォワード：味方へ前方向にパスを投げてしまう反則\nどちらも相手ボールのスクラムで再開となります。",
        relatedVideos: [], // 関連動画がない場合は []
        youtubeVideo: null
      },
      {
        id: "basic-territory",
        title: "陣取りゲーム",
        images: [],
        explanation:
          "ラグビーは究極の『陣取り合戦』です。\nパスは後ろにしか投げられませんが、走ることとキックで陣地を前進させます。自陣の深い位置ではキックで大きく敵陣へ押し戻し、敵陣深くに入ったらパスやモールでトライを取り切ります。",
        relatedVideos: [],
        youtubeVideo: null
      },
      {
        id: "basic-scoring",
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
  { id: "ruck", title: "ラック", isPublished: false, lessons: [] },
  { id: "advantage", title: "アドバンテージ", isPublished: false, lessons: [] },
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
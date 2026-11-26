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
          "images/basic-freedom-1.png"
        ],
        explanation:
          "ラグビー最大の魅力は『自由度の高さ』にあります。\nボールを持って走る・後ろにパスする・前にキックする、すべてプレーヤーの判断で自由に選択できます。また、攻守が常に連続し、全員が攻撃も防御も行うのが特徴です。",
        // 関連動画が1つだけの場合の例（自動で横幅いっぱいの見やすいデザインになります）
        relatedVideos: [
          {
            platform: "x",
            title: "【X】アメフトとラグビーの決定的な違い",
            url: "https://x.com/zukai_rugby"
          }
        ],
        youtubeVideo: null // YouTube動画がまだない場合は null
      },
      {
        id: "basic-setpiece",
        title: "セットプレー",
        images: [], // 画像が未作成でもエラーにならずテキスト中心で綺麗に表示されます
        explanation:
          "反則やボールがタッチラインの外に出た後、試合を再開するための決まった形が『セットプレー』です。\n代表的なものに、FW8人同士が組み合う『スクラム』と、ラインの外からボールを投げ入れる『ラインアウト』があります。",
        relatedVideos: [], // 関連動画がない場合は []
        youtubeVideo: {
          title: "スクラムとラインアウトの基本ルールを3分で理解！",
          url: "https://www.youtube.com/channel/UCGEcylwCeBrQn1Jbqdkdz_g"
        }
      },
      {
        id: "basic-knock-throw",
        title: "ノックフォワード・スローフォワード",
        images: [
          "images/basic-forward-1.png"
        ],
        explanation:
          "ラグビーでは『ボールを前に落とす・前に投げる』ことが禁止されています。\n・ノックフォワード（旧ノックオン）：手や腕に当たってボールが前に落ちる反則\n・スローフォワード：味方へ前方向にパスを投げてしまう反則\nどちらも相手ボールのスクラムで再開となります。",
        relatedVideos: [
          {
            platform: "x",
            title: "【X】ノックフォワードの判定基準",
            url: "https://x.com/zukai_rugby"
          },
          {
            platform: "instagram",
            title: "【Instagram】前パスに見えるのに反則じゃない理由",
            url: "https://www.instagram.com/"
          }
        ],
        youtubeVideo: {
          title: "【ルール解説】ノックフォワードとスローフォワードの境界線",
          url: "https://www.youtube.com/channel/UCGEcylwCeBrQn1Jbqdkdz_g"
        }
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
        images: [],
        explanation:
          "ラグビーの得点方法は4種類あります。\n・トライ（5点）：相手インゴールにボールを地面につける\n・コンバージョンゴール（2点）：トライ後に狙うキック\n・ペナルティゴール（3点）：相手の重い反則から狙うキック\n・ドロップゴール（3点）：プレー中にワンバウンドさせて蹴り入れるキック",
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
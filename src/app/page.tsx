import ProductCard from "@/components/ProductCard";

export default function Home() {
  const sneakers = [
    {
      name: "Nike SB Dunk LOW",
      brand: "Nike",
      price: "¥18,700",
      description: "NIKE SBとは「NIKE スケート(S)ボーディング(B)」の略。Dunkはナイキを代表する定番スニーカーの一つです。よくプロスケートボーダー、スケートブランドなどとのコラボモデルが展開されています。奇抜で個性的なデザインが多く、スケートボードだけでなく、ストリートファッションのアイコンとしても人気。特にSB DUNKは、スニーカーヘッズの間で非常に人気が高い。",
      image: "sb.jpg"
    },
    {
      name: "Adidas Samba OG",
      brand: "Adidas",
      price: "¥15,950",
      description: "SAMBAはここ数年人気が絶えない、アディダスを代表する王道のスニーカーモデル。（元々はサッカーシューズ）ファッショニスタが一足は持っていると言われるほど人気で、薄型でキレイめなシルエットは、カジュアルスタイルから、ドレスまであらゆるアイテムと相性抜群です。足の形状に合わせた巧みな曲線のシルエットと、グリップ力の高いラバーアウトソールによる歩きやすさも人気の要因となっています。",
      image: "samba.jpg"
    },
    {
      name: "New Balance 2002R",
      brand: "New Balance",
      price: "¥19,800",
      description: "ニューバランスの2002Rとは、2010年にリリースのMADE IN USAモデル「2002」のアッパーと、「860V2」のソールを組み合わせたアジア製のハイブリッドモデルです。ソールには、優れた衝撃吸収性とエナジーリターンをもたらす弾性、そして耐久性も兼ね備えた革新的なミッドソール素材であるN-ERGY(エナジー)と、ほぼ100%の衝撃吸収性と反発弾性を兼ね備えたクッションニング素材のABSORB(アブゾーブ)を組み合わせたものを搭載しており、履き心地はすこぶる良い。",
      image: "2002r.jpeg"
    },
    {
      name: "PUMA SPEEDCAT",
      brand: "PUMA",
      price: "¥15,400",
      description: "SPEEDCATはレーシングシューズを着想源に1999年に誕生し、今再び世界中のファッショニスタから熱視線が注がれているモデル。2025年の薄型人気を象徴する存在であり、バレンシアガとのコラボモデルも大きな話題を呼びました。日本国内でも在庫が品薄で、発売すれば即完売となるカラーもあるほどの人気ぶりで、「今年の顔」と言っても過言ではありません。高級感のあるレザーとスウェード素材を採用したコンパクトなシルエットが特徴で、どんなスタイルに投入しても最旬のこなれたバランスを生み出してくれます。",
      image: "puma.jpg"
    },
    {
      name: "Salomon XT-6 GORE-TEX",
      brand: "Salomon",
      price: "¥15,400",
      description: "XT-6はブランドを代表するアイコンモデル。2013年にトレイルシューズとして開発されたアイテムをファッションアイテム寄りのデザインに復刻販売したのが現在のXT-6です。オリジナルの通常モデルに加え、悪天候にも対応可能のGTX(ゴアテックス)も非常に人気で、高い機能性・履き心地とデザイン性が最大の魅力です。ノームコアやゴープコア、テックスタイルなどのトレンドと相性がよく、タウンユースでも愛用されています",
      image: "salo.jpg"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-8 py-16">
        <header className="text-center mb-16">
          <h1 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
            独断と偏見にまみれた、トレンド・定番スニーカーの紹介
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            ハイテクスニーカーが好まれていた2010年代に対し、近年はレトロなスニーカーに注目が集まる傾向にある。
            各ブランド1個のみ選定
          </p>
        </header>

        <main className="max-w-6xl mx-auto space-y-8">
          {sneakers.map((sneaker, index) => (
            <ProductCard key={index} product={sneaker} />
          ))}
        </main>
      </div>
    </div>
  );
}

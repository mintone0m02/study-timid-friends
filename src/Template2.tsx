function Template2() {

  // 何か処理部分を書くときはここに書く
  // もっと正確に書くと、ここはレンダリング前の準備
  // ⇒レンダリングのたびに実行されるよ！
  // 例えば、state（状態）、hooks（関数）、関数定義、計算とか

  //関数宣言
  //plusFunction関数を呼びます⇒その時にxの具体的な値を渡します。（引数）
  //そうすると、関数の中でxを使った処理（計算）が走って、計算結果をもらえます。
  //引数の型定義
  //返り値の型定義
  function plusFunction(x: number): number {
    return x + 1;
  };

  //関数式
  const func3 = function (x: number): number {
    return x + 1;
  };

  //アロー関数
  const func2 = (x: number, y: number): number => {
    return x + y + 1;
  };

  //アロー関数（return省略）
  const func4 = (x: number): number => x + 1;

  ///////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////
  ///////////////////////////////////////////////////////////////////

  const x = 1;
  const y = "文字";

  const pokemonZokusei1 = "みず";
  const pokemonZokusei2 = "やみ";
  const pokemonZokusei3 = "火";

  //配列（リスト）
  const pokemonZokusei = ["みず", "やみ", "火", "くさ"];

  //オブジェクト
  const user = {
    name: "太郎", //これは文字列（string）
    age: 20, //これは数値（number)
  };


  return (
    <>
      {/* ここはUIの内容を書く */}
    </>
  )
}

export default Template2

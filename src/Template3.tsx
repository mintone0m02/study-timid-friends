function Template3() {

  // 何か処理部分を書くときはここに書く
  // もっと正確に書くと、ここはレンダリング前の準備
  // ⇒レンダリングのたびに実行されるよ！
  // 例えば、state（状態）、hooks（関数）、関数定義、計算とか

  const name = "これはテストです";

  const doSomething = (): void => {
    //何か処理あれば
    console.log("ボタンが押されました！");
  }

  //boolean（真偽値）＝true, false
  const isShow: boolean = true;

  const list = ["みず", "やみ", "火", "くさ", "いわ"];

  return (
    <>
      {/* ここはUIの内容を書く */}

      {/* 文字を表示する */}
      <p>Hello</p>

      {/* 変わる文字を表示する */}
      <p>{name}</p>

      {/* ボタンを置く */}
      <button>押してね１</button>

      {/* ボタンを押したら何かする */}
      <button onClick={doSomething}>
        押してね
      </button>

      {/* 条件で表示を変える */}
      {isShow && <p>見える</p>}

      {/* たくさん並べたいよ */}
      {list.map((item, index) => (
        <p>{item}</p>
      ))}

      {/* <p>{list[0]}</p>
      <p>{list[1]}</p>
      <p>{list[2]}</p>
      <p>{list[3]}</p> */}

    </>
  )
}

export default Template3

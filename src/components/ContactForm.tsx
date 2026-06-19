import { FormEvent, useState } from 'react'

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true); event.currentTarget.reset() }
  if (sent) return <div className="form-success" role="status"><span>✓</span><h2>送信を受け付けました</h2><p>内容を確認のうえ、診療時間内に担当者よりご連絡します。お急ぎの場合はお電話ください。</p><button className="text-link" onClick={() => setSent(false)}>続けて送信する →</button></div>
  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-row">
        <label><span>お名前 <b>必須</b></span><input name="name" autoComplete="name" required placeholder="例）真界 太郎" /></label>
        <label><span>ふりがな <b>必須</b></span><input name="kana" required placeholder="例）しんかい たろう" /></label>
      </div>
      <div className="field-row">
        <label><span>電話番号 <b>必須</b></span><input type="tel" name="tel" autoComplete="tel" required placeholder="例）090-1234-5678" /></label>
        <label><span>メールアドレス <b>必須</b></span><input type="email" name="email" autoComplete="email" required placeholder="例）name@example.jp" /></label>
      </div>
      <label><span>ご相談内容 <b>必須</b></span><select name="type" required defaultValue=""><option value="" disabled>選択してください</option><option>痛み・腫れがある</option><option>定期検診・クリーニング</option><option>治療内容について相談したい</option><option>ホワイトニング・審美治療</option><option>その他</option></select></label>
      <label><span>ご希望日時</span><input type="text" name="date" placeholder="例）6月25日 午前、6月27日 16時以降" /></label>
      <label><span>症状・ご質問 <b>必須</b></span><textarea name="message" rows={6} required placeholder="症状が始まった時期、痛む場所、ご希望などをご記入ください。" /></label>
      <label className="form-check"><input type="checkbox" required /><span><a href="/privacy" target="_blank">プライバシーポリシー</a>に同意する</span></label>
      <button className="button button--primary form-submit" type="submit">入力内容を送信する <span>↗</span></button>
    </form>
  )
}

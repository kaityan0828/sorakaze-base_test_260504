'use client';

import { FormEvent, useState } from 'react';

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // ここに実際のフォーム送信ロジックを追加してください
      // 例: const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
      await new Promise((resolve) => setTimeout(resolve, 1000)); // シミュレーション
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div className="bg-navy pt-32 pb-16 px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-3 pointer-events-none" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cline x1='0' y1='0' x2='40' y2='40' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`
        }} />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-xs font-bold tracking-widest uppercase text-sky-light mb-4">Contact</div>
          <h1 className="text-5xl font-serif font-bold text-white">お問い合わせ</h1>
        </div>
      </div>

      {/* Content */}
      <section className="py-24 px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-navy mb-8">ご連絡方法</h2>

              {/* Email */}
              <div className="mb-8">
                <div className="text-xs font-bold tracking-widest uppercase text-sky mb-2">Email</div>
                <a
                  href="mailto:sorakazebase@gmail.com"
                  className="text-xl font-semibold text-navy hover:text-sky transition-colors font-serif"
                >
                  sorakazebase@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div className="mb-8">
                <div className="text-xs font-bold tracking-widest uppercase text-sky mb-2">Phone</div>
                <p className="text-lg font-semibold text-navy">
                  お電話でのお問い合わせについては、メール経由でご連絡をいただければ幸いです。
                </p>
              </div>

              {/* Address */}
              <div className="mb-8">
                <div className="text-xs font-bold tracking-widest uppercase text-sky mb-2">Address</div>
                <p className="text-base text-navy font-semibold">
                  〒329-2441<br />
                  栃木県塩谷郡塩谷町船生5991-1
                </p>
              </div>

              {/* LINE Button */}
              <a
                href="https://line.me"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-bold transition-colors duration-350"
              >
                <span>LINE</span>でお問い合わせ
              </a>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-serif font-bold text-navy mb-8">お問い合わせフォーム</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">
                    お名前 <span className="text-sky ml-1">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-100 rounded focus:border-sky focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">
                    メールアドレス <span className="text-sky ml-1">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-100 rounded focus:border-sky focus:outline-none transition-colors"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">電話番号</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-100 rounded focus:border-sky focus:outline-none transition-colors"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">
                    件名 <span className="text-sky ml-1">*</span>
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-100 rounded focus:border-sky focus:outline-none transition-colors"
                  >
                    <option value="">選択してください</option>
                    <option value="office">オフィス入居について</option>
                    <option value="rental">レンタルスペースについて</option>
                    <option value="business">その他のビジネス提携</option>
                    <option value="other">その他お問い合わせ</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">
                    メッセージ <span className="text-sky ml-1">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-100 rounded focus:border-sky focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-navy text-white rounded-full font-bold uppercase tracking-widest hover:bg-navy-light disabled:opacity-50 transition-colors duration-350"
                >
                  {isSubmitting ? '送信中...' : '送信する'}
                </button>
              </form>

              {/* Success Message */}
              {isSuccess && (
                <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded text-green-700 text-center">
                  ご送信ありがとうございました。ご確認後、担当者からご連絡させていただきます。
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import axios from "axios";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Метод не разрешён" });
  }

  const { name, email, message } = req.body;

  if (!message || message.trim() === "") {
    return res.status(400).json({ error: "Пустое сообщение" });
  }

  try {
    const text =
      `📩 Новая заявка\n\n` +
      (name ? `👤 Имя: ${name}\n` : "") +
      (email ? `📧 Email: ${email}\n` : "") +
      `💬 Сообщение:\n${message}`;

    await axios.post(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text,
      }
    );

    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: "Ошибка отправки" });
  }
}

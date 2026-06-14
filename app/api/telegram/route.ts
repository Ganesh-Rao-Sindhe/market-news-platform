export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  const newsRes = await fetch(
    `https://finnhub.io/api/v1/news?category=general&token=${process.env.FINNHUB_API_KEY}`
  );

  const news = await newsRes.json();

  const headline = news[0]?.headline;
  const source = news[0]?.source;
  const url = news[0]?.url;

  const message = `
🚨 BREAKING MARKET NEWS

📰 ${headline}

🏢 Source: ${source}

🔗 ${url}
`;

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    }
  );

  return Response.json(await response.json());
}
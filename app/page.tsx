async function getNews() {
  const res = await fetch(
    "http://localhost:3000/api/news",
    { cache: "no-store" }
  );

  return res.json();
}

export default async function Home() {
  const news = await getNews();

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      <aside className="w-64 bg-blue-900 p-5">
        <h1 className="text-2xl font-bold mb-6">
          📈 Market Hub
        </h1>

        <ul className="space-y-4">
          <li>Dashboard</li>
          <li>Indian Market</li>
          <li>Global Market</li>
          <li>Crypto</li>
          <li>Forex</li>
          <li>Economic Calendar</li>
          <li>Trading Journal</li>
          <li>Notifications</li>
        </ul>
      </aside>

      <main className="flex-1 p-6">

        <div className="grid grid-cols-4 gap-4 mb-6">

          <div className="bg-slate-900 p-4 rounded-xl">
            <h3>NIFTY</h3>
            <p>Live</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-xl">
            <h3>SENSEX</h3>
            <p>Live</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-xl">
            <h3>BTC</h3>
            <p>Live</p>
          </div>

          <div className="bg-slate-900 p-4 rounded-xl">
            <h3>GOLD</h3>
            <p>Live</p>
          </div>

        </div>

        <h2 className="text-3xl mb-4">
          Breaking Market News
        </h2>

        {news.slice(0,20).map((item:any,index:number)=>(
          <a
            key={index}
            href={item.url}
            target="_blank"
            className="block bg-slate-900 p-4 rounded-xl mb-4"
          >
            <h3 className="font-bold">
              {item.headline}
            </h3>

            <p className="mt-2">
              {item.summary}
            </p>

            <span className="text-gray-400">
              {item.source}
            </span>
          </a>
        ))}

      </main>

    </div>
  );
}

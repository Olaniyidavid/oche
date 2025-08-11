import Head from "next/head";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Head>
        <title>Olaniyi David – DevOps Engineer & Data Analyst | Portfolio</title>
        <meta name="description" content="DevOps engineer & data analyst passionate about automation, infrastructure, and impactful data solutions. Explore my projects, blog, and career journey." />
        <meta name="keywords" content="DevOps, Cloud, Data Analysis, Automation, Python, SQL, Olaniyi David, Portfolio" />
        <meta name="author" content="Olaniyi David" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="Olaniyi David – DevOps Engineer & Data Analyst" />
        <meta property="og:description" content="Explore my DevOps projects, data dashboards, and digital footprint." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com" />
        <meta property="og:image" content="https://yourdomain.com/cover.png" />

        {/* Twitter card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:creator" content="@olaniyidavid" />
        <meta name="twitter:title" content="Olaniyi David – DevOps Engineer & Data Analyst" />
        <meta name="twitter:description" content="Explore my DevOps and data projects, tools, and tech stories." />
        <meta name="twitter:image" content="https://yourdomain.com/cover.png" />

        <link rel="canonical" href="https://yourdomain.com" />
      </Head>

      <main className="p-6 max-w-5xl mx-auto text-gray-900 dark:text-gray-100 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <section className="text-center py-16">
          <Image
            src="/profile.jpg"
            alt="Olaniyi David"
            width={120}
            height={120}
            className="rounded-full mx-auto mb-4"
          />
          <h1 className="text-5xl font-extrabold text-blue-700 dark:text-blue-400 mb-4">Olaniyi David</h1>
          <p className="text-xl text-gray-700 dark:text-gray-200 max-w-2xl mx-auto">
            DevOps Engineer ✦ Data Analyst ✦ Technical Writer ✦ From Lagos to the world 🌍
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://drive.google.com/file/d/1dXCNWHQxy04H_yl5JQVxFSHyHHjFb3Gc/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded shadow-lg"
            >
              📄 View My CV
            </a>
            <a
              href="https://github.com/Olaniyidavid"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-900 text-white hover:bg-gray-700 py-2 px-6 rounded shadow"
            >
              🐙 View GitHub
            </a>
          </div>
        </section>

        <section className="py-12 border-t border-gray-300">
          <h2 className="text-3xl font-bold mb-8 text-center text-purple-700 dark:text-purple-400">🚀 Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
              <h3 className="text-2xl font-semibold">Lagos Real Estate Dashboard</h3>
              <p className="mt-2 text-gray-700 dark:text-gray-300">Interactive Power BI dashboard analyzing trends in Lagos property pricing.</p>
              <a href="https://github.com/Olaniyidavid/real-estate-analysis" target="_blank" className="inline-block mt-3 text-blue-500 hover:underline">🔗 View on GitHub</a>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
              <h3 className="text-2xl font-semibold">Stock Screener App</h3>
              <p className="mt-2 text-gray-700 dark:text-gray-300">Python tool to analyze Nigerian stock market data with key performance metrics.</p>
              <a href="https://github.com/Olaniyidavid/stock-screener" target="_blank" className="inline-block mt-3 text-blue-500 hover:underline">🔗 View on GitHub</a>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
              <h3 className="text-2xl font-semibold">Dockerized Web App</h3>
              <p className="mt-2 text-gray-700 dark:text-gray-300">End-to-end deployment of a Next.js app using Docker and GitHub Actions.</p>
              <a href="https://github.com/Olaniyidavid/devopsclass" target="_blank" className="inline-block mt-3 text-blue-500 hover:underline">🔗 View on GitHub</a>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
              <h3 className="text-2xl font-semibold">Airdrop Sentiment Scraper</h3>
              <p className="mt-2 text-gray-700 dark:text-gray-300">Twitter data pipeline using NER and sentiment analysis to track crypto airdrops.</p>
              <a href="https://github.com/Olaniyidavid/airdrop-analysis" target="_blank" className="inline-block mt-3 text-blue-500 hover:underline">🔗 View on GitHub</a>
            </div>
          </div>
        </section>

        <section className="py-16 border-t border-gray-300">
          <h2 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-6 text-center">🎉 Fun Facts About Me</h2>
          <ul className="list-disc max-w-2xl mx-auto space-y-2 text-lg text-gray-700 dark:text-gray-300">
            <li>I taught teenagers SQL during a summer bootcamp 🧠</li>
            <li>I love Arsenal FC (or update this to your real club)</li>
            <li>I deploy dashboards for small businesses 💡</li>
            <li>I’m fascinated by how data fuels better decisions 📊</li>
            <li>I once built a data pipeline to detect airdrop buzz 🧠💰</li>
          </ul>
        </section>

        <section className="py-16 border-t border-gray-300 text-center">
          <h2 className="text-3xl font-bold mb-4 text-pink-600 dark:text-pink-400">🎙️ Want to work together?</h2>
          <p className="text-lg text-gray-700 dark:text-gray-300">
            Reach out via <a className="text-blue-600 hover:underline" href="mailto:info.olaniyidavid@gmail.com">info.olaniyidavid@gmail.com</a> or connect on <a className="text-blue-600 hover:underline" href="https://www.linkedin.com/in/olaniyi-david-2509a4220/">LinkedIn</a>.
          </p>
        </section>
      </main>
    </>
  );
}

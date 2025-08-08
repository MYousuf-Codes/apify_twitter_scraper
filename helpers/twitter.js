import { log } from 'apify';
import playwright from 'playwright';

export async function scrapeTweets({ hashtag, from_date, to_date, limit }) {
    log.info(`Starting scrape for ${hashtag} from ${from_date} to ${to_date}`);

    const browser = await playwright.chromium.launch({ headless: true });
    const page = await browser.newPage();

    const searchUrl = `https://twitter.com/search?q=${encodeURIComponent(hashtag)} since:${from_date} until:${to_date}&src=typed_query`;
    await page.goto(searchUrl, { waitUntil: 'domcontentloaded' });

    let tweets = [];
    let lastHeight = 0;

    while (tweets.length < (limit || Infinity)) {
        const newTweets = await page.$$eval('article', articles =>
            articles.map(article => {
                const tweetUrl = article.querySelector('a[href*="/status/"]')?.href;
                const tweetId = tweetUrl?.split('/status/')[1] || null;
                const username = article.querySelector('a[href*="/status/"]')?.pathname.split('/')[1];
                const userUrl = username ? `https://twitter.com/${username}` : null;
                const timestamp = article.querySelector('time')?.dateTime;
                const content = article.innerText;
                const hashtags = Array.from(content.matchAll(/#\w+/g)).map(m => m[0]);
                const likes = article.innerHTML.match(/aria-label="(\d+) Likes"/)?.[1] || 0;
                const comments = article.innerHTML.match(/aria-label="(\d+) Replies"/)?.[1] || 0;
                const reposts = article.innerHTML.match(/aria-label="(\d+) Reposts"/)?.[1] || 0;

                return {
                    tweetUrl,
                    tweetId,
                    username,
                    userUrl,
                    timestamp,
                    content,
                    hashtags,
                    likes: Number(likes),
                    comments: Number(comments),
                    reposts: Number(reposts)
                };
            })
        );

        for (const t of newTweets) {
            if (t.tweetUrl && !tweets.find(existing => existing.tweetUrl === t.tweetUrl)) {
                tweets.push(t);
            }
        }

        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(1500);

        const newHeight = await page.evaluate(() => document.body.scrollHeight);
        if (newHeight === lastHeight) break;
        lastHeight = newHeight;
    }

    await browser.close();
    log.info(`Scraped ${tweets.length} tweets`);
    return tweets;
}

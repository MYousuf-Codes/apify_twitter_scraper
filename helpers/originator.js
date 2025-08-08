import { log } from 'apify';

export function findOriginator(tweets) {
    if (!tweets.length) return null;
    tweets.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    const originator = tweets[0];
    log.info(`Originator found: ${originator.username} (${originator.tweetUrl})`);
    return originator;
}

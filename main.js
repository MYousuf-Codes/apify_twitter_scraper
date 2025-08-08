import { Actor } from 'apify';
import { scrapeTweets } from './helpers/twitter.js';
import { findOriginator } from './helpers/originator.js';

await Actor.init();
const input = await Actor.getInput();
const { hashtag, from_date, to_date, limit } = input;

const tweets = await scrapeTweets({ hashtag, from_date, to_date, limit });

// Save all tweets in Dataset
await Actor.pushData(tweets);

// Save originator in Key-Value Store
const originator = findOriginator(tweets);
if (originator) {
    await Actor.setValue('originator.json', originator);
}

await Actor.exit();

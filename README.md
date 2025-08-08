# Twitter Hashtag Scraper

Scrape tweets from Twitter by hashtag or trend.

## Overview

This is an Apify actor that scrapes tweets from Twitter by hashtag or trend. It uses a headless browser to load the Twitter search page, scroll through the results, and extract the tweets.

## Input

The actor accepts the following input:

* `hashtag`: The hashtag or trend to scrape. Example: `#OpenAI`
* `from_date`: The start date for the scrape. Example: `2025-08-01`
* `to_date`: The end date for the scrape. Example: `2025-08-09`
* `limit`: The maximum number of tweets to scrape. If not set, all tweets will be scraped.

## Output

The actor produces an array of objects with the following properties:

* `tweetUrl`: The URL of the tweet
* `tweetId`: The ID of the tweet
* `username`: The username of the user who posted the tweet
* `userUrl`: The URL of the user's Twitter profile
* `timestamp`: The timestamp of the tweet
* `content`: The text content of the tweet
* `hashtags`: An array of hashtags used in the tweet
* `likes`: The number of likes the tweet has
* `comments`: The number of comments the tweet has
* `reposts`: The number of reposts the tweet has

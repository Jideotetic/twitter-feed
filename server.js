require("dotenv").config();
const { TwitterApi } = require("twitter-api-v2");

/**
 * Fetch recent tweets using app-level bearer token
 * @param {string} bearerToken - Twitter app bearer token
 * @param {string} query - Twitter search query (e.g. "@openai OR #AI")
 * @param {number} maxResults - Max number of tweets to fetch (up to 100)
 */
async function fetchRecentTweets(bearerToken, query, maxResults = 5) {
	const client = new TwitterApi(bearerToken);

	try {
		const res = await client.v2.search(query, {
			"tweet.fields": ["created_at", "author_id", "context_annotations"],
			max_results: maxResults,
		});

		const tweets = res.data?.data || [];

		console.log("✅ Tweets fetched:", tweets);
		return { tweets };
	} catch (error) {
		console.error("❌ Error fetching tweets:", error);
		throw error;
	}
}

fetchRecentTweets(
	process.env.BEARER_TOKEN,
	"@elonmusk OR #SpaceX" // mentions Elon or uses the hashtag #SpaceX
);

/**
 * Post a tweet for a specific user
 * @param {string} accessToken - User's access token
 * @param {string} accessSecret - User's access token secret
 * @param {string} content - The content of the tweet
 */
async function postTweetForUser(accessToken, accessSecret, content) {
	const client = new TwitterApi({
		appKey: process.env.API_KEY,
		appSecret: process.env.API_SECRET,
		accessToken,
		accessSecret,
	});

	try {
		const tweet = await client.v2.tweet(content);
		console.log("✅ Tweet posted:", { tweet });
		return { tweet };
	} catch (error) {
		console.error("❌ Error posting tweet:", error);
		throw error;
	}
}

postTweetForUser(
	process.env.ACCESS_TOKEN,
	process.env.ACCESS_TOKEN_SECRET,
	"Hello There"
);

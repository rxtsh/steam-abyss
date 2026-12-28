# Steam Abyss

A narrative-driven Steam profile analyzer that transforms raw API data into a 4-phase journey through a user's gaming identity.


## Developement Logs

- The project is initialized with pnpm and next.js setup with src directory.
- I got my steam api key from [Steam Key](https://steamcommunity.com/dev/apikey)and put it into .env.local.
- Got to know that steam manages its api keys through [https://partner.steamgames.com/doc/home](https://partner.steamgames.com/doc/home) but a community maintained project [steamapi.xpaw.me](https://steamapi.xpaw.me/) also references them.
- Used curl commands to test out api responses.
- To show age of account, we needed to create a seperate component because date is a dynamic element and can not be directly rendered into our static homepage.




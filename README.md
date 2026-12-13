# rankmytweets

A python bot that searches 100 of a user's most recents tweets and returns the most liked. Frontend built with React and Backend with Flask using the tweepy module

##### see app https://rankmytweets.herokuapp.com/

## You have to use your own bearer token id to authenticate the app.

## How to run

Requires Node.js 20.19+ (or 22.12+) and Python 3.10+.

###### install packages

```
npm install
pip install -r requirements.txt
npm run build
```

###### run app

```
python server.py
```

Visit `http://localhost:5000/` in your browser to see the app.

For frontend development with hot reload, run `python server.py` and `npm start` side by side, then visit `http://localhost:3000/` (API requests are proxied to Flask on port 5000).

## Screenshot from app

<img width="712" alt="Screenshot 2022-06-18 at 00 19 59" src="https://user-images.githubusercontent.com/59776300/174424022-318fd5e7-db1e-474a-adeb-587b03ea088b.png">

## After entering username

<img width="712" alt="Screenshot 2022-06-18 at 00 20 17" src="https://user-images.githubusercontent.com/59776300/174424031-0769a4e8-ae35-4b05-8244-b507e872c82b.png">

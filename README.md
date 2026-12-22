# Smart Bill Checker

AI-based bill verification and overcharge detection system. Groq AI reads the bill photo; fixed JavaScript rules check the maths.

## Run on your PC

1. Install Node.js 22 or later.
2. In this folder, run `npm install`.
3. Copy `.env.example` to `.env` and paste your Groq API key after `GROQ_API_KEY=`. Get a key from the Groq Console.
4. Run `npm run dev` and open the address it prints.

Without a key, everything works except photo reading.

Run `npm test` to test the bill checks.

## Put it online with Netlify

1. Push the project to GitHub or GitLab.
2. In Netlify, choose **Add new project** and import the repository.
3. Netlify reads `netlify.toml`, builds with `npm run build`, publishes `dist`, and deploys `netlify/functions`.
4. Add `GROQ_API_KEY` under **Site configuration > Environment variables**, then redeploy.

Never commit `.env` or put the key in `src/`. Set a usage limit on the key, because anyone with the site link can use photo reading.

## Files

- `src/checkBill.js`: the bill checks
- `src/text.js`: English and Tamil text and the complaint letter
- `src/samples.js`: demo bills
- `src/readBill.js`: shrinks the photo and calls the backend
- `src/components/`: one file for each section of the page
- `netlify/functions/read-bill.js`: Groq Netlify Function
- `netlify.toml`: Netlify build, redirect and SPA configuration

History is stored in the browser. There is no login yet.

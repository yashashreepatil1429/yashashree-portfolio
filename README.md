# Yashashree Patil: portfolio

## Run in VS Code
    npm install
    npm run dev
Open the printed http://localhost:5173 address. `npm install` already includes framer-motion and lucide-react.

## Edit
- Projects and their GitHub/demo links: src/data/projects.js
- Photo: public/images/yashashree-profile.jpg
- Resume: public/resume/yashashree-resume.pdf
- Contact form: create a form at formspree.io, copy .env.example to .env, remove the # and paste your URL. Restart the server.

## Publish on Vercel
1. Create a GitHub repository and push:
       git init && git add . && git commit -m "Portfolio"
       git branch -M main
       git remote add origin https://github.com/yashashreepatil1429/portfolio.git
       git push -u origin main
2. At vercel.com, sign in with GitHub, choose Add New > Project and import it.
3. Add VITE_FORM_ENDPOINT under Environment Variables if you use the form, then Deploy.

## Or GitHub Pages
    npm run build
    npx gh-pages -d dist
Then in the repository: Settings > Pages > branch gh-pages.
(For the form, set up .env before building.)

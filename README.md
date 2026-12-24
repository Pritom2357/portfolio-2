# My portfolio

**[pritombiswas.com](https://www.pritombiswas.com)**

![Home page](docs/home.jpg)

## The problem

A list of technologies says little about a person. Most visitors aren't programmers, they give a page less than a minute, and they want to know one thing: what did this person actually do?

## The solution

A small website that answers it in plain words. The first screen says who I am, where I'm heading (from software engineering into AI/ML research) and what I have to show for it. The projects page tells every project the same way:

1. **Problem:** what was wrong
2. **Solution:** what I built
3. **Thinking:** why I built it that way
4. **Result:** what came out, with numbers where I have them

![Projects page](docs/projects.jpg)

## The thinking behind it

- **Research first.** Projects are grouped, and AI/ML research comes before apps, software and games.
- **Show, then tell.** Every project has a picture, and no picture is cut to fit.
- **Don't make people wait.** Rows below the fold used to queue up for their entrance animation. Now all 25 projects are ready about two and a half seconds after a first visit.
- **One place to edit.** All project text lives in [`src/data/projects.json`](src/data/projects.json). Adding a project means one entry there and one picture in `src/assets/projects/`.

## Run it

```bash
git clone https://github.com/Pritom2357/portfolio-2.git
cd portfolio-2
npm install
npm run dev
```

Built with React, Vite and Tailwind CSS. The contact form uses EmailJS, and [these steps](EMAILJS_SETUP_INSTRUCTIONS.md) explain how to connect your own account.

## My CV

The CV is written in LaTeX: [`cv/Pritom_Biswas_CV.tex`](cv/Pritom_Biswas_CV.tex). The finished PDF is [here](public/Pritom_Biswas_CV.pdf).

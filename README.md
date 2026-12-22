# BCA Semester III Study Website

An interactive study website for the five BCA Semester III subjects at Amity. It covers all 490 subtopics in the same order as the course books, and works on a phone or laptop without an account.

### [Open the website](https://mrs1ddharthyadav.github.io/amity-sem3-study-website/)

![Home page showing the five subjects](docs/images/home.png)

## Subjects

| Subject | Code | Modules | Lessons |
|---|---|:---:|:---:|
| Green Computing | CSE433 | 5 | 116 |
| Object Oriented Programming Using Java | CSIT120 | 5 | 81 |
| Network Basics | CSIT127 | 5 | 123 |
| Introduction to Database Management Systems | CSIT132 | 5 | 81 |
| Computational Statistics | CSIT139 | 5 | 89 |

The full list of topics is in the [study tree](docs/study-tree.md).

## What each lesson has

1. The big idea in short points
2. An everyday analogy
3. An animation you can play, pause and step through
4. A model you can change to see what happens
5. A worked example
6. A side-by-side comparison of things that are easy to mix up
7. A quiz that explains what you missed
8. A separate exam answer tab, with short and long answers

## Study tools

Open **Tools** at the top of the website. Everything is made from the lessons.

| Tool | What it does |
|---|---|
| Flash cards | Key words from every lesson. Cards you forget come back sooner, cards you know come back later |
| Match game | Join six words to their meanings against the clock |
| Practice test | 10, 20 or 30 mixed questions, with your weak topics at the end |
| Exam writing | Write an answer and check it against the model answer, or make a full practice paper |
| My mistakes | Keeps every question you got wrong until you get it right |
| Revision sheet | One module on one page, in book order, ready to print |
| Exam planner | Turns your exam dates into a short list for today |

Each subject also has a clickable mind map. You can search every topic, and your progress is saved in your browser.

| Lesson animation | Subject mind map |
|---|---|
| ![An animated lesson](docs/images/lesson.png) | ![A subject mind map](docs/images/mind-map.png) |

## Use it offline

Download [`index.html`](index.html) and open it in any browser. The whole website is in that one file, so it needs no internet.

## Project structure

```
index.html      The built website, served by GitHub Pages
src/            Source code: page, styles, scripts and lessons
  js/lessons/   One file of lessons per subject
tools/          Build script and browser tests
docs/           Study tree, book corrections, notes and screenshots
```

## Make changes

You need Bash, Python 3 and Node.js. Edit the files in `src/`, not `index.html`, then rebuild:

```bash
bash tools/build.sh
```

To run the browser tests:

```bash
pip install playwright
playwright install chromium
ONLY=gc:1.1 python3 tools/test.py   # lessons in Green Computing 1.1
python3 tools/test.py               # every lesson (slow)
```

## About the content

Topic names and order come from the course books. Where a book has a gap or a mistake, the lesson says so, and [book corrections](docs/book-corrections.md) lists them all. The course books themselves are not included here.

This is a student study project, not an official Amity University website.

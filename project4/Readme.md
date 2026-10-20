# HTML & JS Quiz Challenge

A simple, responsive multiple-choice quiz built with **HTML, CSS, and vanilla JavaScript**. Test your knowledge of HTML and JavaScript with 10 questions, a countdown timer, automatic answer checking, and a final score summary.

## Features

- **10 multiple-choice questions** covering HTML and JavaScript fundamentals.
- **10-second countdown** for each question.
- **Automatic scoring** for correct and incorrect answers.
- **Answer feedback** that highlights the correct option and a selected incorrect option.
- **Live score panel** showing total, correct, and incorrect answers.
- **Results screen** with the player's name, final score, and a performance message.
- **Play Again** option to restart the quiz.
- **Responsive design** with a soft lavender-and-blue theme.
- **No external libraries or frameworks required.**

## Preview

The interface includes a score panel, a countdown timer, a question card with four answer choices, and a results screen.

## Technologies

- **HTML5** — page structure and quiz controls.
- **CSS3** — layout, responsive styling, gradients, and visual effects.
- **JavaScript (ES6+)** — question data, DOM updates, timer logic, answer checking, scoring, and event handling.

## Project Structure

```text
HTML-JS-Quiz-Challenge/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

### 1. Download or clone the project

If the project is hosted in a Git repository, clone it:

```bash
git clone <repository-url>
```

Alternatively, download the project files into a folder on your computer.

### 2. Check the files

Make sure `index.html`, `style.css`, and `script.js` are in the same folder.

### 3. Run the quiz

Open `index.html` in a modern web browser such as Google Chrome, Microsoft Edge, or Firefox.

No package installation, build process, or local server is required for this version.

## How to Play

1. Enter your name when prompted.
2. Read the question and select one of the four options.
3. Click **Next** to submit your answer and continue.
4. Answer before the 10-second timer reaches zero. If time expires, the current question is marked and the quiz advances automatically.
5. Complete all 10 questions to see your final score.
6. Choose **Play Again** to restart or **Exit** to finish.

## Customizing Questions

Questions are stored in the `questions` array in `script.js`. Each question uses this structure:

```javascript
{
    qns: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language"
    ],
    ans: "Hyper Text Markup Language"
}
```

- `qns` — the question text.
- `options` — an array containing four answer choices.
- `ans` — the correct answer. It must match one of the option strings exactly.

To add a question, add another object with the same structure to the `questions` array. Keep the total-question display in `index.html` synchronized with the number of questions.

## Customizing the Design

Edit `style.css` to adjust the appearance:

- **Colors and gradients** — update the `background`, `color`, and gradient values.
- **Question card** — change `.question` padding, border, radius, or shadow.
- **Answer choices** — adjust `.op aside` and `.op label`.
- **Buttons** — customize `.next-btn`, `.yes`, and `.no`.
- **Responsive layout** — modify the `@media` rules for smaller screens.

## How Scoring Works

- A selected answer is correct when its value matches the question's `ans` string.
- An unanswered question is counted as incorrect.
- Each question is scored only once.
- The final result displays the number of correct answers out of 10.

## Browser Compatibility

Designed for current versions of Chrome, Edge, Firefox, and Safari. The project uses standard browser JavaScript and CSS features, including `querySelector`, `classList`, `setInterval`, and Flexbox.

## Known Behavior

- The player's name is requested once when the page loads. Restarting the quiz resets the questions and scores but keeps the same name.
- The **Exit** button replaces the page content with a thank-you message.
- The quiz is a front-end project; scores are not saved to a database or shared between sessions.

## Future Improvements

Possible enhancements include:

- A question progress bar.
- Randomized question and option order.
- A review screen showing every answer.
- Persistent high scores using local storage.
- Accessibility improvements and keyboard navigation.

## License

This project is provided for learning and personal use. Add a license file if you intend to distribute it under specific terms.


## Output Images   

![Project Image](./output/popup_name.png)
![Project Image](./output/name.png)
![Project Image](./output/que1.png)
![Project Image](./output/que2.png)
![Project Image](./output/clicked.png)
![Project Image](./output/right.png)
![Project Image](./output/select.png)
![Project Image](./output/score.png)
![Project Image](./output/end.png)

# Project Video

[ project4 Video](https://drive.google.com/file/d/1beWY5YGHnfMLBQsbSWIJeLzBcceXvFlc/view?usp=sharing)
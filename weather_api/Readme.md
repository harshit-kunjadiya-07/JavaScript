# 🌤️ Weather App

A responsive and user-friendly Weather Application built with **HTML, CSS, and JavaScript**. It uses the WeatherAPI to fetch and display real-time weather information for cities around the world.

## 📌 Project Overview

The Weather App allows users to search for a city and instantly view its current weather conditions, temperature, humidity, wind speed, and other weather details.

The application also displays the current date and time, weather icons, and dynamic day/night backgrounds.

## ✨ Key Features

- **Real-Time Weather:** Fetches current weather information using WeatherAPI.
- **City Search:** Search weather conditions by city name.
- **Temperature:** Displays current temperature in Celsius.
- **Weather Conditions:** Shows conditions such as sunny, cloudy, rainy, and snowy.
- **Weather Details:** Displays humidity, cloud percentage, and wind speed.
- **Date & Time:** Shows the location's local date and time.
- **Dynamic Background:** Changes the background according to day and night.
- **Weather Icons:** Displays icons based on current weather conditions.
- **Error Handling:** Handles invalid city names and API errors.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| WeatherAPI | Real-time weather data |
| Fetch API | API communication |

## 📁 Project Structure

```text
Weather-App/
│
├── index.html
├── style.css
├── script.js
│
└── image/
    ├── day/
    │   ├── clear.jpg
    │   ├── cloudy.jpg
    │   ├── rainy.jpg
    │   └── snowy.jpg
    │
    └── night/
        ├── clear.jpg
        ├── cloudy.jpg
        ├── rainy.jpg
        └── snowy.jpg
```

## ⚙️ Installation & Setup

**Step 1: Clone the Repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**Step 2: Open the Project**

Open the project folder in Visual Studio Code.

**Step 3: Configure WeatherAPI**

1. Visit [WeatherAPI.com](https://www.weatherapi.com/).
2. Create an account and get your API key.
3. Add your API key to the JavaScript API URL.

```javascript
const url = `https://api.weatherapi.com/v1/current.json?key=YOUR_API_KEY&q=${city}`;
```

**Step 4: Run the Application**

Open `index.html` using the VS Code Live Server extension.

## 🔗 API Integration

This project uses the WeatherAPI Current Weather endpoint:

```text
https://api.weatherapi.com/v1/current.json
```

The Fetch API requests weather information and receives JSON data.

Example:

```javascript
fetch(url)
    .then(response => response.json())
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.log(error);
    });
```

The received data is used to update the weather information dynamically on the webpage.

## 📚 JavaScript Concepts Implemented

- Arrays and Functions
- DOM Manipulation
- querySelector()
- Fetch API and Promises
- JSON Data Handling
- Conditional Statements
- Event Listeners
- Date and Time Methods
- Error Handling
- Dynamic HTML Updates

## 🎯 Project Objective

The main objective of this project is to understand how to integrate an external API with JavaScript and display real-time information through a dynamic web interface.

## 👨‍💻 Author

**Weather App Project**

Developed using HTML, CSS, and JavaScript.

---

*This project is created for learning and practicing frontend web development and API integration.*

## Output Images   

![Project Image](./output/day-clear.png)
![Project Image](./output/day-cloudy.png)
![Project Image](./output/day-rainy.png)
![Project Image](./output/day-snowy.png)
![Project Image](./output/night-clear.png)
![Project Image](./output/night-cloudy.png)
![Project Image](./output/rainy.png)
![Project Image](./output/rajkot.png)

# Project Video

[ project4 Video](https://drive.google.com/file/d/1Tk9V68pin90Sq3DAxPoQQ8G6igsr_9A7/view?usp=drive_link)
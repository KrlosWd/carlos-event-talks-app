
const fs = require('fs');

const talks = [
    {
        title: "The Future of JavaScript",
        speakers: ["Jane Doe"],
        categories: ["JavaScript", "Web Development"],
        description: "A look into the next features of JavaScript and how they will shape the future of web development."
    },
    {
        title: "CSS Grid and Flexbox: A Deep Dive",
        speakers: ["John Smith"],
        categories: ["CSS", "Web Design"],
        description: "Learn the ins and outs of CSS Grid and Flexbox to create complex and responsive layouts with ease."
    },
    {
        title: "Building Scalable APIs with Node.js",
        speakers: ["Peter Jones", "Mary Johnson"],
        categories: ["Node.js", "APIs", "Backend"],
        description: "A comprehensive guide to building scalable and maintainable APIs using Node.js and Express."
    },
    {
        title: "Introduction to Machine Learning with TensorFlow.js",
        speakers: ["Samantha Lee"],
        categories: ["Machine Learning", "JavaScript"],
        description: "Discover how to build and train machine learning models in the browser with TensorFlow.js."
    },
    {
        title: "State Management in React with Redux",
        speakers: ["David Chen"],
        categories: ["React", "State Management"],
        description: "An in-depth look at how to manage application state in React using the Redux library."
    },
    {
        title: "The Power of Serverless",
        speakers: ["Emily White"],
        categories: ["Serverless", "Cloud Computing"],
        description: "Learn how to build and deploy applications without managing servers using serverless technologies."
    }
];

const schedule = [];
let currentTime = new Date("2025-12-09T10:00:00");

for (let i = 0; i < talks.length; i++) {
    const talk = talks[i];
    const startTime = new Date(currentTime);
    const endTime = new Date(currentTime.getTime() + 60 * 60 * 1000);

    schedule.push({
        ...talk,
        duration: 60,
        startTime: startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        endTime: endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    currentTime = new Date(endTime.getTime() + 10 * 60 * 1000);

    if (i === 2) {
        currentTime = new Date(currentTime.getTime() + 60 * 60 * 1000);
    }
}

fs.writeFileSync('schedule.json', JSON.stringify(schedule, null, 2));
console.log("schedule.json has been generated successfully.");

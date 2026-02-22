const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const app = express();
const PORT = 3000;

app.engine('handlebars', engine({
    defaultLayout: 'main',
    extname: '.handlebars',
    partialsDir: ['views/partials/'],
    helpers: {
        section: function(name, options) {
            if (!this._sections) this._sections = {};
            this._sections[name] = options.fn(this);
            return null;
        }
    }
}));

app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    const context = {
        name: 'LENG Choumenlay',
        title: 'Student at American University of Phnon Penh',
        summary: 'Currently a Senior, Majoring in Information Technology Management (ITM)',
        internship: true, 
        portfolio: false,
        skills: [
            { name: 'Python/Java/C++', technical: true},
            { name: 'Team Collaboration', technical: false},
            { name: 'CISCO Networking Academy : Introduction to Cybersecurity', technical: false},
            { name: 'Coursera : Google IT Support Professional Certificate', technical: true},
            { name: 'Coursera : Google Cybersecurity Professional Certificate', technical: true}
        ],
        experiences: [
            {
                role: 'Data Science Camp 2023',
                duration: 'August 1th 2023 - August 14th 2023',
                highlights: [
                    'Introduction to the basics fundamental of Data',
                    'Collaborated with groups of student from Handong Global University',
                    'Learn Dart and Flutter programming language to create a small mobile application with the help of Microlearnable site (Handong University)'
                ]
            }
        ]
    };
    res.render('home', context);
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
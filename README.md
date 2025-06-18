# Terminal-Themed Portfolio Website

A modern, interactive terminal-themed portfolio website with a clean white background and colorful text. This portfolio simulates a terminal interface where visitors can type commands to explore your professional information.

## Features

- 🖥️ **Interactive Terminal Interface** - Fully functional command-line experience
- 🎨 **White Background with Colorful Text** - Unique twist on traditional dark terminals
- 📱 **Responsive Design** - Works perfectly on all devices
- ⚡ **Fast and Lightweight** - Pure HTML, CSS, and JavaScript
- 🔍 **Auto-completion** - Tab completion for commands
- 📜 **Command History** - Navigate through previous commands with arrow keys
- 🎯 **Multiple Commands** - Comprehensive set of portfolio commands

## Available Commands

| Command | Description |
|---------|-------------|
| `help` | Show all available commands |
| `about` | Learn about me |
| `skills` | View technical skills |
| `projects` | See recent projects |
| `experience` | View work experience |
| `education` | See educational background |
| `contact` | Get contact information |
| `social` | View social media links |
| `resume` | Download resume |
| `clear` or `cls` | Clear the terminal |
| `history` | Show command history |
| `whoami` | Display current user |
| `date` | Show current date and time |
| `echo [message]` | Display a message |
| `ls` | List directory contents |
| `pwd` | Show current directory |

## Quick Start

1. **Clone or download** this repository
2. **Open `index.html`** in your web browser
3. **Start typing commands** to explore the portfolio

## Customization

### 1. Personal Information

Edit the `portfolioData` object in `script.js` (around line 35) with your information:

```javascript
this.portfolioData = {
    name: "Your Name",
    title: "Your Job Title",
    location: "Your City, Country",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    website: "https://yourwebsite.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourprofile",
    twitter: "https://twitter.com/yourusername",
    
    about: "Your professional summary...",
    // ... rest of your data
};
```

### 2. Skills

Update the skills section with your technologies:

```javascript
skills: {
    "Programming Languages": ["JavaScript", "Python", "Java"],
    "Frontend": ["React", "Vue.js", "HTML5", "CSS3"],
    "Backend": ["Node.js", "Express", "Django"],
    // Add more categories as needed
}
```

### 3. Projects

Add your projects to showcase:

```javascript
projects: [
    {
        name: "Project Name",
        description: "Project description...",
        technologies: ["Tech1", "Tech2", "Tech3"],
        link: "https://github.com/yourusername/project"
    },
    // Add more projects
]
```

### 4. Experience

Update your work experience:

```javascript
experience: [
    {
        company: "Company Name",
        position: "Your Position",
        duration: "Start - End Date",
        description: "What you accomplished..."
    },
    // Add more experiences
]
```

### 5. Education

Add your educational background:

```javascript
education: [
    {
        degree: "Your Degree",
        school: "School Name",
        year: "Graduation Year",
        gpa: "3.8/4.0" // Optional
    }
]
```

## Color Customization

The website uses a white background with colorful accents. You can customize colors in `style.css`:

### Main Color Variables
- **Purple** (`#6f42c1`) - Prompts and headers
- **Teal** (`#20c997`) - Commands and success states
- **Blue** (`#0d6efd`) - Links
- **Red** (`#dc3545`) - Errors and highlights
- **Gray** (`#6c757d`) - Secondary text

### Background Colors
- **Main Background**: `linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)`
- **Terminal Background**: `#ffffff`
- **Header Background**: `linear-gradient(135deg, #f8f9fa 0%, #dee2e6 100%)`

## Adding New Commands

To add a new command, follow these steps:

1. **Add the command to the commands object** in `script.js`:
```javascript
this.commands = {
    // ... existing commands
    newcommand: this.newCommandFunction
};
```

2. **Create the command function**:
```javascript
newCommandFunction(args) {
    const output = "Your command output here";
    this.addOutput(output, 'command-output');
}
```

3. **Update the help command** to include your new command.

## Browser Compatibility

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## Performance

- **Bundle Size**: ~15KB (all files combined)
- **Load Time**: < 100ms on average connection
- **Memory Usage**: < 5MB typical usage

## Deployment

### GitHub Pages
1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://yourusername.github.io/repository-name`

### Netlify
1. Drag and drop your project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository for automatic deployments

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in your project directory
3. Follow the prompts

## File Structure

```
terminal-portfolio/
├── index.html          # Main HTML structure
├── style.css           # Styling and layout
├── script.js           # Interactive functionality
└── README.md           # This documentation
```

## Keyboard Shortcuts

- **Enter** - Execute command
- **Tab** - Auto-complete command
- **↑/↓ Arrow Keys** - Navigate command history
- **Escape** - Hide suggestions

## Advanced Features

### Auto-completion
The terminal supports tab completion for commands. Start typing a command and press Tab to complete it.

### Command History
Use the up and down arrow keys to navigate through your command history, just like a real terminal.

### Command Suggestions
As you type, the terminal will show suggestions for matching commands.

## Tips for Customization

1. **Keep it Simple** - The beauty is in the minimalistic design
2. **Use Consistent Colors** - Stick to the established color scheme
3. **Test on Mobile** - Ensure your customizations work on all devices
4. **Optimize Images** - If you add images, compress them for fast loading
5. **Update Regularly** - Keep your portfolio information current

## Contributing

Feel free to fork this project and submit pull requests for improvements!

## License

This project is open source and available under the [MIT License](LICENSE).

---

**Made with ❤️ and lots of ☕**

Start typing `help` to explore the portfolio!

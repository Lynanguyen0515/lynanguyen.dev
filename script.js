// Terminal Portfolio JavaScript
class TerminalPortfolio {
    constructor() {
        this.input = document.getElementById('terminal-input');
        this.content = document.getElementById('terminal-content');
        this.cursor = document.getElementById('cursor');
        this.suggestions = document.getElementById('suggestions');
        
        this.commandHistory = [];
        this.historyIndex = -1;
        this.currentInput = '';
        
        this.commands = {
            help: this.helpCommand,
            about: this.aboutCommand,
            skills: this.skillsCommand,
            projects: this.projectsCommand,
            experience: this.experienceCommand,
            education: this.educationCommand,
            contact: this.contactCommand,
            clear: this.clearCommand,
            cls: this.clearCommand,
            history: this.historyCommand,
            whoami: this.whoamiCommand,
            date: this.dateCommand,
            echo: this.echoCommand,
            ls: this.lsCommand,
            pwd: this.pwdCommand,
            resume: this.resumeCommand,
            theme: this.themeCommand,
            achievements: this.achievementsCommand
        };
        
        // Portfolio Data - Replace with your actual information
        this.portfolioData = {
            name: "Ly Na Nguyen",
            title: "AI & Security Engineer | ex-Microsoft, Amazon, and Deloitte | Hackathon Organizer",
            location: "New York, NY",
            email: "lyna.nguyen@columbia.edu",
            website: "https://lynanguyen0515.github.io",
            github: "https://github.com/Lynanguyen0515",
            linkedin: "https://linkedin.com/in/lynang15",
            twitter: "https://twitter.com/Lynnn_2333",
            
            about: `Recent Columbia University Computer Science graduate with hands-on experience at 
Microsoft and Amazon. Security Engineer Intern at Microsoft (2024) where I built network 
security detection functions and led purple team operations. Two-time Amazon Software 
Developer Intern (2022-2023) optimizing AWS tools and DynamoDB performance. Currently 
(ISC)² Certified in Cybersecurity and working on Security+ certification. When I'm not 
breaking my own code, you can find me CTF-ing, hiking, or playing Overwatch. Passionate 
about AI engineering, cybersecurity, and building automated security tools.`,
            
            skills: {
                "Programming Languages": ["Python", "Java", "JavaScript", "HTML/CSS", "C/C++"],
                "Cloud & Infrastructure": ["AWS DynamoDB", "AWS IAM", "Apollo", "AutoGluon"],
                "Cybersecurity": ["Network Security Detection", "Purple Team Operations", "Threat Analysis", "SCUBA Platform", "CTF Competitions"],
                "Machine Learning & AI": ["AutoGluon", "ML Model Building", "Data Analytics", "Python ML Frameworks"],
                "Development Tools": ["Git", "GitHub", "Cuckoo Sandbox", "Linux", "Documentation"],
                "Certifications": ["(ISC)² Certified in Cybersecurity", "Security+ (In Progress)"]
            },
            
            projects: [
                {
                    name: "Automated Pentesting Tool",
                    description: "Currently developing an open source automated penetration testing tool to streamline security assessments.",
                    technologies: ["Python", "Security Frameworks", "Automation"],
                    link: "https://github.com/Lynanguyen0515"
                },
                {
                    name: "CUEats",
                    description: "Python-based application for Columbia University students to discover and share dining experiences.",
                    technologies: ["Python", "Web Development"],
                    link: "https://github.com/Lynanguyen0515/CUEats"
                },
                {
                    name: "CTF Learning Repository",
                    description: "Collection of Capture The Flag challenges and solutions from CodePath cybersecurity class.",
                    technologies: ["Cybersecurity", "CTF", "Security Tools"],
                    link: "https://github.com/Lynanguyen0515/CodePath-CTF-Class"
                },
                {
                    name: "RTC Textbook Repository",
                    description: "Educational resource repository for academic coursework and reference materials.",
                    technologies: ["Documentation", "Academic Resources"],
                    link: "https://github.com/Lynanguyen0515/RTC-Textbook-Repo"
                }
            ],
            
            experience: [
                {
                    company: "Microsoft",
                    position: "Security Engineer Intern",
                    duration: "May 2024 - August 2024",
                    location: "Redmond, WA",
                    description: "• Authored and onboarded 10+ network security detection functions and ICMS Publishers to SCUBA, Microsoft's internal detection platform, resulting in 28,000+ attempted intrusions triggered within 1.5 months.<br>• Proactively identified and investigated 10+ activity logs and threats as part of a purple team operation, analyzing telemetry coverage and deriving 5+ security gap hypotheses from security promises.<br>• Organized 10+ events with over 300 total attendees, serving in roles such as Microsoft's Early-in-Career Lead, Asians Interns ERG Lead, InternHack Networking Team member, and Women in Security at Microsoft panel host."
                },
                {
                    company: "Amazon",
                    position: "Software Developer Intern",
                    duration: "May 2023 - July 2023",
                    location: "Seattle, WA",
                    description: "• Researched, designed, and implemented Python scripts to optimize our peak readiness tool's UI/UX and reduced AWS DynamoDB storage size by over 43% through converting over 550,000 document answers from HTML to markdown, significantly reducing storage cost and improved site performance.<br>• Led the effort and delivered a presentation to the intern cohort on strategies for maximizing internship experiences and effectively preparing for final presentations, providing actionable insights and best practices."
                },
                {
                    company: "Amazon",
                    position: "Software Developer Intern",
                    duration: "June 2022 - August 2022",
                    location: "Seattle, WA",
                    description: "• Contributed to the refactoring process of RADAR, an internal tool used within Amazon for peak preparation across 30+ organizations and 5,000+ engineers, optimized for speed, usability, and efficiency across networks.<br>• Designed, implemented, and tested DynamoDB Data Access Objects for the project using AWS DynamoDB, IAM, Java, and Apollo. Optimized the software development life cycle by creating documentation for the codebase.<br>• Completed 8+ hours of Machine Learning University course focusing on building ML models for data analytic using AutoGluon and Python, an AIML framework."
                }
            ],
            
            education: [
                {
                    degree: "Bachelor of Science in Computer Science",
                    school: "Columbia University",
                    year: "2024",
                    gpa: "Available upon request"
                }
            ]
        };
        
        this.init();
    }
    
    init() {
        this.input.addEventListener('keydown', this.handleKeyDown.bind(this));
        this.input.addEventListener('input', this.handleInput.bind(this));
        this.input.addEventListener('blur', () => {
            setTimeout(() => this.input.focus(), 100);
        });
        
        // Auto-focus the input
        this.input.focus();
        
        // Handle window clicks to maintain focus
        document.addEventListener('click', (e) => {
            if (e.target.closest('.terminal-window')) {
                this.input.focus();
            }
        });
        
        // Initialize cursor position
        this.updateCursor();
    }
    
    handleKeyDown(e) {
        switch (e.key) {
            case 'Enter':
                e.preventDefault();
                this.processCommand();
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.navigateHistory(-1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                this.navigateHistory(1);
                break;
            case 'Tab':
                e.preventDefault();
                this.handleTabCompletion();
                break;
            case 'Escape':
                e.preventDefault();
                this.hideSuggestions();
                break;
        }
    }
    
    handleInput() {
        this.currentInput = this.input.value;
        this.updateCursor();
        this.showSuggestions();
    }
    
    updateCursor() {
        const inputRect = this.input.getBoundingClientRect();
        const text = this.input.value;
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        context.font = getComputedStyle(this.input).font;
        const textWidth = context.measureText(text).width;
        
        this.cursor.style.left = textWidth + 'px';
    }
    
    processCommand() {
        const command = this.input.value.trim();
        if (command) {
            this.addToHistory(command);
            this.addCommandLine(command);
            this.executeCommand(command);
        }
        this.clearInput();
        this.hideSuggestions();
        this.scrollToBottom();
    }
    
    addCommandLine(command) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        line.innerHTML = `
            <span class="prompt">lynanguyen@techgirly:~$</span>
            <span class="command">${this.escapeHtml(command)}</span>
        `;
        this.content.appendChild(line);
    }
    
    executeCommand(input) {
        const [command, ...args] = input.toLowerCase().split(' ');
        
        if (this.commands[command]) {
            this.commands[command].call(this, args);
        } else {
            this.addOutput(`Command not found: ${command}. Type 'help' for available commands.`, 'error-output');
        }
    }
    
    // Command implementations
    helpCommand() {
        const helpText = `
<div class="help-command">
    <div class="command-name">Available Commands:</div>
    <div class="command-desc">help         - Show this help message</div>
    <div class="command-desc">about        - Learn about me</div>
    <div class="command-desc">skills       - View my technical skills</div>
    <div class="command-desc">projects     - See my recent projects</div>
    <div class="command-desc">experience   - View my work experience</div>
    <div class="command-desc">education    - See my educational background</div>
    <div class="command-desc">contact      - Get my contact information</div>
    <div class="command-desc">achievements - View my accomplishments & GitHub achievements</div>
    <div class="command-desc">resume       - Download my resume</div>
    <div class="command-desc">clear/cls    - Clear the terminal</div>
    <div class="command-desc">history      - Show command history</div>
    <div class="command-desc">whoami       - Display current user</div>
    <div class="command-desc">date         - Show current date and time</div>
    <div class="command-desc">echo         - Display a message</div>
    <div class="command-desc">ls           - List directory contents</div>
    <div class="command-desc">pwd          - Show current directory</div>
</div>
        `;
        this.addOutput(helpText, 'command-output');
    }
    
    aboutCommand() {
        const aboutText = `
<div class="command-output">
    <h3 style="color: #6f42c1; margin-bottom: 10px;">${this.portfolioData.name}</h3>
    <p style="color: #20c997; margin-bottom: 10px;">${this.portfolioData.title}</p>
    <p style="color: #6c757d; margin-bottom: 5px;">📍 ${this.portfolioData.location}</p>
    <p style="margin-top: 15px;">${this.portfolioData.about}</p>
</div>
        `;
        this.addOutput(aboutText, 'info-output');
    }
    
    skillsCommand() {
        let skillsHtml = '<div class="command-output">';
        
        for (const [category, skills] of Object.entries(this.portfolioData.skills)) {
            skillsHtml += `
                <div class="skills-category">
                    <div class="skills-title">${category}:</div>
                    <div class="skills-list">
                        ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
            `;
        }
        
        skillsHtml += '</div>';
        this.addOutput(skillsHtml, 'success-output');
    }
    
    projectsCommand() {
        let projectsHtml = '<div class="command-output">';
        
        this.portfolioData.projects.forEach((project, index) => {
            projectsHtml += `
                <div class="project-item">
                    <div class="project-title">${project.name}</div>
                    <div class="project-description">${project.description}</div>
                    <div class="project-tech">Technologies: ${project.technologies.join(', ')}</div>
                    ${project.link ? `<div style="margin-top: 8px;"><a href="${project.link}" class="contact-link" target="_blank">View Project →</a></div>` : ''}
                </div>
            `;
        });
        
        projectsHtml += '</div>';
        this.addOutput(projectsHtml, 'info-output');
    }
    
    experienceCommand() {
        let expHtml = '<div class="command-output">';
        
        this.portfolioData.experience.forEach(exp => {
            expHtml += `
                <div class="project-item">
                    <div class="project-title">${exp.position}</div>
                    <div style="color: #20c997; margin-bottom: 8px;">${exp.company} | ${exp.duration}${exp.location ? ` | ${exp.location}` : ''}</div>
                    <div class="project-description">${exp.description}</div>
                </div>
            `;
        });
        
        expHtml += '</div>';
        this.addOutput(expHtml, 'success-output');
    }
    
    educationCommand() {
        let eduHtml = '<div class="command-output">';
        
        this.portfolioData.education.forEach(edu => {
            eduHtml += `
                <div class="project-item">
                    <div class="project-title">${edu.degree}</div>
                    <div style="color: #20c997; margin-bottom: 8px;">${edu.school} | ${edu.year}</div>
                    ${edu.gpa ? `<div class="project-description">GPA: ${edu.gpa}</div>` : ''}
                </div>
            `;
        });
        
        eduHtml += '</div>';
        this.addOutput(eduHtml, 'info-output');
    }
    
    contactCommand() {
        const contactHtml = `
<div class="contact-info">
    <div class="contact-item">
        <span class="contact-label">Email:</span>
        <a href="mailto:${this.portfolioData.email}" class="contact-link">${this.portfolioData.email}</a>
    </div>
    <div class="contact-item">
        <span class="contact-label">Phone:</span>
        <span class="contact-value">${this.portfolioData.phone}</span>
    </div>
    <div class="contact-item">
        <span class="contact-label">Website:</span>
        <a href="${this.portfolioData.website}" class="contact-link" target="_blank">${this.portfolioData.website}</a>
    </div>
    <div class="contact-item">
        <span class="contact-label">Location:</span>
        <span class="contact-value">${this.portfolioData.location}</span>
    </div>
    <div class="contact-item">
        <span class="contact-label">GitHub:</span>
        <a href="${this.portfolioData.github}" class="contact-link" target="_blank">${this.portfolioData.github}</a>
    </div>
    <div class="contact-item">
        <span class="contact-label">LinkedIn:</span>
        <a href="${this.portfolioData.linkedin}" class="contact-link" target="_blank">${this.portfolioData.linkedin}</a>
    </div>
    <div class="contact-item">
        <span class="contact-label">Twitter:</span>
        <a href="${this.portfolioData.twitter}" class="contact-link" target="_blank">${this.portfolioData.twitter}</a>
    </div>
</div>
        `;
        this.addOutput(contactHtml, 'success-output');
    }
    

    
    clearCommand() {
        this.content.innerHTML = '';
    }
    
    historyCommand() {
        if (this.commandHistory.length === 0) {
            this.addOutput('No commands in history.', 'command-output');
            return;
        }
        
        const historyHtml = this.commandHistory
            .map((cmd, index) => `<div>${index + 1}. ${this.escapeHtml(cmd)}</div>`)
            .join('');
        
        this.addOutput(historyHtml, 'command-output');
    }
    
    whoamiCommand() {
        this.addOutput('Lyn, your friendly techie, gamer, and ai engineer.', 'command-output');
    }
    
    dateCommand() {
        const now = new Date();
        this.addOutput(now.toString(), 'command-output');
    }
    
    echoCommand(args) {
        const message = args.join(' ');
        this.addOutput(message || '', 'command-output');
    }
    
    lsCommand() {
        const files = ['about.txt', 'skills.txt', 'projects.txt', 'experience.txt', 'education.txt', 'contact.txt', 'achievements.txt', 'resume.pdf'];
        this.addOutput(files.join('  '), 'command-output');
    }
    
    pwdCommand() {
        this.addOutput('/home/lynanguyen/portfolio', 'command-output');
    }
    
    resumeCommand() {
        this.addOutput('Resume download functionality would be implemented here. <a href="#" class="contact-link">Download Resume (PDF)</a>', 'success-output');
    }
    
    themeCommand(args) {
        if (args.length === 0) {
            this.addOutput('Available themes: light (current), dark, hacker, minimal', 'command-output');
        } else {
            this.addOutput(`Theme functionality would switch to: ${args[0]}`, 'info-output');
        }
    }
    
    achievementsCommand() {
        const achievementsHtml = `
<div class="command-output">
    <h3 style="color: #6f42c1; margin-bottom: 15px;">🏆 GitHub Achievements & Personal Accomplishments</h3>
    
    <div class="project-item">
        <div class="project-title">🦈 Pull Shark x2</div>
        <div class="project-description">Merged multiple pull requests - Contributing to open source projects</div>
    </div>
    
    <div class="project-item">
        <div class="project-title">🎯 YOLO</div>
        <div class="project-description">Merged a pull request without code review - Living dangerously!</div>
    </div>
    
    <div class="project-item">
        <div class="project-title">⚡ Quickdraw</div>
        <div class="project-description">Closed an issue or pull request within 5 minutes of opening</div>
    </div>
    
    <div class="project-item">
        <div class="project-title">🎓 Columbia University CS Graduate</div>
        <div class="project-description">Graduated with a degree in Computer Science (2024)</div>
    </div>
    
    <div class="project-item">
        <div class="project-title">🔐 (ISC)² Certified in Cybersecurity</div>
        <div class="project-description">Professional cybersecurity certification achieved</div>
    </div>
    
    <div class="project-item">
        <div class="project-title">🏔️ Hiking Enthusiast</div>
        <div class="project-description">Exploring trails and enjoying the great outdoors</div>
    </div>
    
    <div class="project-item">
        <div class="project-title">🎮 Overwatch Fanatic</div>
        <div class="project-description">Maybe a bit too much gaming, but who's counting?</div>
    </div>
</div>
        `;
        this.addOutput(achievementsHtml, 'success-output');
    }
    

    
    // Utility methods
    addOutput(content, className = 'command-output') {
        const output = document.createElement('div');
        output.className = `output ${className}`;
        output.innerHTML = content;
        this.content.appendChild(output);
    }
    
    addToHistory(command) {
        this.commandHistory.push(command);
        this.historyIndex = this.commandHistory.length;
    }
    
    navigateHistory(direction) {
        if (this.commandHistory.length === 0) return;
        
        this.historyIndex += direction;
        
        if (this.historyIndex < 0) {
            this.historyIndex = 0;
        } else if (this.historyIndex >= this.commandHistory.length) {
            this.historyIndex = this.commandHistory.length;
            this.input.value = this.currentInput;
            return;
        }
        
        this.input.value = this.commandHistory[this.historyIndex];
        this.updateCursor();
    }
    
    clearInput() {
        this.input.value = '';
        this.currentInput = '';
        this.historyIndex = this.commandHistory.length;
        this.updateCursor();
    }
    
    scrollToBottom() {
        setTimeout(() => {
            this.content.scrollTop = this.content.scrollHeight;
        }, 100);
    }
    
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
    
    showSuggestions() {
        const input = this.input.value.toLowerCase();
        if (input.length < 1) {
            this.hideSuggestions();
            return;
        }
        
        const matches = Object.keys(this.commands).filter(cmd => 
            cmd.startsWith(input)
        );
        
        if (matches.length === 0) {
            this.hideSuggestions();
            return;
        }
        
        this.suggestions.innerHTML = matches
            .map(cmd => `<div class="suggestion-item" data-command="${cmd}">${cmd}</div>`)
            .join('');
        
        this.suggestions.style.display = 'block';
        
        // Add click handlers for suggestions
        this.suggestions.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                this.input.value = item.dataset.command;
                this.hideSuggestions();
                this.input.focus();
                this.updateCursor();
            });
        });
    }
    
    hideSuggestions() {
        this.suggestions.style.display = 'none';
    }
    
    handleTabCompletion() {
        const input = this.input.value.toLowerCase();
        const matches = Object.keys(this.commands).filter(cmd => 
            cmd.startsWith(input)
        );
        
        if (matches.length === 1) {
            this.input.value = matches[0];
            this.updateCursor();
            this.hideSuggestions();
        } else if (matches.length > 1) {
            this.showSuggestions();
        }
    }
}

// Initialize the terminal when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TerminalPortfolio();
});

import React from 'react'
import MacWindow from './MacWindow'
import Terminal from 'react-console-emulator'
import "./cli.scss"

const commands= {
    about: {
      description: "About me",
      fn: () => `
  Hi, I'm Nikhil Suiwal 👋
  Frontend Developer focused on building interactive web apps.
  Currently learning and improving every day 🚀
  `
    },
  
    skills: {
      description: "My skills",
      fn: () => `
  Tech Stack:
  
  - HTML
  - CSS
  - JavaScript
  - React.js
  
  Learning:
  - Advanced React
  - UI/UX
  `
    },
  
    projects: {
      description: "My projects",
      fn: () => `
  Projects:
  
  1. Mac OS UI Clone 💻
  2. React Auth System 🔐
  3. Task Manager App ✅
  `
    },
  
    contact: {
      description: "Contact info",
      fn: () => `
  📧 Email: nikhilsuiwal@example.com
  🔗 LinkedIn: linkedin.com/in/nikhilsuiwal
  🐱 GitHub: github.com/nikhilsuiwal
  `
    },
  
    resume: {
      description: "View resume",
      fn: () => {
        window.open("/resume.pdf"); // later add your resume
        return "Opening resume...";
      }
    },
  
    echo: {
      description: "Echo text",
      usage: "echo <text>",
      fn: (...args) => args.join(" ")
    }
  }
  const welcomeMessage = `👨‍💻 Welcome to Nikhil's Terminal

Type "help" to see all available commands.
`

const Cli = ({windowName, setWindowsState}) => {

  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
        <div className="cli-window">
            <Terminal.default
            commands={commands} 
            welcomeMessage={welcomeMessage}
            promptLabel={'nikhilsuiwal:~$'} 
            promptLabelStyle= {{color: "#00ff00"}}
            
            />
            
        </div>
    </MacWindow>
  )
}

export default Cli

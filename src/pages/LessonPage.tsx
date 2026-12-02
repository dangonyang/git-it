import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import Terminal from './terminal'
import logoIcon from '../images/logo.png'
import './LessonPage.css'

export type LessonStep = { title: string; text: string }

type LessonPageProps = {
    pages: LessonStep[]
    allowedGitSubcommands: string[]
    allowedCommands?: string[]
    showBranch?: boolean
}

// Every lesson currently allows the same shell commands, so this is the default
const DEFAULT_COMMANDS = ['clear', 'cls', 'ls', 'cd', 'cat', 'touch', 'rm', 'mkdir', 'rmdir', 'mv', 'echo', 'git']

export default function LessonPage({ pages, allowedGitSubcommands, allowedCommands = DEFAULT_COMMANDS, showBranch = true }: LessonPageProps) {
    const navigate = useNavigate()
    const [pageIndex, setPageIndex] = useState(0)

    const handleNext = () => {
        if (pageIndex < pages.length - 1) {
            setPageIndex(pageIndex + 1)
        } else {
            confetti({ particleCount: 150, spread: 70, colors: ['#ffcdb2', '#B5828C', '#E5989B'], zIndex: 999 })
            setTimeout(() => navigate('/lessons'), 3000)
        }
    }

    const handleBack = () => {
        if (pageIndex > 0) setPageIndex(pageIndex - 1)
    }

    useEffect(() => {
        document.querySelector('.l1box-content')?.scrollTo(0, 0)
    }, [pageIndex])

    return (
        <div className="l1-terminal-page">
            <div className="logo-wrapper">
                <img src={logoIcon} alt="logo" className="logo-icon" />
                <span className="logo">git-it!</span>
            </div>
            <div className="container">
                <div className="l1box-container">
                    <div className="l1box-header">
                        <div className="red-dot-btn">
                            <button className="red-dot-btn" onClick={() => navigate('/lessons')}></button>
                        </div>
                    </div>
                    <div className="l1box">
                        <div className="l1box-content">
                            <h1 className="l-title">{pages[pageIndex].title}</h1>
                            <p className="l-text" dangerouslySetInnerHTML={{ __html: pages[pageIndex].text.replace(/\n/g, '<br/>') }} />
                            <div className="button-row">
                                {pageIndex > 0
                                    ? <button className="back-btn" onClick={handleBack}>{"<"}</button>
                                    : <div className="spacer"></div>}
                                <button className="next-btn" onClick={handleNext}>
                                    {pageIndex === pages.length - 1 ? "FINISH" : ">"}
                                </button>
                            </div>
                        </div>
                    </div>
                    <Terminal
                        allowedCommands={allowedCommands}
                        allowedGitSubcommands={allowedGitSubcommands}
                        showBranch={showBranch}
                    />
                </div>
            </div>
        </div>
    )
}
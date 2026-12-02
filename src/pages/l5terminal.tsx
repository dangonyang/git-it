import LessonPage, {type LessonStep } from './LessonPage'

const pages: LessonStep[] = [
    {
        title: "Commit 5: Viewing History",
        text: "So far, we’ve seen a lot about commits, but how can we see the history of them?\n\nIn Lesson 3, we learned about the <b>git status</b> command, which helps us find out what branch we’re on, unstaged/staged changes, and whether we’re behind or ahead of our current branch.\n\nNow, let’s learn a new command: <b>git diff</b>.\n\nThis helps us see the exact line-by-line changes between your working files and the last commit, or between two branches.\n\nTry it out!"
    },
    {
        title: "Commit 5A: git diff",
        text: "<b>git diff</b> is a great command for checking what’s different about your code before committing.\n\nIt shows you exactly what lines were added, removed, or changed.\n\nYou can also compare against another branch by doing <b>git diff &lt;branch_name&gt;</b>.\n\nThis is especially useful when you want to double-check your work before saving it."
    },
    {
        title: "Commit 5B: git log",
        text: "There are times where someone might’ve deleted a feature that you wanted to keep a few commits ago, but you don’t know which one.\n\nTo find it, type <b>git log</b>.\n\nThis command shows the full commit history of your branch, including who made each commit, when they made it, and the commit message.\n\nIf your team writes good commit messages, this makes tracking changes much easier!"
    },
    {
        title: "Commit 5C: git log --oneline",
        text: "Commit histories can get very long and overwhelming.\n\nTo make it easier to read, you can condense each commit into a single line by typing <b>git log --oneline</b>.\n\nThis gives you a quick overview of your project’s history without too much detail.\n\nUse this when you just need a fast summary."
    },
    {
        title: "Commit 5D: git blame",
        text: "Another way to detect bugs is <b>git blame</b>.\n\nThis command tells you who last modified each line of a specific file.\n\nIt also shows which commit introduced that change.\n\nThis can help you understand why certain code was written and track down bugs more easily."
    },
    {
        title: "Commit 5E: Tips & Conclusion",
        text: "As of now, you’ve learned how to view your repository’s commit history.\n\nYou should take advantage of these commands when reviewing your own code and your teammates’ contributions.\n\nThey can help you resolve bugs and understand how your project evolved over time.\n\nHere’s a summary of commands you learned in this lesson:\n- git diff\n- git log\n- git log --oneline\n- git blame\n\nCongratulations! You’ve finished the first five lessons.\n\nIf you’re still confused about Git commands, don’t worry—the best way to learn is by using them in real projects.\n\nPress <b>FINISH</b> whenever you’re ready!"
    }
]

export default function Lesson5() {
    return <LessonPage pages={pages} allowedGitSubcommands={['init', 'clone', 'branch', 'checkout', 'status', 'add', 'commit', 'push', 'reset', 'revert', 'pull', 'fetch', 'merge', 'rebase', 'diff', 'log', 'blame', 'restore']} />
}

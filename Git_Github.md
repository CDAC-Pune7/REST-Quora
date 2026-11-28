# Git and Github notes
## what is Git ?
- Free and open source **version control system**
- version control system --> tools that help to tracks changes in code
- Uses
    1. track histroy 
    2. help to collaborate
## what is Github?
    website where we host repositories(repo) online

## steps to create repository on GitHub
1. Sign in at github.com.
2. Click + (top-right) → New repository.
3. Enter a repo name (no spaces, e.g. my-first-repo).
4. Choose Public or Private.
5. Optionally tick Add a README, and pick a .gitignore and license.
6. Click Create repository

>**Note** : A commit is a saved snapshot of project at a specific moment in Git.

### install git
1. download git from https://git-scm.com/
2. Enter : git --> to see all commands of git

## configuring git
```bash
git config --global user.name "my Name"
git config --global user.email "someone@email.com"
```
Check git configuration : 
```bash
git config --global user.name
git config --global user.email
git config --global --list
```
## Basics Commands
### clone command
1. cloning a repository on our local machine
2. git clone <-Repo link->
3. eg. git clone https://github.com/CDAC-Pune7/REST-Quora.git

>**Note** to see hiden files : ls -force

### status command
1. displays the state of the code
2. git status 

### add command
1. adds new or changed files in working directory to the git staging area.
2. git add <-file name->
3. for adding all files use 
    - git add .
4. eg. git add style.css

### commit command
1. it is the record of change
2. git commit -m "some message"
3. eg. git commit -m "added style.css"

### push command
1. upload local repo content to remote repo
2. git push origin main

## coverting Project to github repository

### init command
1. used to create a new git repo
2. git init
3. git add .
4. git commit -m "first commit"
5. git remote add origin <-link->
    1. create a new repo
    2. copy the link of repo
    3. git remote add origin https://github.com/CDAC-Pune7/REST-Quora.git
6. git remote -v (to verify remote)
7. git push origin main

>**Note** : instead of writing "git push origin main" every time we can type "git push" run the following command --> "git push -u origin main"

>**Note** : incase we just modify the content and did not create new file then run the following command --> git commit -am "git notes updated!"

## git Branches
![Brach workflow](images/image.png)
### Basic Branch commands
1. git branch (to check branch)
2. git branch -M main (to rename branch)
3. git checkout -b <-new branch name-> (to create new branch)
    - eg. git checkout -b feature1
4. git checkout <-brach name-> (to navigate)
    - eg. git checkout main
5. git branch -d <-branch name-> (to delete branch)
    eg. git git branch -d test

> **note** : create app.js in REST folder and switch to feature1 branch
### setting Upstream branch
    1. git push --set-upstream origin feature1

### Merging code (2 or 3 use any one approch)
1. git diff <-branch name-> (to compare commits,branches,files and more)
    - right now we are in feature1 branch 
    - eg. git diff main
2. git merge <-branch name-> (to merge 2 branches)
    eg. git merge main
3. create PR (on github)
    1. it lets us tell others about changes we have pushed to a branch in a repository on github
        - merge feature1 file to main in github.
    2. pull command
        - used to fetch and downlaod content from a remote repo and immedialtey update the local repo to match that content.
        (asumming changes are made in feature1 and we are on feature1 branch)
        1. git checkout main
        2. git pull origin main

### Merge Conflicts
1. An event that takes place when git is unable to automatically resolve differences in code blw two commits.
# Git and GitHub Notes
## What is Git ?
- Free and open source **version control system**
- Version control system --> tools that help to tracks changes in code
- Uses
    1. Track histroy 
    2. Help to collaborate
## What is GitHub?
    Website where we host repositories(repo) online

## Steps to create repository on GitHub
1. Sign in at github.com.
2. Click + (top-right) → New repository.
3. Enter a repo name (no spaces, e.g. my-first-repo).
4. Choose Public or Private.
5. Optionally tick Add a README, and pick a .gitignore and license.
6. Click Create repository

>**Note** : A commit is a saved snapshot of project at a specific moment in Git.

### Install Git
1. Download Git from https://git-scm.com/
2. Enter : git --> to see all commands of Git

## Configuring Git
```bash
git config --global user.name "my Name"
git config --global user.email "someone@email.com"
```
Check Git configuration : 
```bash
git config --global user.name
git config --global user.email
git config --global --list
```
## Basics Commands
### Clone command
1. Cloning a repository on our local machine
2. git clone <-Repo link->
3. Eg. git clone https://github.com/CDAC-Pune7/REST-Quora.git

>**Note** to see hiden files : ls -force

### Status command
1. Displays the state of the code
2. git status 

### Add command
1. Adds new or changed files in working directory to the Git staging area.
2. git add <-file name->
3. For adding all files use 
    - git add .
4. Eg. git add style.css

### Commit command
1. It is the record of change
2. git commit -m "some message"
3. Eg. git commit -m "added style.css"

### Push command
1. Upload local repo content to remote repo
2. git push origin main

## Coverting Project to GitHub repository

### Init command
1. Used to create a new Git repo
2. git init
3. git add .
4. git commit -m "first commit"
5. git remote add origin <-link->
    1. Create a new repo
    2. Copy the link of repo
    3. git remote add origin https://github.com/CDAC-Pune7/REST-Quora.git
6. git remote -v (to verify remote)
7. git branch -m main
8. git push origin main

>**Note** : Instead of writing "git push origin main" every time we can type "git push" run the following command --> "git push -u origin main"

>**Note** : Incase we just modify the content and did not create new file then run the following command --> git commit -am "git notes updated!"

## Git Branches
![Brach workflow](images/image.png)
### Basic Branch commands
1. git branch (to check branch)
2. git branch -M main (to rename branch)
3. git checkout -b <-new branch name-> (to create new branch)
    - Eg. git checkout -b feature1
4. git checkout <-brach name-> (to navigate)
    - Eg. git checkout main
5. git branch -d <-branch name-> (to delete branch)
    Eg. git git branch -d test

> **Note** : Create app.js in REST folder and switch to feature1 branch
### Setting Upstream branch
    1. git push --set-upstream origin feature1

### Merging code (2 or 3 use any one approch)
1. git diff <-branch name-> (to compare commits,branches,files and more)
    - Right now we are in feature1 branch 
    - Eg. git diff main
2. git merge <-branch name-> (to merge 2 branches)
    Eg. git merge main
3. Create PR (on GitHub)
    1. It lets us tell others about changes we have pushed to a branch in a repository on GitHub
        - Merge feature1 file to main in GitHub.
    2. Pull command
        - Used to fetch and downlaod content from a remote repo and immedialtey update the local repo to match that content.
        (Asumming changes are made in feature1 and we are on feature1 branch)
        1. git checkout main
        2. git pull origin main

## Merge Conflicts

### What is a merge conflict?
- It happens when two branches change the **same lines** of the same file and Git cannot decide which version to keep.
- Git stops the merge and asks us to resolve it manually.

### Steps to create a conflict
`app.js` already has this loop:
```javascript
for(let i=0;i<5;i++){
    console.log(i);
}
```

1. On `main`, add this line after the loop and commit:
```javascript
console.log("hello world!");
```
```bash
git checkout main
git add app.js
git commit -m "main: add hello world"
```
2. Switch to `feature1`, add this line after the loop (same place) and commit:
```javascript
console.log("hi!");
```
```bash
git checkout feature1
git add app.js
git commit -m "feature1: add hi"
```
3. Go back to `main` and merge `feature1` (conflict occurs):
```bash
git checkout main
git merge feature1
```

### Conflict markers
```javascript
for(let i=0;i<5;i++){
    console.log(i);
}
<<<<<<< HEAD
console.log("hello world!");
=======
console.log("hi!");
>>>>>>> feature1
```
- `<<<<<<< HEAD` to `=======` : changes in the current branch (`main`)
- `=======` to `>>>>>>> feature1` : changes in the incoming branch (`feature1`)

### Steps to resolve a conflict
1. Open `app.js`.
2. Keep the code we want and **delete all marker lines** (`<<<<<<<`, `=======`, `>>>>>>>`).
```javascript
for(let i=0;i<5;i++){
    console.log(i);
}
console.log("hello world!");
console.log("hi!");
```
3. Stage and commit:
```bash
git add app.js
git commit -m "resolved conflict in app.js"
```

> **Note:** To cancel a merge that has conflicts, use `git merge --abort`.

> **Note:** If `git checkout` fails with "Your local changes would be overwritten", either commit the changes or use `git stash` first (`git stash pop` to restore them).

## Forking 
1. A fork is an new repo that shares code and visiblity settings with the orginal "upstream" repo
2. Fork is a rough copy.

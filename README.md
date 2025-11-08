# Short description
Create an npm package that scaffolds a folder named by the user and creates TypeScript + Axios boilerplate for a HackAttic challenge.

![Usage example](usage_example.gif)

# How to use
1. Git clone this repo and go to the directory.
2. (optional) refine `/templates/src/main.ts` according to what you need. 
3. Make sure ts-node is installed globally.
4. Do `npm link`.
5. Now you can use it anywhere by writing `scaffold-hackattic <folder_name>`.

# Usage:
Go to your desired folder, then write `scaffold-hackattic <folder_name>`.  I recommend having your directory this way:  
![Recommended Directory](recommended_directory.png)

# How to change the command name
If you don't want to use '`scaffold-hackattic`' as the npm command, you can change it in `package.json`, go to line 7, and change the command name to your desired one.
```js
"bin": {
  "<command_name>": "./bin.js"
},
```

#### Made with love by sarahT04 :)
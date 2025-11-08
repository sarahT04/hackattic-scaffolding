const axios = require('axios').default;
const path = require("path");
const dotenv = require("dotenv");

// Getting .env at root folder
dotenv.config({ path: path.resolve(__dirname, "../../.env") });
const accessToken = process.env.ACCESS_TOKEN;
// Getting current challenge name from directory name (one folder top from src)
const challengeName = path.basename(path.resolve(__dirname, ".."));


type Problem = Record<string, any>;
type Solution = Record<string, any>;

async function main() {
    const problem: Problem | false = await getProblemSet();

    // Do your shit here.
    console.log("Problem data:", problem)

    // Posting the solution
    let data: Solution = {}
    // postProblemSet(data);
}

const getProblemSet = async () => {
    try {
        const { data } = await axios.get(`https://hackattic.com/challenges/${challengeName}/problem?access_token=${accessToken}`);
        return data;
    } catch (e) {
        console.error("GET ERROR:", e instanceof Error ? e.message : e);
    }
    return false;
}

const postProblemSet = async (solution: Solution) => {
    try {
        await axios.post(`https://hackattic.com/challenges/${challengeName}/solve?access_token=${accessToken}`, solution);
        return true;
    } catch (e) {
        console.error("POST ERROR:", e instanceof Error ? e.message : e);
    }

    return false;
}

// We run it baby
main().catch(console.error);
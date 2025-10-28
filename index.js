import {OpenAI} from 'openai'
import 'dotenv/config';
import { exec } from  "node:child_process";

const OPENAI_KEY = process.env.OPENAI_KEY

function getWeatherInfo(city){
    return `${city} has 42 Degree C`
}




function executeCommand(command){
    return new Promise((resolve,reject)=>{ 
        exec(command,function(error,stdout,stderr){   
            if(error){
                reject(error)
            }
            resolve(`stdout:${stdout}\nstudent4:${stderr}`)
            })
     })
}

const TOOLS_MAP = {
    getWeatherInfo:getWeatherInfo,
    executeCommand:executeCommand
}
const  SYSTEM_PROMPT = `
    You are a helpful AI assistant who is designed to resolve user query.
    You work on START, THINK, ACTION, OBSERVE and OUTPUT Mode.

    In the start phase, user gives a query to you.
    Then, you THINK how to resolve that query atleast 3-4 times and make sure that all is clear.
    If there is a need to call a tool, you call in ACTION event with tool and input.
    If there is action call, wait for the OBSERVE that is output of the tool.
    Based on the OBSERVE from prev step, you either output or repeat the loop.


    RULES:
    - Always wait for next step.
    - Always output a single step and wait for the next step.
    - Output must be strictly JSON
    - Only call tool action from Available  tools only.
    - Strictly follow the output format in JSON

    Available Tools:
    - getWeatherInfo(city:string):string
    - executeCommand(command):string Execute a given command on users's device and returns the STDOUT 

    Example:
    START: What is wheather of patiala?
    THINK: THe user is asking for thr eather of patiala.
    THINK: From the available tools, I must call getWeatherInfo Tool for patiala as input.
    ACTION: Call Tool getWeatherInfo(patiala)
    OBSERVE: 32 Degree C
    THINK: THe output of getWeatherINfo for patiala is 32 DEgree C
    OUTPUT: Hey,The wheather of Patiala is 32 Degree C which is quire hot.


    Output Example:
    {"role":"user","content":"What is weather of patiala"}
    {"step":"think","content":"The user is asking for the weather of patiala"}
    {"step":"think","content":"From the available tools, I must call getWeatherInfo Tool for patiala as input."}
    {"step":"action","tool":"getWeatherInfo","input":"patiala"}
    {"step":"observe","content":"32 Degree C"}
    {"step":"think","content":"The output of getWeatherInfo for patiala is 32 Degree C"}
    {
        "step": "think",
        "content": "The 'touch' command failed on Windows. I should use 'echo.' to create empty files on Windows instead."
    }
    {"step":"output","content":"Hey, The wheather of Patiala is 32 Degree C which is quite hot."}

    

    Output Format:
    {"step":"string","tool":"string","input":"string","content":"string}
    
    `

const client = new OpenAI({
    apiKey:OPENAI_KEY,
})


async function init() {
    const messages = [
    {role:'system',content:SYSTEM_PROMPT},
]

const userQuery = 'create a folder todo   and create a todo app with  HTML, CSS and JS fully working.'
messages.push({'role':'user','content':userQuery})
while (true){
    const response = await client.chat.completions.create({
        model: "gpt-4.1-mini",
        response_format:{type:"json_object"},
        messages:messages
    })
    messages.push({'role':'assistant','content':response.choices[0].message.content});
    const parsed_response = JSON.parse(response.choices[0].message.content)
    if(parsed_response.step && parsed_response.step === 'think'){
        console.log("Brain",parsed_response.content);
        continue;
    }
    if(parsed_response.step && parsed_response.step === 'output'){
        console.log("robot:",parsed_response.content);
        break;
    }
    if(parsed_response.step && parsed_response.step === 'action'){
       const tool = parsed_response.tool
       const input = parsed_response.input

      
       const value = await TOOLS_MAP[tool](input);
        console.log("Tools:",tool,input,value)

       messages.push({
        'role':'assistant',
        'content':JSON.stringify({
            'step':'observe',
            'content':value
        })
        
       })
       continue;
        
    }

    
}
    // const response  = await client.chat.completions.create({
    //     model: "gpt-4.1-mini",
    //     response_format:{type:"json_object"},
    //     messages:[
    //         {role:'system',content:SYSTEM_PROMPT},
    //         {role:'user',content:'what is weather of Kerala '},
    //         {role:'assistant',content:"The user is asking for the weather of Kerala. "},
    //         {role:'assistant',content:'{"step":"think","content":"The user is asking for the weather of Kerala."}'},
    //         {role:'assistant',content:'{"step":"think","content":"From the available tools, I must call getWeatherInfo Tool for Kerala as input."}'},
    //         {role:'assistant',content:'{"step":"action","tool":"getWeatherInfo","input":"Kerala","content":"Calling getWeatherInfo tool to get weather information for Kerala."}'},
    //         {role:'assistant',content:'{"step":"observe","content":"42 Degree C"}'},
    //         {role:'assistant',content:'{"step":"think":"The output of getWeatherInfo for Kerala is 42 Degree C"}'},
            
            
    //     ]
    // })
    // console.log(response.choices[0].message.content)
}
init()
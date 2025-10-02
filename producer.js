const kafka = require('./client');
const readline = require('readline');

const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout,
})
async function init(){
    const producer = kafka.producer();
    
    console.log('Connecting Producer');
    await producer.connect();
    console.log('Producer connected sucessfully');

    rl.setPrompt('>');
    rl.prompt();

    rl.on('line', async function(line){
        const [name,region] = line.split(" ");
        await producer.send({
            topic : 'rider-updates',
            messages : [
                {
                    partition : region.toLowerCase() == 'north' ? 0 : 1, 
                    key : 'location-update', 
                    value : JSON.stringify({name:name,loc : region})
                }
            ]
        })
    }).on('close',async () => {
        console.log('disConnecting Producer');
        await producer.disconnect();
        console.log('disConneced Producer');
    })
        
    


}

init();
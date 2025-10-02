const kafka = require('./client');
const group = process.argv[2];
async function init(){
    const consumer = await kafka.consumer({groupId : group});
    await consumer.connect();

    await consumer.subscribe({topics : ["rider-updates"], fromBeginning : true});

    await consumer.run({
        eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
            console.log({
                group,
                topic,
                partition,
                message: message.value.toString(),
            })
        },
    });
    // await consumer.disconnect();//do not need to disconnect consumer

}

init();
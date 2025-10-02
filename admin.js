const kafka = require('./client');

async function init() {
    const admin = kafka.admin();
    console.log('admin connecting');
    await admin.connect();
    console.log('admin connected scuccessfully');
    
    console.log('creating Topics :rider-updates');
    await admin.createTopics({
        topics : [
            {
                topic : "rider-updates",
                numPartitions:2
            }
        ]
    })
    console.log('Topics :rider-updates created successfully');
    
    console.log('Disconnecting Admin ..');
    await admin.disconnect();
}

init();
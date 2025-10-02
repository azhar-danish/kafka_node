require('dotenv').config();
const { Kafka } = require('kafkajs');

// const kafka = new Kafka({
//     clientId : 'my-app',// anything like we want zomato,swiggy etc
//     brokers : ['192.168.1.2:9092']//can add multiple broker 
// })

const kafka = new Kafka({
    clientId : process.env.CLIENT_ID,// anything like we want zomato,swiggy etc
    brokers : [process.env.BROKER_ID]//can add multiple broker 
})

module.exports = kafka;
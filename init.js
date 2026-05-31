const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
.then(() => {
    console.log("connection successful");
})
.catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
    {
        from: "neha",
        to: "sneha",
        message: "send me your exam sheets",
        created_at: new Date()
    },
    {
        from: "rahul",
        to: "priya",
        message: "How are you?",
        created_at: new Date()
    },
    {
        from: "aman",
        to: "rohit",
        message: "Meet me at 5 PM",
        created_at: new Date()
    },
    {
        from: "sneha",
        to: "neha",
        message: "I will send them soon",
        created_at: new Date()
    },
    {
        from: "karan",
        to: "arjun",
        message: "Let's play cricket",
        created_at: new Date()
    }
];

Chat.insertMany(allChats);
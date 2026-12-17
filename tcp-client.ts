import { createConnection } from "node:net";
import { createInterface } from "node:readline";

const client = createConnection({ host: "0.tcp.eu.ngrok.io", port: 27025 }, () => {
    console.log("Connected!");

    const input = createInterface({ input: process.stdin });

    input.on("line", (line) => {
        client.write(line + "\n");
        console.log("Sent: " + line);
    });
});

client.on("error", (error) => {
    console.log("Connection error:", error.message);
});
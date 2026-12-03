import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
    console.log("================================");
    console.log("CommerceAI API");
    console.log(`Environment: ${env.NODE_ENV}`);
    console.log(`Server: http://localhost:${env.PORT}`);
    console.log("================================");
});
import bcrypt from "bcrypt";

async function passwordDemo() {
    const password = process.env.BCRYPT_DEMO_PASSWORD;

    if (!password) {
        throw new Error("Set BCRYPT_DEMO_PASSWORD before running this demo.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Password hash generated.");

    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log("Matched password:", isMatch);

    const isWrongMatch = await bcrypt.compare("11suhdbsjf", hashedPassword);
    console.log("Wrong password matched:", isWrongMatch);
}

passwordDemo().catch((error) => {
    console.error("Password demo failed:", error);
    process.exitCode = 1;
});

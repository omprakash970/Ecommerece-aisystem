import { prisma } from "./config/db.js";

async function main() {
   const business = await prisma.business.upsert({
    where:{
        slug: "gift-heaven"
    }, 
    update: {},
    create:{
        name: "Gift Heaven",
        slug: "gift-heaven",
        description: "Your one-stop shop for all things gifts and surprises. From unique trinkets to personalized treasures, we have something for everyone. Make every occasion special with Gift Heaven.",
        email:"demo@example.com"
    }
   });
   console.log(business); 
}

main()
    .catch(console.error)
    .finally(async () => {
        await prisma.$disconnect();
    });
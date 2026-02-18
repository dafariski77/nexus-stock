import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding...");

  // Create Warehouses
  const warehouseA = await prisma.warehouse.create({
    data: { name: "Central Warehouse", location: "Jakarta" },
  });

  const warehouseB = await prisma.warehouse.create({
    data: { name: "Branch Bandung", location: "Bandung" },
  });

  // Create Categories
  const categoryElectronics = await prisma.category.create({
    data: { name: "Electronics" },
  });

  // Create Products
  await prisma.product.create({
    data: {
      sku: "LAPTOP-001",
      name: "Gaming Laptop X1",
      categoryId: categoryElectronics.id,
      stocks: {
        create: [
          { warehouseId: warehouseA.id, quantity: 50 },
          { warehouseId: warehouseB.id, quantity: 10 },
        ],
      },
    },
  });

  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

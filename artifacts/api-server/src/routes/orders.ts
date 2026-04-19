import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, ordersTable, orderItemsTable, cartItemsTable, productsTable } from "@workspace/db";
import { CreateOrderBody } from "@workspace/api-zod";
import { sendOrderConfirmationEmail } from "../lib/email";

const router: IRouter = Router();

router.post("/orders", async (req, res): Promise<void> => {
  const userId = req.session.userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const parsed = CreateOrderBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { fullName, phone, email, governorate, address } = parsed.data;

  const cartRows = await db
    .select({
      id: cartItemsTable.id,
      productId: cartItemsTable.productId,
      quantity: cartItemsTable.quantity,
      selectedSize: cartItemsTable.selectedSize,
      selectedColor: cartItemsTable.selectedColor,
      nameEn: productsTable.nameEn,
      nameAr: productsTable.nameAr,
      price: productsTable.price,
    })
    .from(cartItemsTable)
    .innerJoin(productsTable, eq(cartItemsTable.productId, productsTable.id))
    .where(eq(cartItemsTable.userId, userId));

  if (cartRows.length === 0) {
    res.status(400).json({ error: "السلة فارغة" });
    return;
  }

  const total = cartRows.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const [order] = await db
    .insert(ordersTable)
    .values({ userId, fullName, phone, email, governorate, address, total })
    .returning();

  const itemsToInsert = cartRows.map((item) => ({
    orderId: order.id,
    productId: item.productId,
    productName: item.nameAr || item.nameEn,
    price: item.price,
    quantity: item.quantity,
    selectedSize: item.selectedSize ?? null,
    selectedColor: item.selectedColor ?? null,
  }));

  const insertedItems = await db.insert(orderItemsTable).values(itemsToInsert).returning();

  await db.delete(cartItemsTable).where(eq(cartItemsTable.userId, userId));

  const orderWithItems = {
    ...order,
    total: order.total,
    createdAt: order.createdAt.toISOString(),
    items: insertedItems.map((item) => ({
      id: item.id,
      productId: item.productId,
      productName: item.productName,
      price: item.price,
      quantity: item.quantity,
      selectedSize: item.selectedSize ?? null,
      selectedColor: item.selectedColor ?? null,
    })),
  };

  sendOrderConfirmationEmail({
    customerName: fullName,
    orderNumber: order.id,
    email,
    phone,
    governorate,
    address,
    total,
    createdAt: order.createdAt.toISOString(),
    items: cartRows.map((r) => ({
      productName: r.nameAr || r.nameEn,
      quantity: r.quantity,
      price: r.price,
    })),
  }).catch(() => {});

  res.status(201).json(orderWithItems);
});

router.get("/orders", async (req, res): Promise<void> => {
  const userId = req.session.userId;
  if (!userId) {
    res.status(401).json({ error: "Not authenticated" });
    return;
  }

  const orders = await db
    .select()
    .from(ordersTable)
    .where(eq(ordersTable.userId, userId))
    .orderBy(ordersTable.createdAt);

  const result = await Promise.all(
    orders.map(async (order) => {
      const items = await db
        .select()
        .from(orderItemsTable)
        .where(eq(orderItemsTable.orderId, order.id));

      return {
        ...order,
        createdAt: order.createdAt.toISOString(),
        items: items.map((item) => ({
          id: item.id,
          productId: item.productId,
          productName: item.productName,
          price: item.price,
          quantity: item.quantity,
          selectedSize: item.selectedSize ?? null,
          selectedColor: item.selectedColor ?? null,
        })),
      };
    }),
  );

  res.json(result);
});

export default router;

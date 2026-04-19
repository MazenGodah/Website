import { Router, type IRouter } from "express";
import { eq } from "drizzle-orm";
import { db, productsTable, categoriesTable } from "@workspace/db";
import {
  ListProductsQueryParams,
  GetProductParams,
  ListProductsResponse,
  GetProductResponse,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/products", async (req, res): Promise<void> => {
  const parsed = ListProductsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const rows = await db
    .select({
      id: productsTable.id,
      nameEn: productsTable.nameEn,
      nameAr: productsTable.nameAr,
      description: productsTable.description,
      price: productsTable.price,
      imageUrl: productsTable.imageUrl,
      images: productsTable.images,
      sizes: productsTable.sizes,
      colors: productsTable.colors,
      categoryId: productsTable.categoryId,
      categorySlug: categoriesTable.slug,
      categoryNameEn: categoriesTable.nameEn,
      categoryNameAr: categoriesTable.nameAr,
      createdAt: productsTable.createdAt,
    })
    .from(productsTable)
    .innerJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
    .where(
      parsed.data.categoryId != null
        ? eq(productsTable.categoryId, parsed.data.categoryId)
        : undefined
    )
    .orderBy(productsTable.createdAt);

  const mapped = rows.map((r) => ({
    ...r,
    createdAt: r.createdAt.toISOString(),
  }));

  res.json(ListProductsResponse.parse(mapped));
});

router.get("/products/:id", async (req, res): Promise<void> => {
  const params = GetProductParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const [row] = await db
    .select({
      id: productsTable.id,
      nameEn: productsTable.nameEn,
      nameAr: productsTable.nameAr,
      description: productsTable.description,
      price: productsTable.price,
      imageUrl: productsTable.imageUrl,
      images: productsTable.images,
      sizes: productsTable.sizes,
      colors: productsTable.colors,
      categoryId: productsTable.categoryId,
      categorySlug: categoriesTable.slug,
      categoryNameEn: categoriesTable.nameEn,
      categoryNameAr: categoriesTable.nameAr,
      createdAt: productsTable.createdAt,
    })
    .from(productsTable)
    .innerJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
    .where(eq(productsTable.id, params.data.id));

  if (!row) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  res.json(GetProductResponse.parse({ ...row, createdAt: row.createdAt.toISOString() }));
});

export default router;

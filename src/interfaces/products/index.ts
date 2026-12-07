export enum ProductDimensionsKeys {
  WIDTH = "width",
  HEIGHT = "height",
  DEPTH = "depth",
}

export interface IProductDimensions {
  [ProductDimensionsKeys.WIDTH]: number;
  [ProductDimensionsKeys.HEIGHT]: number;
  [ProductDimensionsKeys.DEPTH]: number;
}

export enum ProductReviewKeys {
  RATING = "rating",
  COMMENT = "comment",
  DATE = "date",
  REVIEWER_NAME = "reviewerName",
  REVIEWER_EMAIL = "reviewerEmail",
}

export interface IProductReview {
  [ProductReviewKeys.RATING]: number;
  [ProductReviewKeys.COMMENT]: string;
  [ProductReviewKeys.DATE]: string;
  [ProductReviewKeys.REVIEWER_NAME]: string;
  [ProductReviewKeys.REVIEWER_EMAIL]: string;
}

export enum ProductMetaKeys {
  CREATED_AT = "createdAt",
  UPDATED_AT = "updatedAt",
  BARCODE = "barcode",
  QR_CODE = "qrCode",
}

export interface IProductMeta {
  [ProductMetaKeys.CREATED_AT]: string;
  [ProductMetaKeys.UPDATED_AT]: string;
  [ProductMetaKeys.BARCODE]: string;
  [ProductMetaKeys.QR_CODE]: string;
}

export enum GetProductKeys {
  ID = "id",
  TITLE = "title",
  DESCRIPTION = "description",
  CATEGORY = "category",
  PRICE = "price",
  DISCOUNT = "discountPercentage",
  RATING = "rating",
  STOCK = "stock",
  TAGS = "tags",
  BRAND = "brand",
  SKU = "sku",
  WEIGHT = "weight",
  DIMENSIONS = "dimensions",
  WARRANTY_INFORMATION = "warrantyInformation",
  SHIPPING_INFORMATION = "shippingInformation",
  AVAILABILITY_STATUS = "availabilityStatus",
  REVIEWS = "reviews",
  RETURN_POLICY = "returnPolicy",
  MINIMUM_ORDER_QUANTITY = "minimumOrderQuantity",
  META = "meta",
  IMAGES = "images",
  THUMBNAIL = "thumbnail",
}

export interface IGetProduct {
  [GetProductKeys.ID]: number;
  [GetProductKeys.TITLE]: string;
  [GetProductKeys.DESCRIPTION]: string;
  [GetProductKeys.CATEGORY]: string;
  [GetProductKeys.PRICE]: number;
  [GetProductKeys.DISCOUNT]: number;
  [GetProductKeys.RATING]: number;
  [GetProductKeys.STOCK]: number;
  [GetProductKeys.TAGS]: string[];
  [GetProductKeys.BRAND]?: string; // Alguns itens do DummyJSON podem não ter "brand"
  [GetProductKeys.SKU]: string;
  [GetProductKeys.WEIGHT]: number;
  [GetProductKeys.DIMENSIONS]: IProductDimensions;
  [GetProductKeys.WARRANTY_INFORMATION]: string;
  [GetProductKeys.SHIPPING_INFORMATION]: string;
  [GetProductKeys.AVAILABILITY_STATUS]: string;
  [GetProductKeys.REVIEWS]: IProductReview[];
  [GetProductKeys.RETURN_POLICY]: string;
  [GetProductKeys.MINIMUM_ORDER_QUANTITY]: number;
  [GetProductKeys.META]: IProductMeta;
  [GetProductKeys.IMAGES]: string[];
  [GetProductKeys.THUMBNAIL]: string;
}

export enum ProductsResponseKeys {
  PRODUCTS = "products",
  TOTAL = "total",
  SKIP = "skip",
  LIMIT = "limit",
}

export interface ProductsResponse {
  [ProductsResponseKeys.PRODUCTS]: IGetProduct[];
  [ProductsResponseKeys.LIMIT]: number;
  [ProductsResponseKeys.SKIP]: number;
  [ProductsResponseKeys.TOTAL]: number;
}

export enum CartKey {
  ID = "id",
  ID_CART = "id_cart",
  PRICE = "price",
  UNITYS = "unitys",
  IS_CONTABILIZE = "is_contabilize",
}

export interface IPaymentCart {
  [CartKey.ID]: number;
  [CartKey.ID_CART]: number;
  [CartKey.PRICE]: number;
  [CartKey.UNITYS]: number;
  [CartKey.IS_CONTABILIZE]: boolean;
}

export type AddCartItemInput = Omit<IPaymentCart, CartKey.ID_CART>;

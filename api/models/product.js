import mongoose, { Schema } from "mongoose";

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name must be required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "description name must be required"],
    },
    sku: {
      type: String,
      requried: true,
      unique: true,
    },
    images: [
      {
        url: String,
        public_id: String,
      },
    ],
    brand: {
      type: String,
      required: [true, "Brand name is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: 0,
    },

    currency: {
      type: String,
      default: "PKR",
    },
    ratings: {
      average: {
        type: Number,
        default: 0,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    category: {
      type: String,
      required: [true, "Plase select category"],
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

productSchema.pre("save", async function () {
  if (!this.sku) {
    const brandCode = this.brand.substring(0, 3).toUpperCase();
    const catCode = this.category.substring(0, 3).toUpperCase();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    this.sku = `${brandCode}-${catCode}-${randomNum}`;
  }
});

export const Product = mongoose.model("Product", productSchema);

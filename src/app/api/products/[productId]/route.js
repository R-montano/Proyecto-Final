import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";
import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Obtener un solo producto
export async function GET(request, { params }) {
  await dbConnect();

  try {
    const product = await Product.findById(params.productId);

    if (!product) {
      return NextResponse.json(
        { success: false, error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: product }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "ID del producto inválido" },
      { status: 400 }
    );
  }
}

// Eliminar un producto
export async function DELETE(request, { params }) {
  await dbConnect();

  try {
    const productToDelete = await Product.findById(params.productId);

    if (!productToDelete) {
      return NextResponse.json(
        { success: false, error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    if (productToDelete.imagePublicId) {
      await cloudinary.uploader.destroy(productToDelete.imagePublicId);
    }

    await Product.findByIdAndDelete(params.productId);

    return NextResponse.json(
      { success: true, message: "Producto eliminado con éxito" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

// Actualizar un producto
export async function PUT(request, { params }) {
  await dbConnect();

  try {
    const body = await request.json();
    const { title, description, price, category } = body;

    const updatedProduct = await Product.findByIdAndUpdate(
      params.productId,
      { title, description, price, category },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return NextResponse.json(
        { success: false, error: "Producto no encontrado" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: updatedProduct },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

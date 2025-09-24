"use client";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "../ui/button";
import { PencilLine, Trash2 } from "lucide-react";
import { toast } from "sonner";

const ProductsTable = ({ products, onDeleteProduct, onEditProduct }) => {
  const handleDelete = async (productId) => {
    if (!confirm("¿Estás seguro que deseas eliminar el producto?")) return;

    try {
      await axios.delete(`/api/products/${productId}`);
      toast.success("Producto eliminado satisfactoriamente");
      onDeleteProduct(productId); // Notificamos al componente padre
    } catch {
      toast.error("No se pudo eliminar el producto");
    }
  };

  return (
    <Table>
      {/* <TableCaption>Listado de productos</TableCaption> */}
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px] text-black">Id</TableHead>
          <TableHead className="text-black">Nombre</TableHead>
          <TableHead className="text-black">Descripción</TableHead>
          <TableHead className="text-black">Precio</TableHead>
          <TableHead className="text-black">Acciones</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <TableRow key={product._id}>
            <TableCell className="font-sm font-slate-300">{product._id}</TableCell>
            <TableCell>{product.title}</TableCell>
            <TableCell>{product.description}</TableCell>
            <TableCell>{product.price}</TableCell>
            <TableCell className="text-right">
              <Button variant="outline" onClick={() => onEditProduct(product)}>
                <PencilLine />
              </Button>
              <Button
                variant="destructive"
                className="ml-1"
                onClick={() => handleDelete(product._id)}
              >
                <Trash2 />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ProductsTable;

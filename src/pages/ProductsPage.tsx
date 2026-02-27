import { useEffect, useState } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  getRawMaterials,
} from "../services/api";
import type { Product, RawMaterial } from "../services/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, X } from "lucide-react";

interface RawMaterialForm {
  rawMaterialId: number;
  quantity: string;
}

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({ name: "", value: "" });
  const [selectedRawMaterials, setSelectedRawMaterials] = useState<
    RawMaterialForm[]
  >([]);

  const fetchData = async () => {
    const [productsRes, rawMaterialsRes] = await Promise.all([
      getProducts(),
      getRawMaterials(),
    ]);
    setProducts(productsRes.data);
    setRawMaterials(rawMaterialsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    const load = async () => {
      const [productsRes, rawMaterialsRes] = await Promise.all([
        getProducts(),
        getRawMaterials(),
      ]);
      setProducts(productsRes.data);
      setRawMaterials(rawMaterialsRes.data);
      setLoading(false);
    };
    load();
  }, []);

  const handleOpen = (product?: Product) => {
    if (product) {
      setEditing(product);
      setForm({ name: product.name, value: product.value });
      setSelectedRawMaterials(
        product.rawMaterials.map((rm) => ({
          rawMaterialId: rm.rawMaterialId,
          quantity: rm.quantity,
        })),
      );
    } else {
      setEditing(null);
      setForm({ name: "", value: "" });
      setSelectedRawMaterials([]);
    }
    setOpen(true);
  };

  const addRawMaterial = () => {
    setSelectedRawMaterials([
      ...selectedRawMaterials,
      { rawMaterialId: 0, quantity: "" },
    ]);
  };

  const removeRawMaterial = (index: number) => {
    setSelectedRawMaterials(selectedRawMaterials.filter((_, i) => i !== index));
  };

  const updateRawMaterialForm = (
    index: number,
    field: keyof RawMaterialForm,
    value: string,
  ) => {
    const updated = [...selectedRawMaterials];
    updated[index] = {
      ...updated[index],
      [field]: field === "rawMaterialId" ? Number(value) : value,
    };
    setSelectedRawMaterials(updated);
  };

  const handleSubmit = async () => {
    try {
      const data = {
        name: form.name,
        value: Number(form.value),
        rawMaterials: selectedRawMaterials.map((rm) => ({
          rawMaterialId: rm.rawMaterialId,
          quantity: Number(rm.quantity),
        })),
      };

      if (editing) {
        await updateProduct(editing.id, data);
        toast.success("Produto atualizado com sucesso!");
      } else {
        await createProduct(data);
        toast.success("Produto criado com sucesso!");
      }
      setOpen(false);
      fetchData();
    } catch {
      toast.error("Erro ao salvar produto");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteProduct(id);
      toast.success("Produto removido com sucesso!");
      fetchData();
    } catch {
      toast.error("Erro ao remover produto");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Produtos</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpen()}>
              <Plus className="w-4 h-4 mr-2" /> Novo Produto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{editing ? "Editar" : "Novo"} Produto</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <div>
                <Label>Nome</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ex: Bolo de Chocolate"
                />
              </div>
              <div>
                <Label>Valor (R$)</Label>
                <Input
                  type="number"
                  value={form.value}
                  onChange={(e) => setForm({ ...form, value: e.target.value })}
                  placeholder="Ex: 45.90"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <Label>Matérias-Primas</Label>
                  <Button variant="outline" size="sm" onClick={addRawMaterial}>
                    <Plus className="w-4 h-4 mr-1" /> Adicionar
                  </Button>
                </div>
                <div className="flex flex-col gap-2">
                  {selectedRawMaterials.map((rm, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <select
                        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm"
                        value={rm.rawMaterialId}
                        onChange={(e) =>
                          updateRawMaterialForm(
                            index,
                            "rawMaterialId",
                            e.target.value,
                          )
                        }
                      >
                        <option value={0}>Selecione...</option>
                        {rawMaterials.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                      <Input
                        type="number"
                        placeholder="Qtd"
                        className="w-24"
                        value={rm.quantity}
                        onChange={(e) =>
                          updateRawMaterialForm(
                            index,
                            "quantity",
                            e.target.value,
                          )
                        }
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRawMaterial(index)}
                      >
                        <X className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              <Button onClick={handleSubmit}>Salvar</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <p className="text-slate-500">Carregando...</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Valor</TableHead>
              <TableHead>Matérias-Primas</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id}>
                <TableCell>{product.id}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>R$ {Number(product.value).toFixed(2)}</TableCell>
                <TableCell>
                  {product.rawMaterials.map((rm) => (
                    <span
                      key={rm.id}
                      className="inline-block bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded mr-1"
                    >
                      {rm.rawMaterial.name} ({rm.quantity})
                    </span>
                  ))}
                </TableCell>
                <TableCell className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="cursor-pointer text-gray-500 hover:text-gray-700"
                    onClick={() => handleOpen(product)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="cursor-pointer text-red-400 hover:text-red-600"
                    onClick={() => handleDelete(product.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}

import { useEffect, useState } from "react";
import {
  getRawMaterials,
  createRawMaterial,
  updateRawMaterial,
  deleteRawMaterial,
} from "../services/api";
import type { RawMaterial } from "../services/api";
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
import { Pencil, Trash2, Plus } from "lucide-react";

export function RawMaterialsPage() {
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<RawMaterial | null>(null);
  const [form, setForm] = useState({ name: "", stock: "" });

  const fetchRawMaterials = async () => {
    const { data } = await getRawMaterials();
    setRawMaterials(data);
    setLoading(false);
  };

  useEffect(() => {
    const load = async () => {
      const { data } = await getRawMaterials();
      setRawMaterials(data);
      setLoading(false);
    };
    load();
  }, []);

  const handleOpen = (rm?: RawMaterial) => {
    if (rm) {
      setEditing(rm);
      setForm({ name: rm.name, stock: rm.stock });
    } else {
      setEditing(null);
      setForm({ name: "", stock: "" });
    }
    setOpen(true);
  };

  const handleSubmit = async () => {
    try {
      if (editing) {
        await updateRawMaterial(editing.id, {
          name: form.name,
          stock: Number(form.stock),
        });
        toast.success("Matéria-prima atualizada com sucesso!");
      } else {
        await createRawMaterial({ name: form.name, stock: Number(form.stock) });
        toast.success("Matéria-prima criada com sucesso!");
      }
      setOpen(false);
      fetchRawMaterials();
    } catch {
      toast.error("Erro ao salvar matéria-prima");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteRawMaterial(id);
      toast.success("Matéria-prima removida com sucesso!");
      fetchRawMaterials();
    } catch {
      toast.error("Erro ao remover matéria-prima");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Matérias-Primas</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpen()}>
              <Plus className="w-4 h-4 mr-2" /> Nova Matéria-Prima
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editing ? "Editar" : "Nova"} Matéria-Prima
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4 mt-4">
              <div>
                <Label>Nome</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Ex: Farinha"
                />
              </div>
              <div>
                <Label>Estoque</Label>
                <Input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  placeholder="Ex: 100"
                />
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
              <TableHead>Estoque</TableHead>
              <TableHead>Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rawMaterials.map((rm) => (
              <TableRow key={rm.id}>
                <TableCell>{rm.id}</TableCell>
                <TableCell>{rm.name}</TableCell>
                <TableCell>{rm.stock}</TableCell>
                <TableCell className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="cursor-pointer text-gray-500 hover:text-gray-700"
                    onClick={() => handleOpen(rm)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="cursor-pointer text-red-400 hover:text-red-600"
                    onClick={() => handleDelete(rm.id)}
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

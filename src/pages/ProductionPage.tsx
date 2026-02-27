import { useEffect, useState } from "react";
import { getProductionSuggestion } from "../services/api";
import type { ProductionSuggestion } from "../services/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";

export function ProductionPage() {
  const [suggestion, setSuggestion] = useState<ProductionSuggestion[]>([]);
  const [grandTotal, setGrandTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchSuggestion = async () => {
    setLoading(true);
    const { data } = await getProductionSuggestion();
    setSuggestion(data.suggestion);
    setGrandTotal(data.grandTotal);
    setLoading(false);
  };

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const { data } = await getProductionSuggestion();
      setSuggestion(data.suggestion);
      setGrandTotal(data.grandTotal);
      setLoading(false);
    };
    load();
  }, []);

  return (
    <div>
      <div className="flex flex-col items-center sm:flex-row sm:items-center justify-between mb-6 gap-3">
        <h1 className="text-2xl font-bold text-slate-800">
          Sugestão de Produção
        </h1>
        <Button
          variant="outline"
          onClick={fetchSuggestion}
          className="w-full sm:w-auto"
        >
          <RefreshCw className="w-4 h-4 mr-2" /> Atualizar
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-6">
        <Card className="p-3">
          <p className="text-xs text-slate-500 mb-1">Produtos</p>
          <p className="text-sm md:text-lg font-bold text-slate-800">
            {suggestion.length}
          </p>
        </Card>
        <Card className="p-3">
          <p className="text-xs text-slate-500 mb-1">Unidades</p>
          <p className="text-sm md:text-lg font-bold text-slate-800">
            {suggestion.reduce((sum, item) => sum + item.quantity, 0)}
          </p>
        </Card>
        <Card className="p-3">
          <p className="text-xs text-slate-500 mb-1">Total</p>
          <p className="text-sm md:text-lg font-bold text-green-600">
            R$ {grandTotal.toFixed(2)}
          </p>
        </Card>
      </div>

      {loading ? (
        <p className="text-slate-500">Carregando...</p>
      ) : suggestion.length === 0 ? (
        <p className="text-slate-500">
          Nenhum produto pode ser produzido com o estoque atual.
        </p>
      ) : (
        <>
          {/* Tabela — apenas desktop */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Produto</TableHead>
                  <TableHead>Valor Unitário</TableHead>
                  <TableHead>Quantidade</TableHead>
                  <TableHead>Valor Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suggestion.map((item) => (
                  <TableRow key={item.productId}>
                    <TableCell className="font-medium">
                      {item.productName}
                    </TableCell>
                    <TableCell>R$ {item.value.toFixed(2)}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell className="font-bold text-green-600">
                      R$ {item.totalValue.toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Cards — apenas mobile */}
          <div className="md:hidden flex flex-col gap-4">
            {suggestion.map((item) => (
              <div
                key={item.productId}
                className="bg-white rounded-lg border border-slate-200 p-4 shadow-sm border-l-4 border-l-slate-700"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-slate-800">
                    {item.productName}
                  </h3>
                  <span className="text-green-600 font-bold">
                    R$ {item.totalValue.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-slate-600">
                  <span>
                    Valor unitário: <strong>R$ {item.value.toFixed(2)}</strong>
                  </span>
                  <span>
                    Quantidade: <strong>{item.quantity}</strong>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

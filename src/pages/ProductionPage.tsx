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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          Sugestão de Produção
        </h1>
        <Button variant="outline" onClick={fetchSuggestion}>
          <RefreshCw className="w-4 h-4 mr-2" /> Atualizar
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">
              Total de Produtos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-slate-800">
              {suggestion.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">
              Total de Unidades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-slate-800">
              {suggestion.reduce((sum, item) => sum + item.quantity, 0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-slate-500">
              Valor Total
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              R$ {grandTotal.toFixed(2)}
            </p>
          </CardContent>
        </Card>
      </div>

      {loading ? (
        <p className="text-slate-500">Carregando...</p>
      ) : suggestion.length === 0 ? (
        <p className="text-slate-500">
          Nenhum produto pode ser produzido com o estoque atual.
        </p>
      ) : (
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
      )}
    </div>
  );
}

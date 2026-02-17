import { useState } from 'react';
import { useCashPages } from '@/hooks/useCashPages';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Plus, Trash2, TrendingUp, Pencil, Check, X } from 'lucide-react';
import { Label } from '@/components/ui/label';

export function LinkManager() {
  const {
    cashPages,
    isLoading,
    addCashPage,
    updatePageLabel,
    updateWeight,
    incrementSuccess,
    deleteCashPage,
  } = useCashPages();

  const [newUrl, setNewUrl] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newWeight, setNewWeight] = useState('1');
  const [deleteId, setDeleteId] = useState<bigint | null>(null);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [editLabel, setEditLabel] = useState('');
  const [editWeight, setEditWeight] = useState('');

  const handleAdd = async () => {
    if (!newUrl.trim() || !newLabel.trim()) return;
    await addCashPage.mutateAsync({
      url: newUrl.trim(),
      pageLabel: newLabel.trim(),
      weight: BigInt(parseInt(newWeight) || 1),
    });
    setNewUrl('');
    setNewLabel('');
    setNewWeight('1');
  };

  const handleStartEdit = (id: bigint, label: string, weight: bigint) => {
    setEditingId(id);
    setEditLabel(label);
    setEditWeight(weight.toString());
  };

  const handleSaveEdit = async () => {
    if (editingId === null) return;
    await updatePageLabel.mutateAsync({ id: editingId, newPageLabel: editLabel });
    await updateWeight.mutateAsync({ id: editingId, newWeight: BigInt(parseInt(editWeight) || 1) });
    setEditingId(null);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditLabel('');
    setEditWeight('');
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Link Manager</CardTitle>
          <CardDescription>Manage your cash page links and track their performance</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Add New Link Form */}
          <div className="border border-border rounded-lg p-4 space-y-4 bg-muted/30">
            <h3 className="font-medium text-sm">Add New Link</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2 lg:col-span-2">
                <Label htmlFor="new-url" className="text-xs">
                  URL
                </Label>
                <Input
                  id="new-url"
                  placeholder="https://..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-label" className="text-xs">
                  Label
                </Label>
                <Input
                  id="new-label"
                  placeholder="Label"
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-weight" className="text-xs">
                  Weight
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="new-weight"
                    type="number"
                    min="1"
                    value={newWeight}
                    onChange={(e) => setNewWeight(e.target.value)}
                  />
                  <Button onClick={handleAdd} disabled={addCashPage.isPending} size="icon">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Links Table */}
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading links...</div>
          ) : cashPages.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No links yet. Add one above!</div>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[200px]">Label</TableHead>
                    <TableHead>URL</TableHead>
                    <TableHead className="w-[100px] text-center">Weight</TableHead>
                    <TableHead className="w-[100px] text-center">Success</TableHead>
                    <TableHead className="w-[180px] text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {cashPages.map((page) => (
                    <TableRow key={page.id.toString()}>
                      <TableCell className="font-medium">
                        {editingId === page.id ? (
                          <Input
                            value={editLabel}
                            onChange={(e) => setEditLabel(e.target.value)}
                            className="h-8"
                          />
                        ) : (
                          page.pageLabel
                        )}
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground truncate max-w-[300px]">
                        {page.url}
                      </TableCell>
                      <TableCell className="text-center">
                        {editingId === page.id ? (
                          <Input
                            type="number"
                            min="1"
                            value={editWeight}
                            onChange={(e) => setEditWeight(e.target.value)}
                            className="h-8 w-20 mx-auto"
                          />
                        ) : (
                          page.weight.toString()
                        )}
                      </TableCell>
                      <TableCell className="text-center">{page.successCount.toString()}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          {editingId === page.id ? (
                            <>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={handleSaveEdit}
                                disabled={updatePageLabel.isPending || updateWeight.isPending}
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button size="icon" variant="ghost" onClick={handleCancelEdit}>
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => handleStartEdit(page.id, page.pageLabel, page.weight)}
                              >
                                <Pencil className="h-4 w-4" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => incrementSuccess.mutate(page.id)}
                                disabled={incrementSuccess.isPending}
                              >
                                <TrendingUp className="h-4 w-4" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => setDeleteId(page.id)}
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Link?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the cash page link.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (deleteId !== null) {
                  deleteCashPage.mutate(deleteId);
                  setDeleteId(null);
                }
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Trash2, Copy, Plus, Key } from "lucide-react"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createApiKey, deleteApiKey, listApiKey } from "@/http/api"

export default function ApiKeyManagement() {
  const [newKeyName, setNewKeyName] = useState("")
  const [visibleKeys] = useState<Set<string>>(new Set())
  const [isModalOpen, setIsModalOpen] = useState(false)
  const queryClient = useQueryClient();

  const { data: apiKeysData, isLoading } = useQuery({
    queryKey: ["apiKeys"],
    queryFn: async () => {
      const res = await listApiKey()
      return res.data  
    },
    staleTime: 1000 * 60 * 1, 
    gcTime: 1000 * 60 * 10 
  })

  console.log("apiKeysData", apiKeysData);
  

  // Create API key
  const createMutation = useMutation({
    mutationFn: async (name: string) => {
      const { data } = await createApiKey(name)
      return data
    },
    onSuccess: () => {
      setIsModalOpen(false)
      setNewKeyName("")
      queryClient.invalidateQueries({ queryKey: ["apiKeys"] });
    },
  })

  // Delete API key
  const deleteMutation = useMutation({
    mutationFn: async (key: string) => {
      const { data } = await deleteApiKey(key);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["apiKeys"] });
    },
    onError: (err: any) => {
      alert(err.response?.data?.error || "Failed to delete API key");
    },
  });

  const copyToClipboard = (text: string) => navigator.clipboard.writeText(text)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <div className="p-3 bg-blue-600 rounded-xl"><Key className="h-8 w-8 text-white" /></div>
            <h1 className="text-4xl font-bold text-slate-900">API Key Management</h1>
          </div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Create, manage, and monitor your API keys. Keep your keys secure.
          </p>
        </div>

        {/* Create New API Key */}
        <div className="flex justify-center">
          <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-lg">
                <Plus className="h-5 w-5 mr-2" /> Create Key
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2"><Key className="h-5 w-5" /> Create New API Key</DialogTitle>
                <DialogDescription>Generate a new API key. Give it a descriptive name.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="keyName" className="text-slate-700">Key Name</Label>
                  <Input
                    id="keyName"
                    placeholder="e.g., Production App"
                    value={newKeyName}
                    onChange={(e) => setNewKeyName(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsModalOpen(false)} disabled={createMutation.isPending}>Cancel</Button>
                <Button
                  disabled={createMutation.isPending || !newKeyName}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => createMutation.mutate(newKeyName)}
                >
                  {createMutation.isPending ? "Creating..." : "Create Key"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* API Keys List */}
        <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-slate-900">Your API Keys</CardTitle>
            <CardDescription>
              {apiKeysData?.apiKeys?.length === 0
                ? "No API keys created yet"
                : `${apiKeysData?.apiKeys?.length} API key${apiKeysData?.apiKeys?.length === 1 ? "" : "s"} total`}
            </CardDescription>

            {/* ✅ Common Limit Area */}
            {apiKeysData?.apiKeys?.length && (
              <div className="mt-2">
                <Badge className="bg-blue-100 text-black text-sm">
                  Limit: {1200}
                </Badge>
              </div>
            )}
          </CardHeader>

          <CardContent>
            {isLoading ? (
              <p>Loading...</p>
            ) : apiKeysData?.apiKeys?.length === 0 ? (
              <div className="text-center py-12">
                <Key className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-500 text-lg">No API keys yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {apiKeysData?.apiKeys.map((apiKey: any) => (
                  <div
                    key={apiKey.key}
                    className="border border-slate-200 rounded-lg p-4 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    {/* Key Info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-semibold text-slate-900">
                          {apiKey.name || "Unnamed Key"}
                        </h3>
                        {/* ✅ Only usage per key */}
                        <Badge variant="secondary" className="text-xs">
                          Usage: {apiKey.usage ?? 0}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-2 overflow-hidden">
                        <code className="bg-slate-100 px-3 py-1 rounded text-sm font-mono text-slate-700 truncate flex-1">
                          {visibleKeys.has(apiKey.key)
                            ? apiKey.key
                            : "*".repeat(apiKey.key.length)}
                        </code>
                       
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => copyToClipboard(apiKey.key)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Delete Button */}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50 self-end sm:self-auto"
                      onClick={() => deleteMutation.mutate(apiKey.key)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>


      </div>
    </div>
  )
}

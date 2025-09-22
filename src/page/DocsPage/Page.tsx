import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, Code2 } from "lucide-react"

export default function DocsPage() {
    const [copiedText, setCopiedText] = useState<string | null>(null)

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        setCopiedText(text)
        setTimeout(() => setCopiedText(null), 2000) // reset after 2s
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 md:p-10">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="space-y-4 text-center">
                    <div className="flex justify-center items-center gap-2">
                        <Code2 className="h-7 w-7 text-blue-600" />
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                            My Search SDK Integration
                        </h1>
                    </div>
                    <p className="text-base md:text-lg text-slate-600">
                        Learn how to integrate <code className="bg-slate-200 px-1 rounded">my-search-sdk</code>
                        into your app in just a few steps.
                    </p>
                </div>

                {/* Step 1 - Install */}
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-slate-900">Step 1: Install</CardTitle>
                        <CardDescription>Install the SDK via npm</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="relative">
                            <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                                <code>npm install my-search-sdk</code>
                            </pre>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="absolute top-2 right-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                                onClick={() => copyToClipboard("npm install my-search-sdk")}
                            >
                                {copiedText === "npm install my-search-sdk" ? "Copied" : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Step 2 - Setup */}
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-slate-900">Step 2: Setup</CardTitle>
                        <CardDescription>Initialize the SDK with your API key</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="relative">
                            <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                                <code>{`import { MySearch } from "my-search-sdk";

const mySearch = new MySearch({
  apiKey: process.env.MY_SEARCH_API_KEY,
  topic: "general",
});`}</code>
                            </pre>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="absolute top-2 right-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                                onClick={() =>
                                    copyToClipboard(`import { MySearch } from "my-search-sdk";

const mySearch = new MySearch({
  apiKey: process.env.MY_SEARCH_API_KEY,
  topic: "general",
});`)
                                }
                            >
                                {copiedText?.includes("MySearch") ? "Copied" : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Step 3 - Usage */}
                <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                    <CardHeader>
                        <CardTitle className="text-slate-900">Step 3: Usage</CardTitle>
                        <CardDescription>Run a query with the SDK</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="relative">
                            <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                                <code>{`const response = await mySearch.run("AI in healthcare");
console.log(response);`}</code>
                            </pre>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="absolute top-2 right-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800"
                                onClick={() =>
                                    copyToClipboard(`const response = await mySearch.run("AI in healthcare");
console.log(response);`)
                                }
                            >
                                {copiedText?.includes("mySearch.run") ? "Copied" : <Copy className="h-4 w-4" />}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Zap, Shield } from "lucide-react"
import { Link } from "react-router-dom"

export function HeroSection() {
    return (
        <section className="bg-white py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance leading-tight">
                        Web Search SDK for
                        <span className="text-blue-600"> Developers</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto text-pretty leading-relaxed">
                        Integrate powerful web search capabilities into your applications with our simple, fast, and reliable SDK.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <Link to={"/"}>
                            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
                                Start Free Trial
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>

                        <Link to={"/docs"}>
                            <Button
                                variant="outline"
                                size="lg"
                                className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-3 text-lg bg-transparent"
                            >
                                View Documentation
                            </Button>
                        </Link>

                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 max-w-md mx-auto">
                        <p className="text-blue-800 font-semibold text-lg">1,200 free requests/month</p>
                        <p className="text-blue-600 text-sm mt-1">No credit card required</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <div className="text-center p-6">
                        <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <Zap className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Lightning Fast</h3>
                        <p className="text-gray-600 leading-relaxed">Sub-second response times with global CDN infrastructure</p>
                    </div>

                    <div className="text-center p-6">
                        <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <Code className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Easy Integration</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Simple REST API with SDKs for all major programming languages
                        </p>
                    </div>

                    <div className="text-center p-6">
                        <div className="bg-blue-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                            <Shield className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Enterprise Ready</h3>
                        <p className="text-gray-600 leading-relaxed">99.9% uptime SLA with enterprise-grade security and support</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

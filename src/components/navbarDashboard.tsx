import { Button } from "@/components/ui/button"
import { logout } from "@/http/api";
import { useAuthStore } from "@/store/store";
import { useMutation } from "@tanstack/react-query";
import { LogOut, Search } from "lucide-react"
import { Link } from "react-router-dom"
import { toast } from "sonner";

export function NavbarDash() {

    const { logout: logoutUserFromStore } = useAuthStore();

    const { mutate: logoutMutate } = useMutation({
        mutationKey: ["logout"],
        mutationFn: logout,
        onSuccess: async () => {
            logoutUserFromStore();
            toast("Logout");
        },
    });

    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="px-4 md:px-8"> {/* added padding instead of max-w */}
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex items-center space-x-3">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Search className="h-5 w-5 text-white" />
                        </div>
                        <span className="text-xl font-semibold text-gray-900">SearchSDK</span>
                    </div>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
                        >
                            Create Keys
                        </Link>
                        <Link
                            to={"/docs"}
                            className="text-gray-600 hover:text-gray-900 transition-colors font-medium"
                        >
                            Documentation
                        </Link>
                    </div>

                    {/* CTA */}

                    <Button onClick={() => {
                        logoutMutate();
                    }} className="bg-red-500 text-white px-6">
                           <LogOut/> Logout 
                        </Button>
                </div>
            </div>
        </nav>
    )
}


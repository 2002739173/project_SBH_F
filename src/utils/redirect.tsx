import { useNavigate } from "react-router-dom";

export default function useRoleRedirect() {
    const navigate = useNavigate();
    const redirectByRole = (role: string) => {
        switch (role) {
            case "admin":
                navigate("/admin/dashboard/users");
                break;
            case "customer":
                navigate("/bakeries");
                break;
            case "bakery_owner":
                navigate("/bakery/dashboard/orders");
                break;
            default:
                navigate("/login");
        }
    };

    return { redirectByRole };
}

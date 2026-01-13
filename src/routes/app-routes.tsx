import { BrowserRouter, Routes, Route } from "react-router-dom";

import Bakeries from "../pages/customer/bakeries";
import RegisterPage from "../pages/auth/register";
import LoginPage from "../pages/auth/login";
import Products from "../pages/customer/products";
import OrdersPage from "../pages/customer/orders";
import BakeryProducts from "../pages/bakery/products";
import SubmitOrder from "../pages/customer/order";
import Orders from "../pages/admin/orders";
import Users from "../pages/admin/users";
import BakeryOrders from "../pages/bakery/orders";
import BakeriesAdmin from "../pages/admin/bakery";
import Home from "../pages/home/ui";
export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />

                <Route
                    path="/bakeries"
                    element={

                        <Bakeries />

                    }
                />
                <Route
                    path="/bakeries/:id"
                    element={

                        <Products />

                    }
                />
                <Route
                    path="/Submit"
                    element={

                        <SubmitOrder />

                    }
                />
                <Route
                    path="/orders"
                    element={

                        <OrdersPage />

                    }
                />


                <Route
                    path="/admin/dashboard/users"
                    element={
                        <Users />
                    }
                />
                <Route
                    path="/admin/dashboard/orders"
                    element={
                        <Orders />
                    }
                />
                <Route
                    path="/admin/dashboard/bakeries"
                    element={
                        <BakeriesAdmin />
                    }
                />


                <Route
                    path="/bakery/dashboard/orders"
                    element={

                        <BakeryOrders />

                    }
                />
                <Route
                    path="/bakery/dashboard/products"
                    element={

                        <BakeryProducts />

                    }
                />

                {/* Default → redirect to login */}
                <Route path="/" element={<Home />} />
            </Routes>
        </BrowserRouter>
    );
}

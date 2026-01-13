import React from "react";
import {
    Table,
    ActionIcon,
    Select,
    Button,
    Group,
} from "@mantine/core";
import { IconTrash, IconFileInfo } from "@tabler/icons-react";
import axios from "axios";
import { showNotification } from "@mantine/notifications";

interface User {
    id: number;
    email: string;
    phone_number: string;
}
interface OrderItem {
    id: number;
    product_name: string;
    bread_type: string;
    bread_size: string;
    quantity: number;
    price: string;
}

interface Order {
    id: number;
    order_number: string;
    status: string;
    delivery_date: string;
    total_price: string;
    payment_method: string;
    special_notes: string;
    user: User;
    items: OrderItem[];
}

interface Props {
    data: Order[];
    handleShowDetails: (order: any) => void

}

function OrdersTable({ data, handleShowDetails }: Props) {
    const role = localStorage.getItem("role");
    const changeStatus = async (order: number, value: string | null) => {
        const token = localStorage.getItem("token");

        try {
            axios.put(
                `http://localhost:8000/api/dashboard/orders/${order}/status`,
                {
                    status: value
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                    },
                }
            );

            showNotification({
                title: "Success",
                message: `Order change status successfully!`,
                color: "green",
            });
        } catch (error: any) {
            showNotification({
                title: "Error",
                message: error.response?.data?.message || "Update failed",
                color: "red",
            });
        }
    };
    const deleteOrder = async (order: number) => {
        const token = localStorage.getItem("token");
        try {
            axios.delete(
                `http://localhost:8000/api/dashboard/orders/${order}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                    },
                }
            );

            showNotification({
                title: "Success",
                message: `Order Deleted successfully!`,
                color: "green",
            });
        } catch (error: any) {
            showNotification({
                title: "Error",
                message: error.response?.data?.message || "Update failed",
                color: "red",
            });
        }
    };
    return (<Table

        highlightOnHover
        bg={'white'}
        style={{ borderTopRightRadius: 25 }}
        horizontalSpacing="md"
        verticalSpacing="md"
        fz="md"
    >
        <Table.Thead>
            <Table.Tr bg={'#F2E9D4'}>
                <Table.Th>ID</Table.Th>
                <Table.Th>Order Date</Table.Th>
                <Table.Th>User ID</Table.Th>
                <Table.Th>Phone Number</Table.Th>
                <Table.Th>Email</Table.Th>
                <Table.Th style={{ borderTopRightRadius: 25, textAlign: 'center' }}>Actions</Table.Th>
            </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
            {data.map((order) => (
                <Table.Tr key={order.id}>
                    <Table.Td>{order.order_number}</Table.Td>
                    <Table.Td>{order.delivery_date}</Table.Td>
                    <Table.Td>{order.user.id}</Table.Td>
                    <Table.Td>{order.user.phone_number}</Table.Td>
                    <Table.Td>{order.user.email}</Table.Td>

                    {/* Actions Column */}
                    <Table.Td>
                        <Group justify="space-around" gap={0}>


                            {role !== 'admin' ? <> <ActionIcon
                                color="red"
                                variant="light"
                                onClick={() => deleteOrder(order.id)}
                            >
                                <IconTrash size={20} />
                            </ActionIcon>


                                <Select
                                    data={["Delivered", "In Progress", "Canceled", 'Confirmed']}
                                    value={order.status}
                                    onChange={(status) => changeStatus(order.id, status!)}
                                    w={120}
                                    styles={{
                                        input: {
                                            height: 40
                                        }
                                    }}
                                    radius={17}
                                /></> : null
                            }


                            <Button
                                w={125}
                                radius={17}
                                onClick={() => handleShowDetails(order)}
                                variant="outline"
                                c='black'
                                color="#C1A769"
                            >
                                Order Details
                            </Button>
                        </Group>
                    </Table.Td>
                </Table.Tr>
            ))}
        </Table.Tbody>
    </Table>
    );
}

export default OrdersTable;

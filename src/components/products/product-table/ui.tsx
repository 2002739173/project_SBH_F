import React from "react";
import {
    Table,
    ActionIcon,
    Select,
    Button,
    Group,
    Image,
} from "@mantine/core";
import { IconTrash, IconFileInfo } from "@tabler/icons-react";
import axios from "axios";
import { showNotification } from "@mantine/notifications";


interface Product {
    id: number;
    name: string;
    price: number;
    created_at: string;
    image_url: string

}

interface Props {
    data: Product[];
    onShowPicture: (url: String) => void
    onEdit: (id: number) => void

}

function ProductTable({ data, onShowPicture, onEdit }: Props) {
    const deleteProduct = async (product: number) => {
        const token = localStorage.getItem("token");
        try {
            axios.delete(
                `http://localhost:8000/api/dashboard/products/${product}`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                    },
                }
            );

            showNotification({
                title: "Success",
                message: `Product Deleted successfully!`,
                color: "green",
            });
        } catch (error: any) {
            showNotification({
                title: "Error",
                message: error.response?.data?.message || "Update failed",
                color: "red",
            });
        }
    }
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
                <Table.Th>Creation Date</Table.Th>
                <Table.Th>Product Name</Table.Th>
                <Table.Th>Product Picture</Table.Th>
                <Table.Th>price</Table.Th>
                <Table.Th style={{ borderTopRightRadius: 25 }}>Actions</Table.Th>
            </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
            {data.map((product) => (
                <Table.Tr key={product.id}>
                    <Table.Td>{product.id}</Table.Td>
                    <Table.Td>{product.created_at}</Table.Td>
                    <Table.Td>{product.name}</Table.Td>
                    <Table.Td fw={400} style={{ cursor: 'pointer' }} c={'#C1A769'} onClick={() => onShowPicture(product.image_url)}>View Picture</Table.Td>
                    <Table.Td>{product.price}</Table.Td>

                    {/* Actions Column */}
                    <Table.Td w={100}>
                        <Group justify="space-between" gap={0}>
                            <ActionIcon

                                variant="transparent"
                                onClick={() => onEdit(product.id)}
                            >
                                <Image src='/clarity_note-edit-solid.png' />
                            </ActionIcon>

                            <ActionIcon

                                variant="transparent"
                                onClick={() => deleteProduct(product.id)}
                            >
                                <Image src='/ic_baseline-delete-forever.png' />
                            </ActionIcon>





                        </Group>
                    </Table.Td>
                </Table.Tr>
            ))}
        </Table.Tbody>
    </Table>
    );
}

export default ProductTable;

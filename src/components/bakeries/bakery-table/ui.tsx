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


interface Bakery {
    id: number;
    name: string;
    city: number;
    created_at: string;
    image_url: string

}

interface Props {
    data: Bakery[];
    onEdit: (id: number) => void
    onShowPicture: (url: String) => void
}

function BakeryTable({ data, onEdit, onShowPicture }: Props) {

    const deleteBakery = async (bakeryId: number) => {
        const token = localStorage.getItem("token");
        try {
            const response = await axios.delete(`http://127.0.0.1:8000/api/admin/bakery/${bakeryId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            )
            showNotification({

                message: "Bakery deleted successfully",
                color: "green",
            });
            return response.data;
        } catch (error: any) {
            throw error.response?.data || error.message;
        }
    };
    // const updateBakery = async (bakeryId: number) => {
    //     try {
    //         const response = await axios.put(`http://127.0.0.1:8000/api/admin/bakery/${bakeryId}`);
    //         return response.data;
    //     } catch (error: any) {
    //         throw error.response?.data || error.message;
    //     }
    // };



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
                <Table.Th>Bakery Name</Table.Th>
                <Table.Th>Product Picture</Table.Th>
                <Table.Th>city</Table.Th>
                <Table.Th style={{ borderTopRightRadius: 25 }}>Actions</Table.Th>
            </Table.Tr>
        </Table.Thead>

        <Table.Tbody>
            {data.map((bakery) => (
                <Table.Tr key={bakery.id}>
                    <Table.Td>{bakery.id}</Table.Td>
                    <Table.Td>{bakery.created_at}</Table.Td>
                    <Table.Td>{bakery.name}</Table.Td>
                    <Table.Td fw={400} c={'#C1A769'} style={{ cursor: 'pointer' }} onClick={() => onShowPicture(bakery.image_url)}>View Picture</Table.Td>
                    <Table.Td>{bakery.city}</Table.Td>

                    {/* Actions Column */}
                    <Table.Td w={100}>
                        <Group justify="space-between" gap={0}>
                            <ActionIcon

                                variant="transparent"
                                onClick={() => onEdit(bakery.id)}
                            >
                                <Image src='/clarity_note-edit-solid.png' />
                            </ActionIcon>

                            <ActionIcon

                                variant="transparent"
                                onClick={() => deleteBakery(bakery.id)}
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

export default BakeryTable

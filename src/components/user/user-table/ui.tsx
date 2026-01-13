import React from "react";
import { Table, ActionIcon, Select, Button, Group } from "@mantine/core";
import { IconTrash } from "@tabler/icons-react";
import axios from "axios";
import { showNotification } from "@mantine/notifications";

interface User {
    id: number;
    role: string;
    email: string;
    phone_number: string;
    is_blocked: number; // 0 = not blocked, 1 = blocked
}

interface Props {
    data: User[];


}

function UsersTable({ data }: Props) {
    const blockUser = async (userId: number, value: string | null) => {
        const token = localStorage.getItem("token");
        try {
            axios.put(
                `http://localhost:8000/api/admin/users/${userId}/block`,
                {
                    is_blocked: value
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
                message: `User ${value ? 'Blocked' : 'UnBlocked'} successfully!`,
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
    return (
        <Table
            highlightOnHover
            bg={"white"}
            style={{ borderTopRightRadius: 25 }}
            horizontalSpacing="md"
            verticalSpacing="md"
            fz="md"
        >
            <Table.Thead>
                <Table.Tr bg={"#F2E9D4"}>
                    <Table.Th>ID</Table.Th>
                    <Table.Th>Role</Table.Th>
                    <Table.Th>Email</Table.Th>
                    <Table.Th>Phone Number</Table.Th>
                    <Table.Th style={{ borderTopRightRadius: 25 }}>Actions</Table.Th>
                </Table.Tr>
            </Table.Thead>

            <Table.Tbody>
                {data.map((user) => (
                    <Table.Tr key={user.id}>
                        <Table.Td>{user.id}</Table.Td>
                        <Table.Td>{user.role}</Table.Td>
                        <Table.Td>{user.email}</Table.Td>
                        <Table.Td>{user.phone_number}</Table.Td>
                        <Table.Td>
                            <Group justify="space-between" gap={0}>
                                <Select
                                    data={[
                                        { label: "Unblocked", value: "0" },
                                        { label: "Blocked", value: "1" },
                                    ]}
                                    value={user.is_blocked.toString()}
                                    onChange={(value) =>
                                        blockUser(user.id, value)
                                    }
                                    w={140}
                                    styles={{
                                        input: {
                                            height: 40,
                                        },
                                    }}
                                    radius={17}
                                />


                            </Group>
                        </Table.Td>
                    </Table.Tr>
                ))}
                {data.length === 0 && (
                    <Table.Tr>
                        <Table.Td colSpan={5} style={{ textAlign: "center" }}>
                            No users found.
                        </Table.Td>
                    </Table.Tr>
                )}
            </Table.Tbody>
        </Table>
    );
}

export default UsersTable;

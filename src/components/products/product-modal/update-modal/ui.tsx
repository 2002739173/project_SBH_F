import React, { useEffect, useState } from "react";
import {
    Modal,
    Button,
    TextInput,
    Group,
    Stack,
    NumberInput,
    Image,
    Select,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import axios from "axios";
import { IconBuildingStore, IconMoneybag, IconPhoto } from "@tabler/icons-react";

interface EditProductModalProps {
    opened: boolean;
    onClose: () => void;
    productId: number | null; // bakery to edit
    onUpdated?: () => void;
}
const UpdateProductModal: React.FC<EditProductModalProps> = ({
    opened,
    onClose,
    productId,
    onUpdated

}) => {
    const [loading, setLoading] = useState(false);
    const [bakeries, setBakeries] = useState<{ id: number, name: string }[]>([]);
    useEffect(() => {
        if (!opened || !productId) return;

        const loadProduct = async () => {
            const token = localStorage.getItem("token");
            const res = await axios.get(
                `http://localhost:8000/api/dashboard/product/${productId}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            form.setValues({
                ...res.data.data,
                bakery_id: res.data.data.bakery.id.toString()
            });
        };

        loadProduct();
    }, [opened, productId]);
    const form = useForm({
        initialValues: {
            name: "",
            price: "",
            description: "",
            image_url: '',
            bakery_id: ""
        },
        validate: {
            name: (value) =>
                value.length > 0 ? null : 'this field is required',
            price: (value) =>
                value.length < 0 ? "price must be more than 0 too short" : null,
            description: (value) =>
                value.length > 0 ? null : 'this field is required',
            image_url: (value) =>
                value.length > 0 ? null : 'this field is required',
        },
    });
    const loadBakries = async () => {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/dashboard/bakeries/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setBakeries(res.data.bakeries || []);

        } catch (error) {
            console.error("Error loading Bakeries:", error);
        } finally {

        }
    };
    useEffect(() => {
        loadBakries();
    }, []);
    const handleUpdate = async (values: typeof form.values) => {
        setLoading(true);
        const token = localStorage.getItem("token");

        try {
            await axios.put(
                `http://localhost:8000/api/dashboard/products/${productId}`,
                values,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        Accept: "application/json",
                    },
                }
            );

            showNotification({
                title: "Success",
                message: "Product Updated successfully!",
                color: "green",
            });
            onUpdated?.();
            onClose();
        } catch (error: any) {
            console.error(error);
            showNotification({
                title: "Error",
                message: error.response?.data?.message || "Failed to update Product",
                color: "red",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Create Product" centered>
            <form onSubmit={form.onSubmit(handleUpdate)}>
                <Stack>
                    <TextInput
                        {...form.getInputProps("name")}
                        leftSection={<Image src='/mdi-light_tag.png' />}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="Type Name"
                    />
                    <TextInput
                        {...form.getInputProps("description")}
                        leftSection={<Image src='/hugeicons_bread-01.png' />}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="Type description"
                    />
                    <NumberInput
                        {...form.getInputProps("price")}
                        radius={53}
                        leftSection={<IconMoneybag color={"#DDC58F"} />}
                        styles={{
                            section: { marginLeft: 20 },

                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="Type Price..."
                    />
                    <TextInput
                        {...form.getInputProps("image_url")}
                        leftSection={<IconPhoto color={"#DDC58F"} />}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },

                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="Type Image Url..."
                    />
                    <Select
                        data={bakeries.map((item) => ({ value: item.id.toString(), label: item.name }))}
                        leftSection={<IconBuildingStore color={"#DDC58F"} />}
                        {...form.getInputProps("bakery_id")}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="choose bakery ..."
                    />


                </Stack>
                <Group align="right" mt="md">
                    <Button
                        type="submit"
                        fz={18}

                        fw={500}
                        c="white"
                        w={600}
                        h={60}
                        radius={60}
                        bg={"#DDC58F"}
                        loading={loading}
                    >
                        Save Product
                    </Button>
                </Group>
            </form>
        </Modal>
    );
};

export default UpdateProductModal;

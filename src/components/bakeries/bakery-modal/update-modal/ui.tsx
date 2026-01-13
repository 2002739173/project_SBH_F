import React, { useEffect, useState } from "react";
import {
    Modal,
    Button,
    TextInput,
    Group,
    Stack,
    Textarea,
    Image,
    NumberInput,
    Select,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import axios from "axios";
import {
    IconLocation,
    IconMapPin,
    IconPhoto,
    IconUser,
} from "@tabler/icons-react";

interface EditBakeryModalProps {
    opened: boolean;
    onClose: () => void;
    bakeryId: number | null; // bakery to edit
    onUpdated?: () => void;
}

const EditBakeryModal: React.FC<EditBakeryModalProps> = ({
    opened,
    onClose,
    bakeryId,
    onUpdated,
}) => {
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        if (!opened || !bakeryId) return;

        const loadBakery = async () => {
            const token = localStorage.getItem("token");
            const res = await axios.get(
                `http://localhost:8000/api/admin/bakeries/${bakeryId}`,
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            form.setValues(res.data.data);
        };

        loadBakery();
    }, [opened, bakeryId]);

    const form = useForm({
        initialValues: {
            name: "",
            city: "",
            description: "",
            image_url: "",
            latitude: null,
            longitude: null,

        },

        validate: {
            name: (v) => (v.trim().length < 2 ? "Name is too short" : null),
            city: (v) => (v.trim().length < 2 ? "City is too short" : null),
            latitude: (v) => (v == null ? "Latitude is required" : null),
            longitude: (v) => (v == null ? "Longitude is required" : null),
            description: (v) =>
                v.trim().length < 10
                    ? "Description must be at least 10 characters"
                    : null,
            image_url: (v) =>
                v && !v.startsWith("http") ? "Invalid image URL" : null,
        },
    });




    const handleUpdate = async (values: typeof form.values) => {
        setLoading(true);
        const token = localStorage.getItem("token");

        try {
            await axios.put(
                `http://localhost:8000/api/admin/bakery/${bakeryId}`,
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
                message: "Bakery updated successfully",
                color: "green",
            });

            onUpdated?.();
            onClose();
        } catch (error: any) {
            showNotification({
                title: "Error",
                message: error.response?.data?.message || "Update failed",
                color: "red",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Edit Bakery" centered>
            <form onSubmit={form.onSubmit(handleUpdate)}>
                <Stack>
                    <TextInput
                        placeholder="Bakery name"
                        {...form.getInputProps("name")}
                        radius={53}
                        w={400}
                    />

                    <TextInput
                        leftSection={<IconMapPin color="#DDC58F" />}
                        placeholder="City"
                        {...form.getInputProps("city")}
                        radius={53}
                        w={400}
                    />

                    <Group gap={10}>
                        <NumberInput
                            leftSection={<IconLocation color="#DDC58F" />}
                            placeholder="Latitude"
                            {...form.getInputProps("latitude")}
                            radius={53}
                            w={195}
                        />
                        <NumberInput
                            leftSection={<IconLocation color="#DDC58F" />}
                            placeholder="Longitude"
                            {...form.getInputProps("longitude")}
                            radius={53}
                            w={195}
                        />
                    </Group>

                    <Textarea
                        placeholder="Description"
                        {...form.getInputProps("description")}
                        radius={53}
                        w={400}
                    />

                    <TextInput
                        leftSection={<IconPhoto color="#DDC58F" />}
                        placeholder="Image URL"
                        {...form.getInputProps("image_url")}
                        radius={53}
                        w={400}
                    />


                </Stack>

                <Button
                    type="submit"
                    mt="md"
                    w={400}
                    h={60}
                    radius={60}
                    loading={loading}
                    bg="#DDC58F"
                >
                    Update Bakery
                </Button>
            </form>
        </Modal>
    );
};

export default EditBakeryModal;

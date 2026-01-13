import React, { useEffect, useState } from "react";
import {
    Modal,
    Button,
    TextInput,
    PasswordInput,
    Group,
    Stack,
    Select,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import axios from "axios";
import { IconLockFilled, IconMailFilled, IconPhoneFilled, IconUser } from "@tabler/icons-react";

interface CreateBakeryModalProps {
    opened: boolean;
    onClose: () => void;
}
interface Bakery {
    id: number;
    name: string;
    city: number;
    created_at: string;
    image_url: string

}
const CreateBakeryModal: React.FC<CreateBakeryModalProps> = ({
    opened,
    onClose,
}) => {
    const [loading, setLoading] = useState(false);
    const [bakeries, setBakeries] = useState<Bakery[]>([]);


    const loadBakries = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/admin/bakery`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setBakeries(res.data.bakeries.data || []);

        } catch (error) {
            console.error("Error loading products:", error);
        } finally {

        }
    };
    useEffect(() => {
        loadBakries();
    }, []);
    const form = useForm({
        initialValues: {
            email: "",
            phone_number: "",
            password: "",
            password_confirmation: ''
        },
        validate: {
            email: (value) =>
                /^\S+@\S+\.\S+$/.test(value) ? null : "Invalid email address",
            phone_number: (value) =>
                value.length < 10 ? "Phone number too short" : null,
            password: (value) =>
                value.length < 6 ? "Password must be at least 6 characters" : null,
            password_confirmation: (value, values) =>
                value !== values.password ? "Passwords do not match" : null,
        },
    });

    const handleSubmit = async (values: typeof form.values) => {
        setLoading(true);
        const token = localStorage.getItem("token");
        try {
            await axios.post(
                "http://localhost:8000/api/admin/register-bakery-owner",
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
                message: "Bakery created successfully!",
                color: "green",
            });

            onClose();
        } catch (error: any) {

            showNotification({
                title: "Error",
                message: error.response?.data?.message || "Failed to create bakery",
                color: "red",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Create Bakery" centered>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack>
                    <TextInput
                        {...form.getInputProps("email")}
                        leftSection={<IconMailFilled color={"#DDC58F"} />}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="Type email"
                    />
                    <TextInput
                        {...form.getInputProps("phone_number")}
                        leftSection={<IconPhoneFilled color={"#DDC58F"} />}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="Phone Number"
                    />
                    <PasswordInput
                        {...form.getInputProps("password")}
                        radius={53}
                        leftSection={<IconLockFilled color={"#DDC58F"} />}
                        styles={{
                            section: { marginLeft: 20 },
                            innerInput: { marginLeft: 20 },
                            input: { height: 60 },
                        }}
                        w={400}
                        placeholder="Type Password..."
                    />
                    <PasswordInput
                        {...form.getInputProps("password_confirmation")}
                        leftSection={<IconLockFilled color={"#DDC58F"} />}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            innerInput: { marginLeft: 20 },
                            input: { height: 60 },
                        }}
                        w={400}
                        placeholder="Confirm Password..."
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
                        Save Bakery
                    </Button>
                </Group>
            </form>
        </Modal>
    );
};

export default CreateBakeryModal;

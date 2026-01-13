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
    Autocomplete,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import axios from "axios";
import { IconAerialLiftFilled, IconGps, IconLocation, IconMap, IconMap2, IconMapPin, IconPhoto, IconUser } from "@tabler/icons-react";

interface CreateBakeryModalProps {
    opened: boolean;
    onClose: () => void;
}

const CreateBakeryModal: React.FC<CreateBakeryModalProps> = ({
    opened,
    onClose,
}) => {
    const [loading, setLoading] = useState(false);
    const [bakeries, setBakeries] = useState<{ id: number, email: string }[]>([]);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        if (query.length < 3) {
            setResults([]);
            return;
        }

        const timeout = setTimeout(async () => {
            const response = await axios.get<any>(`https://api.locationiq.com/v1/autocomplete?key=pk.81fdc407f9ee76dbe9d56d3062008e0a&q=${query}&limit=5&dedupe=1&`, {

            });
            setResults(response.data.map((item: any) => {
                return {
                    label: item.display_address,
                    value: JSON.stringify(item)
                }
            }))
        }, 500);

        return () => clearTimeout(timeout);
    }, [query]);
    const handleSelect = (data: any) => {
        const item = JSON.parse(data)
        console.log(item.display_address, item.lat, item.lon)
        form.setFieldValue('city', item.display_address)
        form.setFieldValue('latitude', item.lat)
        form.setFieldValue('longitude', item.lon)
    }
    const form = useForm({
        initialValues: {
            name: "",
            city: "",
            description: "",
            image_url: "",
            latitude: null,
            longitude: null,
            user_id: null
        },

        validate: {
            name: (value) => (value.trim().length < 2 ? "Name is too short" : null),
            city: (value) => (value.trim().length < 2 ? "City is too short" : null),
            latitude: (value) => (value == null ? "latitude is required" : null),
            longitude: (value) => (value == null ? "longitude is required" : null),
            description: (value) =>
                value.trim().length < 10 ? "Description must be at least 10 characters" : null,
            image_url: (value) =>
                value && !value.startsWith("http")
                    ? "Image URL must be a valid link"
                    : null,
        },
    });





    const loadBakries = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/admin/bakery-owners`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setBakeries(res.data.data || []);

        } catch (error) {
            console.error("Error loading products:", error);
        } finally {

        }
    };
    useEffect(() => {
        loadBakries();
    }, []);
    const handleSubmit = async (values: typeof form.values) => {
        setLoading(true);
        const token = localStorage.getItem("token");

        try {
            await axios.post(
                "http://localhost:8000/api/admin/bakery",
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
            form.reset();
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
                        leftSection={<Image src='/mdi-light_tag.png' />}
                        placeholder="Enter bakery name"
                        {...form.getInputProps("name")}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}

                    />

                    <Autocomplete
                        onOptionSubmit={(value) => handleSelect(value)}
                        leftSection={<IconMapPin color={"#DDC58F"} />}
                        placeholder="Enter city"
                        data={results}
                        onChange={setQuery}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}

                        w={400}
                    />
                    <Group gap={10}>
                        <NumberInput
                            readOnly
                            leftSection={<IconLocation color={"#DDC58F"} />}
                            placeholder=" latitude"
                            {...form.getInputProps("latitude")}
                            radius={53}
                            styles={{
                                section: { marginLeft: 20, marginRight: 20 },
                                input: { paddingLeft: 60, height: 60 },
                            }}
                            w={195}
                        />
                        <NumberInput
                            readOnly
                            leftSection={<IconLocation color={"#DDC58F"} />}
                            placeholder=" longitude"
                            {...form.getInputProps("longitude")}
                            radius={53}
                            styles={{
                                section: { marginLeft: 20, marginRight: 20 },
                                input: { paddingLeft: 60, height: 60 },
                            }}
                            w={195}
                        />
                    </Group>
                    <Textarea
                        leftSection={<Image src='/hugeicons_bread-01.png' />}
                        placeholder="Write a short description"
                        minRows={3}
                        {...form.getInputProps("description")}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                    />

                    <TextInput
                        leftSection={<IconPhoto color={"#DDC58F"} />}
                        placeholder="https://example.com/image.jpg"
                        {...form.getInputProps("image_url")}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                    />
                    <Select
                        data={bakeries.map((item) => ({ value: item.id.toString(), label: item.email }))}
                        leftSection={<IconUser color={"#DDC58F"} />}
                        {...form.getInputProps("user_id")}
                        radius={53}
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 60 },
                        }}
                        w={400}
                        placeholder="choose bakery owner..."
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

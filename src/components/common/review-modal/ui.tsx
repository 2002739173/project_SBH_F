import React, { useState } from "react";
import {
    Modal,
    Image,
    Button,
    Textarea,
    Stack,
    Group,
} from "@mantine/core";
import { Rating } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showNotification } from "@mantine/notifications";
import axios from "axios";

interface ReviewModalProps {
    opened: boolean;
    onClose: () => void;
    orderId: number | null;
}

const ReviewModal: React.FC<ReviewModalProps> = ({
    opened,
    onClose,
    orderId,
}) => {
    const [loading, setLoading] = useState(false);

    const form = useForm({
        initialValues: {
            rating: 0,
            notes: "",
        },

        validate: {
            rating: (value) =>
                value === 0 ? "Please select a rating" : null,
            notes: (value) =>
                value.trim().length < 5
                    ? "Notes must be at least 5 characters"
                    : null,
        },
    });

    const handleSubmit = async (values: typeof form.values) => {
        if (!orderId) return;

        setLoading(true);
        const token = localStorage.getItem("token");

        try {
            await axios.post(
                `http://localhost:8000/api/customer/orders/${orderId}/review`,
                {
                    rating: values.rating,
                    notes: values.notes,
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
                message: "Your review has been submitted",
                color: "green",
            });

            form.reset();
            onClose();
        } catch (error: any) {
            showNotification({
                title: "Error",
                message:
                    error.response?.data?.message ||
                    "Failed to submit review",
                color: "red",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal opened={opened} onClose={onClose} title="Rate and Review" centered>
            <form onSubmit={form.onSubmit(handleSubmit)}>
                <Stack gap="md">
                    {/* ⭐ Star Rating */}
                    <Group justify="center">
                        <Rating
                            size={50}
                            color="#D4B773"
                            {...form.getInputProps("rating")}
                        />
                    </Group>

                    {/* 📝 Notes */}
                    <Textarea
                        radius={30}
                        maxRows={5}
                        leftSection={<Image src="Vector (3).png" />}
                        placeholder="Notes..."
                        styles={{
                            section: { marginLeft: 20, marginRight: 20 },
                            input: { paddingLeft: 60, height: 179 },
                        }}
                        {...form.getInputProps("notes")}
                    />

                    {/* ✅ Submit */}
                    <Button
                        type="submit"
                        bg="#978252"
                        h={54}
                        radius={26}
                        fullWidth
                        loading={loading}
                    >
                        Add Your Review
                    </Button>
                </Stack>
            </form>
        </Modal>
    );
};

export default ReviewModal;

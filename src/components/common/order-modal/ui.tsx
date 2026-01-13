import {
    Modal,
    Stack,
    Text,

    Divider,
    Table,
    Button,
    Grid,
    Textarea,
    Image,
    NumberInput,
    Group,
    Select,
    TextInput,
} from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useState } from "react";

export function OrderDetailsModal({ order, open, onClose }: any) {

    if (!order) return null
    return (



        <Modal
            opened={open}
            onClose={onClose}
            title={`Order Details: ${order.order_number}`}
            size="lg"
            centered
        >

            <Grid>
                <Grid.Col span={6}>
                    <DateTimePicker
                        radius={53}
                        styles={{ section: { marginLeft: 20, marginRight: 20 }, input: { paddingLeft: 60, height: 60 } }}
                        leftSection={<Image src="/clarity_date-line.png" />}
                        placeholder="Delivery Date & Time"
                        value={order.delivery_date}
                        readOnly
                    />
                </Grid.Col>
                <Grid.Col span={6}>
                    <NumberInput
                        radius={53}
                        styles={{ section: { marginLeft: 20, marginRight: 20 }, input: { paddingLeft: 60, height: 60 } }}
                        leftSection={<Image src="/order.png" />}
                        placeholder="Delivery Date & Time"
                        value={order.total_price}
                        readOnly
                    />
                </Grid.Col>
                <Grid.Col span={12}>
                    <Stack gap="md">
                        {order.items.map((product: any) => (
                            <Group key={product.id}>
                                <TextInput
                                    radius={30}
                                    styles={{
                                        section: { marginLeft: 10, marginRight: 10 },
                                        input: { paddingLeft: 60, height: 60 },
                                    }}
                                    leftSection={<Image src="/hugeicons_bread-01.png" width={24} />}
                                    placeholder="Bread Type"
                                    value={product.product_name}
                                    readOnly
                                    w={200}
                                />


                                <TextInput
                                    radius={30}
                                    styles={{
                                        section: { marginLeft: 10, marginRight: 10 },
                                        input: { paddingLeft: 60, height: 60 },
                                    }}
                                    leftSection={<Image src="/hugeicons_bread-01.png" width={24} />}
                                    placeholder="Bread Size"

                                    value={product.bread_size}

                                    w={200}
                                />


                                <NumberInput
                                    radius={30}
                                    min={1}
                                    value={product.quantity}
                                    styles={{
                                        section: { marginLeft: 10, marginRight: 10 },
                                        input: { paddingLeft: 60, height: 60 },
                                    }}
                                    leftSection={<Image src="/number-icon.png" width={24} />}
                                    readOnly
                                    w={150}
                                />



                            </Group>
                        ))}



                    </Stack>
                </Grid.Col>
                <Grid.Col span={12}>
                    <Textarea
                        radius={30}
                        maxRows={5}

                        styles={{ section: { marginLeft: 20, marginRight: 20 }, input: { paddingLeft: 60, height: 179 } }}
                        leftSection={<Image src="/Vector (3).png" />}
                        placeholder="Special Notes..."
                        value={order.special_notes}
                        readOnly
                    />
                </Grid.Col>
            </Grid>

        </Modal>

    );
}

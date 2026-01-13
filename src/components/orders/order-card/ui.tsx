import React from 'react'
import { Avatar, Button, Card, Checkbox, Group, Stack, Stepper, Text } from '@mantine/core';
import axios from 'axios';
import { showNotification } from '@mantine/notifications';

function OrderCard({ order, handleSelectOrder }: any) {


    const statusStep: any = {
        "Confirmed": 0,
        "In Progress": 1,
        "Picked Up": 2,
        "Delivered": 3
    };

    const activeStep = statusStep[order.status] ?? 0;
    const CancelOrder = (orderId: number) => {
        try {
            const token = localStorage.getItem("token");
            axios.put(
                `http://localhost:8000/api/customer/orders/${orderId}/cancel`,
                {},
                { headers: { Authorization: `Bearer ${token}` } }
            );
            showNotification({
                title: "Success",
                message: "Order canceled successfully!",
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

    const firstItem = order.items?.[0];

    return (
        <Card withBorder radius={22} mt={20}>
            <Stack>

                {/* Header */}
                <Group align="flex-start">
                    <Avatar src={'/order.png'} w={78} h={78} />

                    <Stack gap={8}>
                        <Text c="#978252" fw={500} fz={22}>
                            {firstItem?.product_name || "Bakery Order"}
                        </Text>

                        <Text c="#978252" fw={500} fz={22}>
                            Price: {order.total_price} $
                        </Text>
                    </Stack>

                    <Text c="#000" fz={22} fw={500}>
                        Order: {order.order_number}
                    </Text>
                </Group>

                {/* Stepper */}
                <Group justify="space-between" mt={20}>
                    <Stack gap={8} w={750}>
                        <Group justify="space-between">
                            <Text fw={500}>Confirmed</Text>
                            <Text fw={500}>In Progress</Text>
                            <Text fw={500}>Picked Up</Text>
                            <Text fw={500}>Delivered</Text>
                        </Group>

                        <Stepper
                            color="#978252"
                            active={activeStep}
                            styles={{
                                stepBody: { display: 'none' },
                                stepWrapper: { width: 35 },
                                step: { width: 35 },

                                stepCompletedIcon: {
                                    display: 'none'
                                },

                                stepIcon: {
                                    height: 35,
                                    width: 35,
                                    borderWidth: 1,
                                    borderColor: '#978252',
                                    backgroundColor: '#978252',
                                    color: 'transparent',
                                },

                                separator: {
                                    marginLeft: -2,
                                    marginRight: -2,
                                    height: 6,
                                }
                            }}
                        >
                            <Stepper.Step />
                            <Stepper.Step />
                            <Stepper.Step />
                            <Stepper.Step />
                        </Stepper>
                    </Stack>

                    {order.status !== "Delivered" && (
                        <Button
                            radius={13}
                            w={170}
                            h={45}
                            c="black"
                            color="#FCE1E2"
                            style={{ borderColor: '#D85A5A' }}
                            onClick={() => CancelOrder(order.id)}
                        >
                            Cancel Order
                        </Button>
                    )}
                    {order.status === "Delivered" && (
                        <Button
                            radius={13}
                            w={170}
                            h={45}
                            c="black"
                            color="#EBDEBF"

                            onClick={() => handleSelectOrder(order.id)}
                        >
                            Rate And Review
                        </Button>
                    )}
                </Group>

                {/* Order details */}
                <Group justify="space-between">
                    <Group>
                        <Text c="#767676">{order.items?.length} item,</Text>
                        <Text c="#767676">{order.payment_method},</Text>
                        <Text c="#767676">Delivery: {order.delivery_date},</Text>

                        {order.items?.map((item: any, index: number) => (
                            <Group key={index} gap="xs">
                                <Text c="#767676">{item.product_name}</Text>
                                <Text c="#767676">Size: {item.bread_size}</Text>
                                <Text c="#767676">Quantity: {item.quantity}</Text>
                            </Group>
                        ))}

                    </Group>

                    <Checkbox
                        fw={500}
                        labelPosition="left"
                        color="#978252"
                        label="Add To Favorite"
                    />
                </Group>

            </Stack>
        </Card>
    );
}

export default OrderCard;

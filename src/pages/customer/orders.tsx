import React, { useEffect, useState } from 'react'
import Layout from '../../components/layout/ui'
import { Avatar, Button, Card, Checkbox, Container, Group, Stack, Stepper, Tabs, Text, Title } from '@mantine/core'
import OrderCard from '../../components/orders/order-card/ui';

import axios from 'axios';
import OrderCardSkeleton from '../../components/orders/order-skeltons/ui';
import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import ReviewModal from '../../components/common/review-modal/ui';
interface Order {
    id: number;
    status: string;
    delivery_date: string;
    // Add other fields your OrderCard expects
}

interface OrdersResponse {
    Confirmed: Order[];
    "In Progress": Order[];
    "Picked Up": Order[];
    Delivered: Order[];

}
function OrdersPage() {
    const [orders, setOrders] = useState<OrdersResponse>({
        Confirmed: [],
        "In Progress": [],
        "Picked Up": [],
        Delivered: []
    });

    const [loading, setLoading] = useState<boolean>(false);
    const [open, setOpen] = useState<boolean>(false);
    const [orderId, setOrderId] = useState<number | null>(null);
    const loadOrders = async () => {
        setLoading(true);
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get<OrdersResponse>(
                `http://127.0.0.1:8000/api/customer/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );

            setOrders(res.data || []);

        } catch (error) {
            console.error("Error loading products:", error);
        } finally {
            setLoading(false);
        }
    }
    const handleSelectOrder = (id: number) => {
        setOpen(true)
        setOrderId(id)
    }

    useEffect(() => {
        loadOrders();
    }, []);
    return (
        <Layout>
            <Container size={1213} mx="auto">
                <ReviewModal opened={open} onClose={() => setOpen(false)} orderId={orderId} />
                <Stack>
                    <Title c="#242424">My Orders</Title>
                    <Text fz={32} c="#767676">
                        check out your orders and the statue of your orders
                    </Text>
                </Stack>
                <Tabs defaultValue="confirmed" color={'#978252'}>
                    {loading && (
                        <>
                            <OrderCardSkeleton />
                            <OrderCardSkeleton />
                            <OrderCardSkeleton />
                        </>
                    )}
                    <Tabs.List grow>
                        <Tabs.Tab value="confirmed">
                            Confirmed ({orders?.Confirmed?.length || 0})
                        </Tabs.Tab>

                        <Tabs.Tab value="progress">
                            In Progress ({orders["In Progress"]?.length || 0})
                        </Tabs.Tab>

                        <Tabs.Tab value="picked">
                            Picked Up   ({orders["Picked Up"]?.length || 0})
                        </Tabs.Tab>

                        <Tabs.Tab value="delivered">
                            Delivered   ({orders["Delivered"]?.length || 0})
                        </Tabs.Tab>
                    </Tabs.List>


                    {/* Confirmed Orders */}
                    <Tabs.Panel value="confirmed">
                        {orders?.Confirmed?.map((order: any) => (
                            <OrderCard handleSelectOrder={handleSelectOrder} key={order.id} order={order} />
                        ))}

                        {!orders?.Confirmed && (
                            <Text mt={20}>No confirmed orders.</Text>
                        )}
                    </Tabs.Panel>


                    {/* In Progress */}
                    <Tabs.Panel value="progress">
                        {orders?.["In Progress"]?.map((order: any) => (
                            <OrderCard handleSelectOrder={handleSelectOrder} key={order.id} order={order} />
                        ))}

                        {!orders?.["In Progress"] && (
                            <Text mt={20}>No orders in progress.</Text>
                        )}
                    </Tabs.Panel>
                    <Tabs.Panel value="picked">
                        {orders?.["Picked Up"]?.map((order: any) => (
                            <OrderCard handleSelectOrder={handleSelectOrder} key={order.id} order={order} />
                        ))}

                        {!orders?.["Picked Up"] && (
                            <Text mt={20}>No orders in pick up.</Text>
                        )}
                    </Tabs.Panel>
                    <Tabs.Panel value="delivered">
                        {orders?.["Delivered"]?.map((order: any) => (
                            <OrderCard handleSelectOrder={handleSelectOrder} key={order.id} order={order} />
                        ))}

                        {!orders?.["Delivered"] && (
                            <Text mt={20}>No orders in Delivered</Text>
                        )}
                    </Tabs.Panel>
                </Tabs>

            </Container>
        </Layout>
    )
}

export default OrdersPage
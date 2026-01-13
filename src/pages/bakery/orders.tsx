import React, { useEffect, useState } from 'react'

import Layout from '../../components/layout/ui'
import OrdersTable from '../../components/orders/order-table/ui'
import { Title } from '@mantine/core';
import axios from 'axios';
import { AdminSideBar } from '../../components/layout/sidebar/admin-sidebar';
import { BakerySideBar } from '../../components/layout/sidebar/bakery-sidebar';
import { OrderDetailsModal } from '../../components/common/order-modal/ui';

function Orders() {
    const [orders, setOrders] = useState([]);
    const [order, setOrder] = useState<any>(null)
    const [open, setOpen] = useState<boolean>(false)
    const handleOrderDetails = (order: any) => {
        setOpen(true)
        setOrder(order)
    }

    const loadOrders = async () => {
        const token = localStorage.getItem("token");
        try {
            const res = await axios.get(
                `http://127.0.0.1:8000/api/dashboard/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    Accept: 'application/json',
                },
            }
            );
            console.log(res.data)
            setOrders(res.data.data || []);

        } catch (error) {
            console.error("Error loading products:", error);
        } finally {

        }
    };


    useEffect(() => {
        loadOrders();
    }, []);

    return (<Layout dashboard sidebar={<BakerySideBar />}>
        <Title my={40} c={'#141414'}>
            Order Management
        </Title>
        <OrdersTable
            data={orders}
            handleShowDetails={handleOrderDetails}



        />
        <OrderDetailsModal order={order} open={open} onClose={() => setOpen(false)} />
    </Layout>

    )
}

export default Orders